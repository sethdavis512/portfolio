import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { cx } from '~/cva.config';
import { ShowcaseCardVideo, pauseCardVideo, playCardVideo } from './ShowcaseVideo';

export type WorkIndexItem = {
    key: string;
    title: string;
    description: string;
    image: string;
    to?: string;
    href?: string;
    video?: string | null;
};

type WorkIndexProps = { items: WorkIndexItem[]; headingLevel?: 'h2' | 'h3' };

export function WorkIndex({ items, headingLevel: Title = 'h3' }: WorkIndexProps) {
    const [active, setActive] = useState(0);
    const videoRef = useRef<HTMLVideoElement>(null);
    const touched = useRef(false);
    const current = items[active];

    useEffect(() => {
        const video = videoRef.current;
        if (touched.current) playCardVideo(video);
        return () => pauseCardVideo(video);
    }, [active]);

    function handlePoint(index: number) {
        touched.current = true;
        if (index === active) playCardVideo(videoRef.current);
        setActive(index);
    }

    return (
        <div className="grid gap-x-12 lg:grid-cols-[5fr_7fr] xl:gap-x-20">
            <ul className="space-y-14 lg:space-y-0">
                {items.map((item, index) => {
                    const content = (
                        <>
                            <img
                                src={item.image}
                                alt=""
                                loading="lazy"
                                className="mb-4 aspect-16/10 w-full rounded-md object-cover object-left-top lg:hidden"
                            />
                            <Title
                                className={cx(
                                    'font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] text-zinc-50 transition-colors duration-150 lg:text-[clamp(2rem,3.5vw,3.5rem)]',
                                    index === active ? 'lg:text-primary-400' : 'lg:text-zinc-400'
                                )}
                            >
                                {item.title}
                            </Title>
                            <p className="mt-2 text-pretty text-lg leading-snug text-zinc-300 lg:sr-only">
                                {item.description}
                            </p>
                        </>
                    );
                    const props = {
                        className:
                            'block lg:py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400',
                        onMouseEnter: () => handlePoint(index),
                        onFocus: () => handlePoint(index)
                    };
                    return (
                        <li key={item.key}>
                            {item.href ? (
                                <a href={item.href} {...props}>
                                    {content}
                                </a>
                            ) : (
                                <Link to={item.to ?? '/work'} {...props}>
                                    {content}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>
            <div aria-hidden="true" className="hidden lg:block">
                <div className="sticky top-28">
                    {current.video ? (
                        <ShowcaseCardVideo
                            key={current.key}
                            ref={videoRef}
                            publicId={current.video}
                            title={current.title}
                            className="aspect-16/10 w-full rounded-md object-left-top"
                        />
                    ) : (
                        <img
                            key={current.key}
                            src={current.image}
                            alt=""
                            className="aspect-16/10 w-full rounded-md object-cover object-left-top"
                        />
                    )}
                    <p className="mt-5 min-h-[5.5rem] max-w-2xl text-pretty text-xl leading-snug text-zinc-200">
                        {current.description}
                    </p>
                </div>
            </div>
        </div>
    );
}
