import { Button } from '~/components/Button';
import { Linky } from '~/components/Linky';
import { cx } from '~/cva.config';

const STOREFRONT_URL = 'https://techwithseth.com/digital-goods';
const UTM = 'utm_source=sethdavis.tech&utm_medium=homepage&utm_campaign=shutter';

type Props = {
    className?: string;
};

export function ShutterPromo({ className }: Props) {
    return (
        <div className={cx('grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center xl:gap-x-20', className)}>
            <div>
                <h2 className="display-lg text-zinc-50">Shutter</h2>
                <p className="mt-5 text-pretty text-xl leading-snug text-zinc-200">
                    A Claude Code plugin. Screenshots, looping GIFs, and showcase videos of your web
                    app from one sentence. Claude drives a real browser and hands you the file.
                </p>
                <p className="mt-4 text-lg text-zinc-300">
                    $19 one-time, all 1.x updates included.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                    <Button size="lg" href={`${STOREFRONT_URL}/shutter?${UTM}`}>
                        Get Shutter
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        to="/til/browser-capture-with-agent-browser"
                    >
                        How it works
                    </Button>
                </div>
                <p className="mt-6 text-lg text-zinc-300">
                    Want to read first?{' '}
                    <Linky
                        href={`${STOREFRONT_URL}/shutter-guide?${UTM}`}
                        data-ph-capture-attribute-promo="shutter-guide"
                    >
                        The Shutter Guide is free
                    </Linky>
                </p>
            </div>
            <img
                src="https://res.cloudinary.com/setholito/image/upload/f_auto,q_auto,c_scale,w_960/v1/portfolio/shutter-product-page-2026-12.jpg"
                alt="A frame from a Shutter showcase video: Shutter's own product page on Tech with Seth, with the recorded cursor on the buy button"
                width={960}
                height={540}
                loading="lazy"
                className="h-auto w-full rounded-md"
            />
        </div>
    );
}
