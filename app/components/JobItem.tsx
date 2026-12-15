import type { PropsWithChildren } from 'react';
import { cx } from '~/cva.config';

interface JobItemProps {
    title: string;
    className?: string;
    company?: string;
    dates?: string;
    location?: string;
}

export function JobItem({
    children,
    className,
    company,
    dates,
    location,
    title
}: PropsWithChildren<JobItemProps>) {
    const place = [company, location].filter(Boolean).join(', ');

    return (
        <section className={cx('grid gap-4 pb-14 lg:grid-cols-[5fr_7fr] lg:gap-16', className)}>
            <header>
                <h3 className="display-md text-zinc-50">{title}</h3>
                {place && <p className="mt-2 text-lg text-zinc-200">{place}</p>}
                {dates && <p className="mt-1 text-lg tabular-nums text-zinc-400">{dates}</p>}
            </header>
            <div className="max-w-[44rem] text-lg leading-normal text-zinc-200">{children}</div>
        </section>
    );
}
