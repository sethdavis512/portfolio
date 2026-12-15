import type { HTMLAttributes, PropsWithChildren } from 'react';
import { cva, cx } from '~/cva.config';
import type { VariantProps } from 'cva';
import { Card } from './Card';

export const tagVariants = cva({
    base: 'inline-block px-2.5 py-1 text-sm',
    variants: {
        variant: {
            primary:
                'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100',
            secondary:
                'bg-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-200',
            muted: 'bg-transparent text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400'
        }
    },
    defaultVariants: {
        variant: 'primary'
    },
    compoundVariants: []
});

interface TagProps
    extends HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof tagVariants> {}

export function Tag({
    className,
    children,
    variant
}: PropsWithChildren<TagProps>) {
    return (
        <Card className={cx(tagVariants({ variant, className }))}>
            {children}
        </Card>
    );
}
