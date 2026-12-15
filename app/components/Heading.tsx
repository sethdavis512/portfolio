import type { ReactNode } from 'react';
import { cva, cx } from '~/cva.config';

interface HeadingProps {
    children: ReactNode;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    className?: string;
    id?: string;
    size?: '1' | '2' | '3' | '4' | '5' | '6';
    borderBottom?: boolean;
}

const headingVariants = cva({
    variants: {
        size: {
            '1': 'display-xl mb-6',
            '2': 'display-lg mb-5',
            '3': 'display-md mb-4',
            '4': 'text-2xl tracking-[-0.01em]',
            '5': 'text-lg',
            '6': 'text-md'
        }
    },
    defaultVariants: {
        size: '2'
    }
});

export function Heading({
    as = 'h2',
    children,
    className,
    id,
    size = '2'
}: HeadingProps) {
    const Component = as;

    return (
        <Component
            id={id}
            className={cx(
                'font-display font-bold leading-[1.15] text-zinc-900 dark:text-zinc-50',
                headingVariants({ className, size })
            )}
        >
            {children}
        </Component>
    );
}
