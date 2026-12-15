import { Link } from 'react-router';
import { Button } from '~/components/Button';
import { Linky } from '~/components/Linky';
import { PageHeader } from '~/components/PageHeader';
import { decks } from '~/content';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/slides-deck-index';

export function meta({ loaderData }: Route.MetaArgs) {
    const title = loaderData?.title ?? 'Slides';
    return generateRouteMeta({
        pageTitle: title,
        descriptionContent:
            loaderData?.description ??
            'A slideshow by Seth Davis.',
        ogUrl: loaderData
            ? `https://sethdavis.tech/slides/${loaderData.slug}`
            : 'https://sethdavis.tech/slides'
    });
}

export function loader({ params }: Route.LoaderArgs) {
    const lookup = decks.bySlug(params.deckId!);
    if (lookup.kind !== 'found') {
        throw new Response('Not Found', { status: 404 });
    }
    const deck = lookup.item.body;
    const firstSlideId = decks.firstSlideId(deck);

    return {
        slug: deck.slug,
        title: deck.meta.title,
        description: deck.meta.description ?? null,
        updatedAt: deck.meta.updatedAt ?? null,
        tags: deck.meta.tags ?? [],
        firstSlideId,
        slides: deck.slides.map((s, i) => ({
            id: s.id,
            title: s.title,
            position: i + 1
        }))
    };
}

function formatDuration(slideCount: number) {
    const seconds = slideCount * 15;
    if (seconds < 60) return `~${seconds}s`;
    const minutes = Math.round(seconds / 60);
    return `~${minutes} min`;
}

export default function SlidesDeckIndexRoute({
    loaderData
}: Route.ComponentProps) {
    const { slug, title, description, updatedAt, tags, firstSlideId, slides } =
        loaderData;

    return (
        <>
            <PageHeader title={title} lead={description}>
                <p className="mt-5 text-lg text-zinc-400">
                    {[
                        `${slides.length} slide${slides.length === 1 ? '' : 's'}`,
                        formatDuration(slides.length),
                        updatedAt && `Updated ${updatedAt}`,
                        ...tags
                    ]
                        .filter(Boolean)
                        .join(', ')}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                    <Button size="lg" to={`/slides/${slug}/${firstSlideId}`}>
                        Start slideshow
                    </Button>
                    <Linky to="/slides" className="text-lg">
                        All slides
                    </Linky>
                </div>
            </PageHeader>
            <section className="pb-24 sm:pb-32">
                <h2 className="display-md mb-6 text-zinc-50">Outline</h2>
                <ol className="space-y-1 text-xl">
                    {slides.map((slide) => (
                        <li key={slide.id}>
                            <Link
                                to={`/slides/${slug}/${slide.id}`}
                                className="flex gap-5 py-1.5 text-zinc-200 transition-colors hover:text-primary-400"
                            >
                                <span className="w-7 tabular-nums text-zinc-400">
                                    {slide.position}
                                </span>
                                {slide.title}
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    );
}
