import { Button } from '~/components/Button';
import { cx } from '~/cva.config';

type Props = {
    className?: string;
};

export function HiringCallToAction({ className }: Props) {
    return (
        <section className={cx('full-bleed bg-zinc-900', className)}>
            <div className="shell flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
                <div className="max-w-2xl">
                    <h2 className="display-md text-zinc-50">Hiring a senior frontend engineer?</h2>
                    <p className="mt-3 text-pretty text-lg leading-snug text-zinc-300">
                        I'm looking for my next role on a product team, building design systems and
                        AI tooling. The resume has the details, and my inbox is open.
                    </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-4">
                    <Button to="/resume">View resume</Button>
                    <Button to="/contact" variant="outline">
                        Get in touch
                    </Button>
                </div>
            </div>
        </section>
    );
}
