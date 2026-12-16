import { Button } from '~/components/Button';
import { EntryList } from '~/components/EntryList';
import { HiringCallToAction } from '~/components/HiringCallToAction';
import { Linky } from '~/components/Linky';
import { ShowcaseHeroVideo } from '~/components/ShowcaseVideo';
import { ShutterPromo } from '~/components/ShutterPromo';
import { WorkIndex, type WorkIndexItem } from '~/components/WorkIndex';
import { ContentStyles } from '~/constants';
import { decks as deckCollection } from '~/content';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/home';

const CLOUDINARY =
    'https://res.cloudinary.com/setholito/image/upload/c_scale,f_auto,q_90,w_1280/v1/portfolio';

const FEATURED: WorkIndexItem[] = [
    {
        key: 'fresh-visit',
        title: 'Fresh Visit',
        description:
            'A browser agent that tests a site the way a first-time visitor would, then comes back with a video of the run and a verdict: Found, Stuck, or Out of steps.',
        image: `${CLOUDINARY}/freshvisit-landing-2026-11.png`,
        to: '/work/fresh-visit'
    },
    {
        key: 'ai-maniacs',
        title: 'AI Maniacs',
        description:
            'A free AI education platform for modern AI systems: agents, automation, and real workflows. Curriculum, infrastructure, and maintenance, all mine.',
        image: `${CLOUDINARY}/ai-maniacs-com.png`,
        to: '/work/ai-maniacs'
    },
    {
        key: 'iridium',
        title: 'Iridium',
        description:
            'The full-stack AI app starter behind my newer apps, with TypeScript, React Router, Better Auth, and Anthropic.',
        image: `${CLOUDINARY}/iridium-2026-login.png`,
        to: '/work/iridium'
    },
    {
        key: 'lone-star-ui',
        title: 'Lone Star UI',
        description:
            'A React 19 component library on Base UI, Tailwind CSS 4, and CVA, published to npm as ESM with full type declarations.',
        image: `${CLOUDINARY}/lone-star-ui-demo-parts-v2.png`,
        to: '/work/lone-star-ui'
    },
    {
        key: 'ui-lab',
        title: 'UI Lab',
        description:
            'Working interface ideas you can try in the page, from agent controls to a throwable visitor pass, with what each one is good for and where it comes from.',
        image: `${CLOUDINARY}/ui-lab-overview.png`,
        to: '/lab'
    },
    {
        key: 'skill-library',
        title: 'Claude Code Skill Library',
        description:
            'A 15-chapter guide to building a Claude Code skill library that compounds, with a worked example and copy-paste templates.',
        image: 'https://techwithseth.com/claude-code-skill-library-cover.png',
        href: 'https://techwithseth.com/digital-goods/claude-code-skill-library'
    }
];

export function meta() {
    return generateRouteMeta({
        pageTitle: ContentStyles.CURRENT_JOB_TITLE,
        fullTitle: `Seth Davis, ${ContentStyles.CURRENT_JOB_TITLE}`,
        descriptionContent:
            'Seth Davis helps product teams ship better interfaces faster, through design systems and AI tooling. Based in Austin, Texas.',
        ogUrl: 'https://sethdavis.tech'
    });
}

export function loader() {
    const decks = deckCollection
        .published()
        .slice(0, 3)
        .map((d) => ({
            slug: d.slug,
            title: d.frontmatter.title,
            description: d.frontmatter.description ?? null,
            slideCount: d.body.slides.length
        }));
    return { decks };
}

export default function Home({ loaderData }: Route.ComponentProps) {
    const { decks } = loaderData;

    return (
        <>
            <section className="pb-24 pt-8 sm:pb-32 sm:pt-14">
                <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center xl:gap-x-20">
                    <div>
                        <h1 className="display-xl mb-6 text-zinc-50">Seth Davis</h1>
                        <p className="text-pretty text-2xl leading-snug text-zinc-100">
                            I help product teams ship better interfaces faster, through design
                            systems and AI tooling.
                        </p>
                        <p className="mt-5 text-pretty text-lg leading-snug text-zinc-300">
                            {ContentStyles.CURRENT_JOB_TITLE} in Austin, Texas. Open to senior
                            frontend and frontend-leaning full-stack roles. Remote, hybrid, or
                            Austin.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button size="lg" to="/work">
                                See my work
                            </Button>
                            <Button size="lg" to="/resume" variant="outline">
                                View resume
                            </Button>
                        </div>
                    </div>
                    <ShowcaseHeroVideo
                        publicId="portfolio/showcase/resume-video-home-2026-12"
                        title="Seth Davis resume"
                        placement="hero"
                        scrubber
                        expandable
                        width={1280}
                    />
                </div>
            </section>

            <section className="pb-24 sm:pb-32">
                <h2 className="sr-only">Featured projects</h2>
                <WorkIndex items={FEATURED} />
                <Linky to="/work" className="mt-10 text-lg">
                    All projects
                </Linky>
            </section>

            <HiringCallToAction />

            <section className="py-24 sm:py-32">
                <ShutterPromo />
            </section>

            {decks.length > 0 && (
                <section className="pb-24 sm:pb-32">
                    <h2 className="display-lg mb-12 text-zinc-50">Recent slides</h2>
                    <EntryList
                        entries={decks.map((deck) => ({
                            key: deck.slug,
                            to: `/slides/${deck.slug}`,
                            title: deck.title,
                            summary: deck.description,
                            meta: `${deck.slideCount} slide${deck.slideCount === 1 ? '' : 's'}`
                        }))}
                    />
                    <Linky to="/writing" className="mt-12 text-lg">
                        All slides and writing
                    </Linky>
                </section>
            )}
        </>
    );
}
