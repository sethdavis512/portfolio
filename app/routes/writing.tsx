import { EntryList } from '~/components/EntryList';
import { Linky } from '~/components/Linky';
import { PageHeader } from '~/components/PageHeader';
import { decks as deckCollection, tils as tilCollection } from '~/content';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/writing';

const TIL_PREVIEW_COUNT = 5;

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Slides & Writing',
        descriptionContent:
            'Slide decks and short field notes from Seth Davis on web development, React, TypeScript, and AI tooling.',
        ogUrl: 'https://sethdavis.tech/writing'
    });
}

export function loader() {
    const decks = deckCollection.published().map((d) => ({
        slug: d.slug,
        title: d.frontmatter.title,
        description: d.frontmatter.description ?? null,
        slideCount: d.body.slides.length
    }));
    const tils = tilCollection.published();
    const posts = tils.slice(0, TIL_PREVIEW_COUNT).map((t) => ({
        id: t.slug,
        slug: t.slug,
        title: t.frontmatter.title,
        excerpt: t.frontmatter.excerpt,
        tags: t.frontmatter.tags.map((name) => ({ id: name, name }))
    }));
    return { decks, posts, totalTils: tils.length };
}

export default function WritingRoute({ loaderData }: Route.ComponentProps) {
    const { decks, posts, totalTils } = loaderData;

    return (
        <>
            <PageHeader
                title="Slides & Writing"
                lead="Slide decks you can step through, and short notes on things I have learned while building."
            />
            <section className="pb-20 sm:pb-28">
                <h2 className="display-lg mb-12 text-zinc-50">Slides</h2>
                {decks.length > 0 ? (
                    <EntryList
                        entries={decks.map((deck) => ({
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
                <Linky to="/slides" className="mt-12 text-lg">
                    All slides
                </Linky>
            </section>
            <section className="pb-24 sm:pb-32">
                <h2 className="display-lg mb-12 text-zinc-50">TIL</h2>
                {posts.length > 0 ? (
                    <EntryList
                        entries={posts.map((post) => ({
                            key: post.id,
                            to: `/til/${post.slug}`,
                            title: post.title,
                            summary: post.excerpt,
                            meta: post.tags.map((tag) => tag.name).join(', ')
                        }))}
                    />
                ) : (
                    <p className="text-lg">Nothing here yet. Check back soon.</p>
                )}
                <Linky to="/til" className="mt-12 text-lg">
                    {totalTils > TIL_PREVIEW_COUNT ? `All ${totalTils} notes` : 'All notes'}
                </Linky>
            </section>
        </>
    );
}
