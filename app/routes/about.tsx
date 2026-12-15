import { aboutFacts } from '~/content/data/about-facts';
import { quotes } from '~/content/data/quotes';
import { values } from '~/content/data/values';
import { generateRouteMeta } from '~/utils/seo';
import { Linky } from '~/components/Linky';
import type { Route } from './+types/about';
import { Button } from '~/components/Button';
import { CONTACT_EMAIL } from '~/constants';

const HEADSHOT_URL =
    'https://res.cloudinary.com/setholito/image/upload/c_fill,f_auto,q_auto,w_1024,h_1024/v1/portfolio/seth-davis-portrait-2026-12.jpg';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'About',
        descriptionContent:
            'Learn about Seth Davis, a senior frontend engineer based in Austin, Texas, who helps product teams ship better interfaces with design systems and AI tooling. Austin FC fan and React Router enthusiast.',
        ogUrl: 'https://sethdavis.tech/about'
    });
}

export function loader() {
    return { aboutFacts, quotes, values };
}

export default function AboutRoute({ loaderData }: Route.ComponentProps) {
    const { aboutFacts, quotes, values } = loaderData;

    return (
        <>
            <div className="grid items-end gap-10 pb-20 pt-8 sm:pb-28 sm:pt-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
                <div>
                    <h1 className="display-xl text-zinc-50">About me</h1>
                    <p className="mt-7 max-w-3xl text-pretty text-xl leading-snug text-zinc-100 sm:text-2xl sm:leading-snug">
                        I'm a senior frontend engineer in Austin, Texas. I help product teams ship
                        better interfaces with design systems and AI tooling.
                    </p>
                </div>
                <img
                    src={HEADSHOT_URL}
                    alt="Seth Davis in a navy sweater, sitting at a wooden desk with his hands folded"
                    width={1024}
                    height={1024}
                    className="aspect-square w-full max-w-md rounded-md object-cover lg:justify-self-end"
                />
            </div>

            {values.length > 0 && (
                <section className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
                    <h2 className="display-lg text-zinc-50 lg:sticky lg:top-28 lg:self-start">
                        How I Work
                    </h2>
                    <ul className="space-y-10">
                        {values.map((value) => (
                            <li key={value.id}>
                                <h3 className="display-md text-zinc-50">{value.title}</h3>
                                <p className="mt-2 max-w-[40rem] text-pretty text-xl leading-snug text-zinc-300">
                                    {value.description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section className="full-bleed bg-zinc-900">
                <div className="shell py-20 sm:py-28">
                    <h2 className="sr-only">Facts</h2>
                    <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {aboutFacts.map((fact) => (
                            <div key={fact.id}>
                                <dt className="text-xl font-semibold text-zinc-50">{fact.title}</dt>
                                {fact.content && (
                                    <dd className="mt-1.5 text-pretty text-lg leading-snug text-zinc-300">
                                        {fact.linkUrl ? (
                                            fact.linkExternal === 'true' ? (
                                                <Linky href={fact.linkUrl}>{fact.content}</Linky>
                                            ) : (
                                                <Linky to={fact.linkUrl}>{fact.content}</Linky>
                                            )
                                        ) : (
                                            fact.content
                                        )}
                                    </dd>
                                )}
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="py-20 sm:py-28">
                <h2 className="display-lg mb-14 text-zinc-50">Motivation</h2>
                <ul className="space-y-12">
                    {quotes.map((quote) => (
                        <li key={quote.id}>
                            <blockquote>
                                <p className="max-w-5xl text-pretty font-display text-[clamp(1.375rem,2.5vw,2.375rem)] font-medium leading-[1.2] tracking-[-0.01em] text-zinc-50">
                                    &ldquo;{quote.text}&rdquo;
                                </p>
                                <footer className="mt-3 text-lg text-zinc-400">{quote.author}</footer>
                            </blockquote>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="pb-24 sm:pb-32">
                <h2 className="display-lg text-zinc-50">Want to see it in action?</h2>
                <p className="mt-5 max-w-2xl text-pretty text-xl leading-snug text-zinc-200">
                    Check out projects where I put these values into practice, or get in touch to
                    discuss working together.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <Button to="/work" size="lg">
                        See my work
                    </Button>
                    <Button to="/contact" size="lg" variant="outline">
                        Get in touch
                    </Button>
                </div>
                <p className="mt-7 text-lg text-zinc-300">
                    Or email me directly at{' '}
                    <Linky
                        href={`mailto:${CONTACT_EMAIL}`}
                        data-ph-capture-attribute-link_kind="email"
                    >
                        {CONTACT_EMAIL}
                    </Linky>
                </p>
            </section>
        </>
    );
}
