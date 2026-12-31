import type { ReactNode } from 'react';
import { Link, redirect } from 'react-router';
import { MdxContent } from '~/components/MdxContent';
import { EpisodeAudio } from '~/components/EpisodeAudio';
import { ShowcaseHeroVideo } from '~/components/ShowcaseVideo';
import { HiringCallToAction } from '~/components/HiringCallToAction';
import { HeroImage } from '~/components/HeroImage';
import { ImageGalleryModal } from '~/components/ImageGalleryModal';
import { TechStackLogos, type LogoName } from '~/components/TechStackLogos';
import { Testimonial } from '~/components/Testimonial';
import { getTestimonialsByWorkSlug } from '~/content/data/testimonials';
import { works } from '~/content';
import type { WorkExample, WorkFrontmatter } from '~/content/types';
import { useImageGallery } from '~/hooks/useImageGallery';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/work-detail';

type WorkView = WorkFrontmatter & { slug: string };

export function meta({ loaderData }: Route.MetaArgs) {
    const work = loaderData?.work;
    return generateRouteMeta({
        pageTitle: work?.title || 'Work Not Found',
        descriptionContent: work?.description || 'Project by Seth Davis.',
        ogUrl: `https://sethdavis.tech/work/${work?.slug || ''}`,
        ogImage: work?.thumbnailImage || work?.heroImage || undefined
    });
}

export function loader({ params }: Route.LoaderArgs) {
    const lookup = works.bySlug(params.slug!);
    if (lookup.kind === 'moved') {
        throw redirect(lookup.to, 301);
    }
    if (lookup.kind === 'missing') {
        throw new Response('Not Found', { status: 404 });
    }

    const { item, next } = lookup;
    return {
        work: { ...item.frontmatter, slug: item.slug },
        next: next
            ? { slug: next.slug, title: next.frontmatter.title, description: next.frontmatter.description }
            : null
    };
}
function assetPath(src: string) {
    return src.replace(/\/upload\/[^/]*\/v\d+\//, '/upload/');
}

function buildGalleryImages(work: WorkFrontmatter) {
    const images: { src: string; alt: string }[] = [];

    if (work.heroImage) {
        images.push({
            src: work.heroImage,
            alt: work.title || 'Hero image'
        });
    }

    for (const gi of work.galleryImages ?? []) {
        if (gi.src && assetPath(gi.src) !== assetPath(work.heroImage)) {
            images.push({ src: gi.src, alt: gi.alt || work.title || 'Gallery image' });
        }
    }

    return images;
}

type FactRowProps = { term: string; children: ReactNode };

function FactRow({ term, children }: FactRowProps) {
    return (
        <div className="grid grid-cols-[6.5rem_1fr] gap-4">
            <dt className="text-zinc-400">{term}</dt>
            <dd className="min-w-0 text-zinc-100">{children}</dd>
        </div>
    );
}

function OutLink({
    href,
    kind,
    workSlug,
    children
}: {
    href: string;
    kind: 'demo' | 'source';
    workSlug: string;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            data-ph-capture-attribute-link_kind={kind}
            data-ph-capture-attribute-work_slug={workSlug}
            className="font-medium text-zinc-50 underline decoration-primary-400 underline-offset-4 transition-colors hover:text-primary-300"
        >
            {children}
        </a>
    );
}

function Masthead({ work }: { work: WorkView }) {
    const techStack = work.techStack as LogoName[];
    const year = new Date(work.createdAt).getUTCFullYear();

    return (
        <header className="pb-12 pt-8 sm:pb-16 sm:pt-14">
            <h1 className="display-xl text-zinc-50">{work.title}</h1>
            <div className="mt-9 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
                <p className="max-w-3xl text-pretty text-xl leading-snug text-zinc-100 sm:text-2xl sm:leading-snug">
                    {work.description}
                </p>
                <dl className="space-y-3 text-lg leading-snug">
                    <FactRow term="Year">{year}</FactRow>
                    {work.role && <FactRow term="Role">{work.role}</FactRow>}
                    {techStack.length > 0 && (
                        <FactRow term="Built with">
                            <span className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                                <TechStackLogos logos={techStack} />
                            </span>
                        </FactRow>
                    )}
                    {(work.demoUrl || work.sourceUrl) && (
                        <FactRow term="Links">
                            <span className="flex flex-col items-start gap-2">
                                {work.demoUrl && (
                                    <OutLink href={work.demoUrl} kind="demo" workSlug={work.slug}>
                                        {work.demoUrlText || 'Visit site'}
                                    </OutLink>
                                )}
                                {work.sourceUrl && (
                                    <OutLink href={work.sourceUrl} kind="source" workSlug={work.slug}>
                                        Source code
                                    </OutLink>
                                )}
                            </span>
                        </FactRow>
                    )}
                </dl>
            </div>
        </header>
    );
}

type ChapterProps = { title: string; children: ReactNode };

function Chapter({ title, children }: ChapterProps) {
    return (
        <section className="grid gap-4 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 className="display-md text-zinc-50 lg:sticky lg:top-28 lg:self-start">{title}</h2>
            <div className="max-w-[42rem] break-words text-xl leading-normal text-zinc-200">
                {children}
            </div>
        </section>
    );
}

function PullQuote({ children }: { children: ReactNode }) {
    return (
        <figure className="pb-16 pt-4 sm:pb-20">
            <blockquote className="max-w-[24ch] font-display text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-zinc-50">
                &ldquo;{children}&rdquo;
            </blockquote>
        </figure>
    );
}

function InAction({ examples }: { examples: WorkExample[] }) {
    return (
        <section className="pb-20 sm:pb-28">
            <h2 className="display-lg mb-12 text-zinc-50">Straight from the product</h2>
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
                {examples.map(function (example) {
                    return (
                        <figure key={example.video}>
                            <ShowcaseHeroVideo
                                publicId={example.video}
                                title={example.title}
                                aspectRatio={example.aspect}
                                width={1280}
                                placement="example"
                            />
                            <figcaption className="mt-4 max-w-xl">
                                <span className="block text-xl font-semibold text-zinc-50">
                                    {example.title}
                                </span>
                                <span className="mt-1.5 block text-pretty text-lg leading-snug text-zinc-300">
                                    {example.caption}
                                </span>
                            </figcaption>
                        </figure>
                    );
                })}
            </div>
        </section>
    );
}

type FilmstripProps = { images: { src: string; alt: string }[]; onOpen: (index: number) => void };

function Filmstrip({ images, onOpen }: FilmstripProps) {
    return (
        <section className="pb-20 sm:pb-28">
            <h2 className="display-lg mb-10 text-zinc-50">Screens</h2>
            <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:-mx-8 sm:px-8">
                {images.map(function (image, index) {
                    return (
                        <li key={`${index}-${image.src}`} className="shrink-0 snap-center">
                            <button
                                type="button"
                                aria-label={`Enlarge: ${image.alt}`}
                                onClick={function () {
                                    onOpen(index);
                                }}
                                className="group block cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
                            >
                                <span className="block overflow-hidden rounded-md bg-zinc-900">
                                    <img
                                        src={image.src}
                                        alt=""
                                        loading="lazy"
                                        className="h-52 w-auto max-w-none object-cover sm:h-80"
                                    />
                                </span>
                                <span className="mt-3 block max-w-80 text-pretty text-zinc-300 group-hover:text-zinc-50">
                                    {image.alt}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

type NextProjectProps = { next: { slug: string; title: string; description: string } };

function NextProject({ next }: NextProjectProps) {
    return (
        <Link
            to={`/work/${next.slug}`}
            className="group block pb-24 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-400 sm:pb-32"
        >
            <span className="display-xl block text-zinc-50 transition-colors group-hover:text-primary-400">
                {next.title}
            </span>
            <span className="mt-5 block max-w-2xl text-pretty text-xl leading-snug text-zinc-300">
                {next.description}
            </span>
            <span className="mt-5 block text-lg underline decoration-primary-400 underline-offset-4">
                See the next project
            </span>
        </Link>
    );
}

function WorkLayout({
    work,
    next
}: {
    work: WorkView;
    next: { slug: string; title: string; description: string } | null;
}) {
    const galleryImages = buildGalleryImages(work);
    const filmOffset = work.showcaseVideo ? 0 : 1;
    const filmImages = galleryImages.slice(filmOffset);
    const { isOpen, selectedIndex, openGallery, closeGallery } = useImageGallery();

    const lookup = works.bySlug(work.slug);
    const workModule = lookup.kind === 'found' ? lookup.item : null;
    const hasContent = work.hasContent && workModule;
    const testimonials = getTestimonialsByWorkSlug(work.slug);

    const chapters = [
        { title: 'Overview', body: work.about },
        { title: 'What I learned', body: work.learned },
        { title: 'Why it matters', body: work.impact }
    ].filter(function (chapter) {
        return Boolean(chapter.body);
    });

    return (
        <>
            <Masthead work={work} />

            {work.showcaseVideo ? (
                <figure>
                    <ShowcaseHeroVideo
                        key={work.showcaseVideo}
                        publicId={work.showcaseVideo}
                        title={work.title}
                        sound={work.showcaseSound}
                        expandable={work.showcaseSound}
                    />
                    <figcaption className="mt-3 text-zinc-400">
                        {work.showcaseCaption || 'Walkthrough of the live site'}. Recorded with an
                        automated browser.
                    </figcaption>
                </figure>
            ) : (
                work.heroImage && (
                    <HeroImage
                        src={work.heroImage}
                        alt={work.title || 'Project hero'}
                        clickable={galleryImages.length > 1}
                        onClick={function () {
                            openGallery(0);
                        }}
                        imageCount={galleryImages.length > 1 ? galleryImages.length : undefined}
                    />
                )
            )}

            {work.episode && <EpisodeAudio episode={work.episode} workSlug={work.slug} />}

            <div className="space-y-14 py-20 sm:py-28">
                {hasContent && workModule ? (
                    <section>
                        <MdxContent Component={workModule.body} />
                    </section>
                ) : (
                    chapters.map(function (chapter, index) {
                        return (
                            <div key={chapter.title}>
                                {work.pullQuote && index === chapters.length - 1 && (
                                    <PullQuote>{work.pullQuote}</PullQuote>
                                )}
                                <Chapter title={chapter.title}>
                                    <p>{chapter.body}</p>
                                </Chapter>
                            </div>
                        );
                    })
                )}
            </div>

            {work.examples && work.examples.length > 0 && <InAction examples={work.examples} />}

            {filmImages.length > 0 && (
                <Filmstrip
                    images={filmImages}
                    onOpen={function (index) {
                        openGallery(index + filmOffset);
                    }}
                />
            )}

            {testimonials.length > 0 && (
                <section className="space-y-14 pb-20 sm:pb-28">
                    {testimonials.map(function (testimonial) {
                        return <Testimonial key={testimonial.id} testimonial={testimonial} />;
                    })}
                </section>
            )}

            {next && <NextProject next={next} />}

            <HiringCallToAction />

            <ImageGalleryModal
                images={galleryImages}
                isOpen={isOpen}
                onClose={closeGallery}
                initialIndex={selectedIndex}
            />
        </>
    );
}

export default function WorkDetailRoute({ loaderData }: Route.ComponentProps) {
    return (
        <WorkLayout
            work={loaderData.work}
            next={loaderData.next}
        />
    );
}
