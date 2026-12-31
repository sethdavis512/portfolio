import { useCallback, useRef, useState, type ChangeEvent, type Ref, type SyntheticEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { cx } from '~/cva.config';
import { track } from '~/utils/analytics';
import { pauseOtherSound } from '~/utils/media';

const CLOUDINARY_VIDEO = 'https://res.cloudinary.com/setholito/video/upload';

export function showcaseVideoUrls(publicId: string, width: number) {
    return {
        src: `${CLOUDINARY_VIDEO}/f_auto,q_auto,c_scale,w_${width}/v1/${publicId}.mp4`,
        poster: `${CLOUDINARY_VIDEO}/so_1,f_auto,q_auto,c_scale,w_${width}/v1/${publicId}.jpg`
    };
}

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type HeroProps = {
    publicId: string;
    title: string;
    className?: string;
    aspectRatio?: string;
    width?: number;
    placement?: 'walkthrough' | 'example' | 'hero';
    scrubber?: boolean;
    expandable?: boolean;
    sound?: boolean;
};

const overlayButtonClassName =
    'inline-flex h-8 min-w-8 sm:h-10 sm:min-w-10 items-center justify-center rounded-md bg-zinc-950/85 text-white transition-colors hover:bg-zinc-950/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 dark:bg-zinc-950/75 dark:hover:bg-zinc-950/90';

function formatTime(seconds: number) {
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

const PROGRESS_MILESTONES = [25, 50, 75, 100];

export function ShowcaseHeroVideo({
    publicId,
    title,
    className,
    aspectRatio = '16 / 9',
    width = 1920,
    placement = 'walkthrough',
    scrubber = false,
    expandable = false,
    sound = false
}: HeroProps) {
    const { src, poster } = showcaseVideoUrls(publicId, width);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const pausedByUser = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const [audible, setAudible] = useState(false);
    const heard = useRef(false);
    const resumeAfterExpand = useRef(false);
    const expandButtonRef = useRef<HTMLButtonElement | null>(null);
    const started = useRef(false);
    const userPlayed = useRef(false);
    const milestonesSent = useRef(new Set<number>());
    const lastTime = useRef(0);
    const eventProps = { video_id: publicId, video_title: title, placement };

    function percentWatched(video: HTMLVideoElement) {
        return video.duration ? Math.round((video.currentTime / video.duration) * 100) : 0;
    }

    function handlePlay(event: SyntheticEvent<HTMLVideoElement>) {
        setPlaying(true);
        if (!event.currentTarget.muted) pauseOtherSound(event.currentTarget);
        if (started.current) return;
        started.current = true;
        track('showcase_video_started', {
            ...eventProps,
            trigger: userPlayed.current ? 'user' : 'autoplay'
        });
    }
    function handleTimeUpdate(event: SyntheticEvent<HTMLVideoElement>) {
        const video = event.currentTarget;
        const looped = video.currentTime < lastTime.current - 1;
        lastTime.current = video.currentTime;
        setCurrentTime(video.currentTime);
        setDuration(video.duration || 0);
        const percent = looped ? 100 : percentWatched(video);
        for (const milestone of PROGRESS_MILESTONES) {
            if (percent >= milestone && !milestonesSent.current.has(milestone)) {
                milestonesSent.current.add(milestone);
                track('showcase_video_progress', { ...eventProps, percent: milestone });
            }
        }
    }

    const attach = useCallback(function (video: HTMLVideoElement | null) {
        videoRef.current = video;
        if (!video) return;
        video.muted = true;
        if (prefersReducedMotion()) {
            pausedByUser.current = true;
            return;
        }
        const observer = new IntersectionObserver(
            function ([entry]) {
                if (!video.muted) return;
                if (entry.isIntersecting && !pausedByUser.current) {
                    video.play().catch(function () {});
                } else {
                    video.pause();
                }
            },
            { threshold: 0.4 }
        );
        observer.observe(video);
        return function () {
            observer.disconnect();
        };
    }, []);

    function handleToggle() {
        const video = videoRef.current;
        if (!video) return;
        const action = video.paused ? 'play' : 'pause';
        track('showcase_video_toggled', {
            ...eventProps,
            action,
            percent: percentWatched(video)
        });
        if (action === 'play') {
            pausedByUser.current = false;
            userPlayed.current = true;
            video.play().catch(function () {});
        } else {
            pausedByUser.current = true;
            video.pause();
        }
    }

    function handleSound() {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !video.muted;
        track('showcase_video_sound_toggled', {
            ...eventProps,
            sound: video.muted ? 'off' : 'on',
            percent: percentWatched(video)
        });
        if (video.muted) return;
        if (!heard.current) {
            heard.current = true;
            video.currentTime = 0;
            lastTime.current = 0;
        }
        pauseOtherSound(video);
        pausedByUser.current = false;
        userPlayed.current = true;
        video.play().catch(function () {});
    }

    function handleSeek(event: ChangeEvent<HTMLInputElement>) {
        const video = videoRef.current;
        if (!video) return;
        const time = Number(event.currentTarget.value);
        video.currentTime = time;
        lastTime.current = time;
        setCurrentTime(time);
        const percent = percentWatched(video);
        for (const milestone of PROGRESS_MILESTONES) {
            if (percent >= milestone) milestonesSent.current.add(milestone);
        }
    }
    function handleExpand() {
        const video = videoRef.current;
        if (!video) return;
        resumeAfterExpand.current = !video.paused;
        pausedByUser.current = true;
        video.pause();
        setExpanded(true);
        track('showcase_video_expanded', { ...eventProps, percent: percentWatched(video) });
    }

    function handleCollapse(time: number) {
        setExpanded(false);
        requestAnimationFrame(function () {
            expandButtonRef.current?.focus();
        });
        const video = videoRef.current;
        if (!video) return;
        video.currentTime = time;
        lastTime.current = time;
        setCurrentTime(time);
        if (resumeAfterExpand.current) {
            pausedByUser.current = false;
            video.play().catch(function () {});
        }
    }

    return (
        <div
            className={cx(
                'relative overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-900',
                className
            )}
            style={{ aspectRatio }}
        >
            <video
                ref={attach}
                className="w-full h-full object-cover"
                src={src}
                poster={poster}
                muted={!audible}
                loop={!audible}
                playsInline
                preload="metadata"
                aria-label={`${title} walkthrough video`}
                onVolumeChange={function (event) {
                    setAudible(!event.currentTarget.muted);
                }}
                onPlay={handlePlay}
                onTimeUpdate={handleTimeUpdate}
                onDurationChange={function (event) {
                    setDuration(event.currentTarget.duration || 0);
                }}
                onPause={function () {
                    setPlaying(false);
                }}
            />
            {scrubber && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/80 to-transparent px-3 pt-6 pb-2">
                    <input
                        type="range"
                        min={0}
                        max={duration || 0}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        aria-label="Seek video"
                        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                        className="block h-6 w-full cursor-pointer accent-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
                    />
                </div>
            )}
            <div className="absolute top-2 right-2 flex gap-2 sm:top-3 sm:right-3">
                {sound && (
                    <button
                        type="button"
                        onClick={handleSound}
                        className={cx(overlayButtonClassName, 'gap-2 px-3 text-sm font-medium')}
                    >
                        {audible ? (
                            <Volume2 className="size-4" aria-hidden="true" />
                        ) : (
                            <VolumeX className="size-4" aria-hidden="true" />
                        )}
                        {audible ? 'Turn sound off' : 'Turn sound on'}
                    </button>
                )}
                {expandable && (
                    <button
                        ref={expandButtonRef}
                        type="button"
                        onClick={handleExpand}
                        aria-label="Expand video"
                        className={overlayButtonClassName}
                    >
                        <Maximize2 className="size-4" aria-hidden="true" />
                    </button>
                )}
                <button
                    type="button"
                    onClick={handleToggle}
                    aria-label={playing ? 'Pause video' : 'Play video'}
                    className={overlayButtonClassName}
                >
                    {playing ? (
                        <Pause className="size-4" aria-hidden="true" />
                    ) : (
                        <Play className="size-4 translate-x-px" aria-hidden="true" />
                    )}
                </button>
            </div>
            {expanded && (
                <ExpandedVideo
                    src={src}
                    title={title}
                    startTime={currentTime}
                    sound={sound}
                    onClose={handleCollapse}
                />
            )}
        </div>
    );
}

type ExpandedVideoProps = {
    src: string;
    title: string;
    startTime: number;
    sound: boolean;
    onClose: (time: number) => void;
};

function ExpandedVideo({ src, title, startTime, sound, onClose }: ExpandedVideoProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    function handleOpenChange(open: boolean) {
        if (!open) onClose(videoRef.current?.currentTime ?? startTime);
    }

    return (
        <Dialog.Root open onOpenChange={handleOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 shadow-2xl"
                >
                    <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3 sm:px-6">
                        <Dialog.Title className="text-sm text-zinc-400">
                            {title}
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button
                                type="button"
                                className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
                                aria-label="Close"
                            >
                                <X className="size-5" />
                            </button>
                        </Dialog.Close>
                    </div>
                    <video
                        ref={videoRef}
                        className="block aspect-video max-h-[80vh] w-full bg-zinc-950"
                        src={src}
                        controls
                        autoPlay
                        muted={!sound}
                        playsInline
                        onPlay={function (event) {
                            if (sound) pauseOtherSound(event.currentTarget);
                        }}
                        aria-label={`${title} video`}
                        onLoadedMetadata={function (event) {
                            event.currentTarget.currentTime = startTime;
                        }}
                    />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

type CardProps = {
    publicId: string;
    title: string;
    className?: string;
    ref?: Ref<HTMLVideoElement>;
};

export function ShowcaseCardVideo({ publicId, title, className, ref }: CardProps) {
    const { src, poster } = showcaseVideoUrls(publicId, 1280);
    const previewed = useRef(false);

    function handlePlay() {
        if (previewed.current) return;
        previewed.current = true;
        track('work_card_video_previewed', { video_id: publicId, work_title: title });
    }

    return (
        <video
            ref={ref}
            className={cx('aspect-video object-cover', className)}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`${title} walkthrough video`}
            onPlay={handlePlay}
        />
    );
}

export function playCardVideo(video: HTMLVideoElement | null) {
    if (!video || prefersReducedMotion()) return;
    video.muted = true;
    video.play().catch(function () {});
}

export function pauseCardVideo(video: HTMLVideoElement | null) {
    video?.pause();
}
