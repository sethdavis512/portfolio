import type { WorkEpisode } from '~/content/types';
import { track } from '~/utils/analytics';
import { pauseOtherSound } from '~/utils/media';

const CLOUDINARY_VIDEO = 'https://res.cloudinary.com/setholito/video/upload';

type Props = { episode: WorkEpisode; workSlug: string };

export function EpisodeAudio({ episode, workSlug }: Props) {
    return (
        <section className="grid gap-4 pt-20 sm:pt-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className="display-md text-zinc-50">{episode.heading}</h2>
            <div className="max-w-[42rem]">
                <p className="text-pretty text-xl leading-normal text-zinc-200">{episode.note}</p>
                <audio
                    className="mt-7 w-full scheme-dark"
                    src={`${CLOUDINARY_VIDEO}/v1/${episode.audio}.mp3`}
                    controls
                    preload="metadata"
                    aria-label={`${episode.title}, full episode`}
                    onPlay={function (event) {
                        pauseOtherSound(event.currentTarget);
                        track('work_episode_played', { work_slug: workSlug, audio_id: episode.audio });
                    }}
                />
                <details className="mt-6 text-lg">
                    <summary className="w-fit cursor-pointer font-medium text-zinc-50 underline decoration-primary-400 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400">
                        Read the transcript
                    </summary>
                    <ol className="mt-6 space-y-3 leading-snug text-zinc-200">
                        {episode.transcript.map(function ({ who, says }, index) {
                            return (
                                <li key={index} className="grid grid-cols-[4rem_1fr] gap-4">
                                    <span className="font-semibold text-zinc-50">{who}</span>
                                    <span className="text-pretty">{says}</span>
                                </li>
                            );
                        })}
                    </ol>
                </details>
            </div>
        </section>
    );
}
