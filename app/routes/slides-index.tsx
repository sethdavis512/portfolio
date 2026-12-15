import { EntryList } from '~/components/EntryList';
import { PageHeader } from '~/components/PageHeader';
import { decks as deckCollection } from '~/content';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/slides-index';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Slides',
        descriptionContent:
            'Slide decks by Seth Davis: MDX slideshows with keyboard navigation.',
        ogUrl: 'https://sethdavis.tech/slides'
    });
}

export function loader() {
    const decks = deckCollection.published().map((d) => ({
        slug: d.slug,
        title: d.frontmatter.title,
        description: d.frontmatter.description ?? null,
        slideCount: d.body.slides.length
    }));
    return { decks };
}

export default function SlidesIndexRoute({ loaderData }: Route.ComponentProps) {
    return (
        <>
            <PageHeader
                title="Slides"
                lead="Slide decks you can step through. Use ← and → to navigate once you're inside a deck."
            />
            <section className="pb-24 sm:pb-32">
                {loaderData.decks.length > 0 ? (
                    <EntryList
                        entries={loaderData.decks.map((deck) => ({
                            key: deck.slug,
                            to: `/slides/${deck.slug}`,
                            title: deck.title,
                            summary: deck.description,
                            meta: `${deck.slideCount} slide${deck.slideCount === 1 ? '' : 's'}`
                        }))}
                    />
                ) : (
                    <p className="text-lg">No decks yet.</p>
                )}
            </section>
        </>
    );
}
