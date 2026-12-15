import { Button } from '~/components/Button';
import { cx } from '~/cva.config';

type Props = {
    className?: string;
};

export function HiringCallToAction({ className }: Props) {
    return (
        <section className={cx('full-bleed bg-primary-400 text-black', className)}>
            <div className="shell grid gap-10 py-20 sm:py-28 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
                <h2 className="display-lg">Hiring a senior frontend engineer?</h2>
                <div>
                    <p className="text-pretty text-xl leading-snug">
                        I'm looking for my next role on a product team, building design systems and
                        AI tooling. The resume has the details, and my inbox is open.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-4">
                        <Button to="/resume" color="ink" size="lg">
                            View resume
                        </Button>
                        <Button to="/contact" color="ink" variant="outline" size="lg">
                            Get in touch
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
