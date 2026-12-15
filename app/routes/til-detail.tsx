import { redirect } from 'react-router';
import { tils } from '~/content';
import { MdxContent } from '~/components/MdxContent';
import type { Route } from './+types/til-detail';
import { generateRouteMeta } from '~/utils/seo';

export function meta({ loaderData }: Route.MetaArgs) {
    return generateRouteMeta({
        pageTitle: loaderData?.post?.title || 'TIL',
        descriptionContent: loaderData?.post?.excerpt
            || `TIL: "${loaderData?.post?.title}" by Seth Davis.`,
        ogUrl: `https://sethdavis.tech/til/${loaderData?.post?.slug || ''}`
    });
}

export function loader({ params }: Route.LoaderArgs) {
    const lookup = tils.bySlug(params.slug!);
    if (lookup.kind === 'moved') {
        throw redirect(lookup.to, 301);
    }
    if (lookup.kind !== 'found') {
        throw new Response('Not Found', { status: 404 });
    }
    const til = lookup.item;
    return {
        post: {
            slug: til.slug,
            title: til.frontmatter.title,
            excerpt: til.frontmatter.excerpt,
            tags: til.frontmatter.tags
        }
    };
}

export default function TILDetailRoute({ loaderData }: Route.ComponentProps) {
    const lookup = tils.bySlug(loaderData.post.slug);

    if (lookup.kind !== 'found') {
        return <p>{'Entry not found :('}</p>;
    }

    return (
        <>
            <header className="pb-12 pt-8 sm:pt-14">
                <h1 className="display-lg max-w-[22ch] text-zinc-50">{loaderData.post.title}</h1>
                {loaderData.post.tags.length > 0 && (
                    <p className="mt-5 text-lg text-zinc-400">{loaderData.post.tags.join(', ')}</p>
                )}
            </header>
            <div className="pb-24 sm:pb-32">
                <MdxContent Component={lookup.item.body} />
            </div>
        </>
    );
}
