import { Form, Link, useSearchParams } from 'react-router';
import { tils as tilCollection } from '~/content';
import type { Route } from './+types/til';
import { EntryList } from '~/components/EntryList';
import { PageHeader } from '~/components/PageHeader';
import { tagVariants } from '~/components/Tag';
import { generateRouteMeta } from '~/utils/seo';
import { cx } from '~/cva.config';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'TIL',
        descriptionContent:
            'Short things I have learned: snippets, discoveries, and explanations from Seth Davis on web development, React, TypeScript, and more.',
        ogUrl: 'https://sethdavis.tech/til'
    });
}

export function loader() {
    const tils = tilCollection.published();
    const posts = tils.map((t) => ({
        id: t.slug,
        slug: t.slug,
        title: t.frontmatter.title,
        excerpt: t.frontmatter.excerpt,
        createdAt: t.frontmatter.createdAt,
        tags: t.frontmatter.tags.map((name) => ({ id: name, name }))
    }));
    const allTags = Array.from(
        new Set(tils.flatMap((t) => t.frontmatter.tags))
    ).sort();
    return { posts, allTags };
}

const PAGE_SIZE = 5;

export default function TILRoute({ loaderData }: Route.ComponentProps) {
    const [searchParams] = useSearchParams();
    const activeTopic = searchParams.get('topic');
    const filteredPosts = activeTopic
        ? loaderData.posts.filter((post) =>
              post.tags.some((tag) => tag.name === activeTopic)
          )
        : loaderData.posts;

    const pageParam = Number(searchParams.get('page'));
    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
    const currentPage = Math.min(
        Math.max(1, Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1),
        totalPages
    );
    const pagedPosts = filteredPosts.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    function pageHref(page: number) {
        const params = new URLSearchParams();
        if (activeTopic) params.set('topic', activeTopic);
        if (page > 1) params.set('page', String(page));
        const qs = params.toString();
        return qs ? `?${qs}` : '';
    }

    return (
        <>
            <PageHeader
                title="TIL"
                lead="Short things I have learned: snippets, discoveries, and quick explanations."
            />
            {loaderData.allTags.length > 0 && (
                <Form method="get" className="mb-14">
                    <fieldset className="flex flex-wrap gap-2">
                        <legend className="sr-only">Filter TILs by topic</legend>
                        <button
                            type="submit"
                            className={cx(
                                tagVariants({
                                    variant: activeTopic ? 'muted' : 'primary'
                                }),
                                'cursor-pointer'
                            )}
                        >
                            All
                        </button>
                        {loaderData.allTags.map((tag) => {
                            const isActive = activeTopic === tag;
                            if (isActive) {
                                return (
                                    <Link
                                        key={tag}
                                        to="/til"
                                        aria-pressed="true"
                                        title="Clear filter"
                                        className={cx(
                                            tagVariants({ variant: 'primary' }),
                                            'cursor-pointer'
                                        )}
                                    >
                                        {tag}
                                    </Link>
                                );
                            }
                            return (
                                <button
                                    key={tag}
                                    type="submit"
                                    name="topic"
                                    value={tag}
                                    aria-pressed="false"
                                    className={cx(
                                        tagVariants({ variant: 'muted' }),
                                        'cursor-pointer'
                                    )}
                                >
                                    {tag}
                                </button>
                            );
                        })}
                    </fieldset>
                </Form>
            )}
            {pagedPosts.length > 0 ? (
                <EntryList
                    entries={pagedPosts.map((post) => ({
                        key: post.id,
                        to: `/til/${post.slug}`,
                        title: post.title,
                        summary: post.excerpt,
                        meta: post.tags.map((tag) => tag.name).join(', ')
                    }))}
                />
            ) : activeTopic ? (
                <p className="text-lg">
                    No TILs tagged <code>{activeTopic}</code> yet.
                </p>
            ) : (
                <p className="text-lg">Nothing here yet. Check back soon.</p>
            )}
            {totalPages > 1 && (
                <nav
                    aria-label="Pagination"
                    className="mb-24 mt-16 flex items-center justify-between text-lg"
                >
                    {currentPage > 1 ? (
                        <Link
                            to={pageHref(currentPage - 1)}
                            className="underline decoration-primary-500/60 underline-offset-4 hover:decoration-primary-400 py-1"
                        >
                            Newer
                        </Link>
                    ) : (
                        <span />
                    )}
                    <span className="text-zinc-400">
                        Page {currentPage} of {totalPages}
                    </span>
                    {currentPage < totalPages ? (
                        <Link
                            to={pageHref(currentPage + 1)}
                            className="underline decoration-primary-500/60 underline-offset-4 hover:decoration-primary-400 py-1"
                        >
                            Older
                        </Link>
                    ) : (
                        <span />
                    )}
                </nav>
            )}
            {totalPages <= 1 && <div className="pb-24" />}
        </>
    );
}
