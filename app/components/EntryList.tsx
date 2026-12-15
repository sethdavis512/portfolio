import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Entry = { key: string; to: string; title: string; summary?: string | null; meta?: ReactNode };

type EntryListProps = { entries: Entry[] };

export function EntryList({ entries }: EntryListProps) {
    return (
        <ul className="space-y-10 sm:space-y-12">
            {entries.map((entry) => (
                <li key={entry.key}>
                    <Link
                        to={entry.to}
                        className="group grid gap-x-12 gap-y-2 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-400 lg:grid-cols-[7fr_5fr]"
                    >
                        <h3 className="display-md text-zinc-50 transition-colors group-hover:text-primary-400">
                            {entry.title}
                        </h3>
                        <div className="text-lg leading-snug text-zinc-300">
                            {entry.summary && <p className="text-pretty">{entry.summary}</p>}
                            {entry.meta && <p className="mt-2 text-base text-zinc-400">{entry.meta}</p>}
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
