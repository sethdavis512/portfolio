import { Link } from 'react-router';
import { HiringCallToAction } from '~/components/HiringCallToAction';
import { Linky } from '~/components/Linky';
import { PageHeader } from '~/components/PageHeader';
import {
    LAB_PIECE_COUNT,
    LAB_URL,
    labEmbedUrl,
    labGroups,
    labPath,
    labPieces,
    type LabPiece
} from '~/content/data/lab';
import { cx } from '~/cva.config';
import { generateRouteMeta } from '~/utils/seo';
import type { Route } from './+types/lab';

export function meta({ loaderData }: Route.MetaArgs) {
    const piece = loaderData?.piece;
    const chosen = loaderData?.chosen;
    return generateRouteMeta({
        pageTitle: piece && chosen ? `${piece.title}, from the UI Lab` : 'UI Lab',
        descriptionContent:
            piece && chosen
                ? `${piece.what} ${piece.why}`
                : 'Working interface ideas by Seth Davis you can try in the page, with what each one is good for and where the idea comes from.',
        ogUrl: `https://sethdavis.tech${piece && chosen ? labPath(piece.slug) : '/lab'}`
    });
}

export function loader({ params }: Route.LoaderArgs) {
    if (!params.piece) return { piece: labPieces[0], chosen: false };
    const piece = labPieces.find((candidate) => candidate.slug === params.piece);
    if (!piece) throw new Response('Not Found', { status: 404 });
    return { piece, chosen: true };
}

type PieceNavProps = { current: string };

function PieceNav({ current }: PieceNavProps) {
    return (
        <nav
            aria-label="Lab pieces"
            className="-mx-5 flex gap-8 overflow-x-auto px-5 pb-3 [scrollbar-width:thin] sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:space-y-9 lg:overflow-visible lg:p-0"
        >
            {labGroups.map((group) => (
                <section key={group.title} className="shrink-0">
                    <h2 className="text-zinc-400">{group.title}</h2>
                    <ul className="mt-1.5 flex gap-5 lg:block">
                        {group.pieces.map((piece) => (
                            <li key={piece.slug}>
                                <Link
                                    to={labPath(piece.slug)}
                                    preventScrollReset
                                    aria-current={piece.slug === current ? 'page' : undefined}
                                    className={cx(
                                        'block whitespace-nowrap py-2 font-display text-xl font-semibold leading-tight tracking-[-0.015em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 lg:py-1.5 lg:text-2xl',
                                        piece.slug === current
                                            ? 'text-primary-400'
                                            : 'text-zinc-100 hover:text-primary-300'
                                    )}
                                >
                                    {piece.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </nav>
    );
}

type PieceStageProps = { piece: LabPiece };

function PieceStage({ piece }: PieceStageProps) {
    return (
        <article className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <iframe
                key={piece.slug}
                src={labEmbedUrl(piece.slug)}
                title={`${piece.title}, a working demo`}
                className="block h-[35rem] w-full rounded-md bg-[#081222]"
            />
            <div className="mt-7 grid gap-x-10 gap-y-5 xl:grid-cols-[5fr_6fr]">
                <div>
                    <h3 className="display-md text-zinc-50">{piece.title}</h3>
                    <p className="mt-3 text-pretty text-lg leading-snug text-zinc-300">{piece.what}</p>
                    {piece.note && <p className="mt-3 text-zinc-400">{piece.note}</p>}
                </div>
                <div>
                    <p className="text-pretty text-xl leading-snug text-zinc-100">{piece.why}</p>
                    <p className="mt-4 text-pretty text-lg leading-snug text-zinc-300">
                        <span className="font-semibold text-zinc-100">Good for:</span> {piece.fits}
                    </p>
                    {piece.source && (
                        <p className="mt-2 text-lg text-zinc-300">
                            <span className="font-semibold text-zinc-100">Learned from:</span>{' '}
                            <Linky href={piece.source.url}>{piece.source.label}</Linky>
                        </p>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function LabRoute({ loaderData }: Route.ComponentProps) {
    const { piece } = loaderData;

    return (
        <>
            <PageHeader
                title="UI Lab"
                lead={
                    <>
                        Working interface ideas you can try right here, sorted by the problem they
                        solve. Each one says why it&apos;s worth using and where the idea comes from.
                    </>
                }
            >
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-lg">
                    <Linky to="/work/ui-lab">Why I keep a lab</Linky>
                    <Linky href={LAB_URL}>Open all {LAB_PIECE_COUNT} pieces</Linky>
                </p>
            </PageHeader>
            <div className="grid gap-x-14 gap-y-8 pb-24 sm:pb-32 lg:grid-cols-[15rem_minmax(0,1fr)] xl:gap-x-20">
                <PieceNav current={piece.slug} />
                <PieceStage piece={piece} />
            </div>
            <HiringCallToAction />
        </>
    );
}
