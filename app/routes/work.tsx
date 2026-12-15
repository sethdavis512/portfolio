import { PageHeader } from '~/components/PageHeader';
import { WorkIndex } from '~/components/WorkIndex';
import { works as workCollection } from '~/content';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/work';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Work',
        descriptionContent:
            'Selected work by Seth Davis: AI products, design systems, component libraries, and client sites, with what each one taught him.',
        ogUrl: 'https://sethdavis.tech/work'
    });
}

export function loader() {
    const works = workCollection.published().map((w) => ({
        id: w.slug,
        title: w.frontmatter.title,
        slug: w.slug,
        description: w.frontmatter.description,
        cta: w.frontmatter.cta,
        sortOrder: w.frontmatter.sortOrder,
        thumbnailImage: w.frontmatter.thumbnailImage,
        showcaseVideo: w.frontmatter.showcaseVideo ?? null
    }));
    return { works };
}

export default function WorkRoute({ loaderData }: Route.ComponentProps) {
    return (
        <>
            <PageHeader title="Work" />
            <section className="pb-24 sm:pb-32">
                <WorkIndex
                    headingLevel="h2"
                    items={loaderData.works.map((item) => ({
                        key: item.id,
                        title: item.title,
                        description: item.description,
                        image: item.thumbnailImage,
                        to: `/work/${item.slug}`,
                        video: item.showcaseVideo
                    }))}
                />
            </section>
        </>
    );
}
