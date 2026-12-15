import type { ReactNode } from 'react';

type PageHeaderProps = { title: string; lead?: ReactNode; children?: ReactNode };

export function PageHeader({ title, lead, children }: PageHeaderProps) {
    return (
        <header className="pb-14 pt-8 sm:pb-20 sm:pt-14">
            <h1 className="display-xl max-w-[16ch] text-zinc-50">{title}</h1>
            {lead && (
                <p className="mt-7 max-w-3xl text-pretty text-xl leading-snug text-zinc-200 sm:text-2xl sm:leading-snug">
                    {lead}
                </p>
            )}
            {children}
        </header>
    );
}
