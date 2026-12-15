import { Button } from '~/components/Button';
import { Linky } from '~/components/Linky';
import { PageHeader } from '~/components/PageHeader';
import { generateRouteMeta } from '~/utils/seo';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Thank You',
        descriptionContent:
            'Thank you for your purchase! Your support means the world.',
        ogUrl: 'https://sethdavis.tech/thank-you'
    });
}

export default function ThankYouRoute() {
    return (
        <div className="pb-24 sm:pb-32">
            <PageHeader
                title="Thank you for your purchase!"
                lead="You should receive a confirmation email from Polar within the next few minutes. It will contain your purchase details and download links, if there are any."
            />
            <div className="flex flex-wrap gap-4">
                <Button size="lg" href="https://techwithseth.com/digital-goods">
                    Browse Digital Goods
                </Button>
                <Button size="lg" variant="outline" to="/work">
                    View my work
                </Button>
            </div>
            <h2 className="display-md mt-16 text-zinc-50">Need help?</h2>
            <p className="mt-3 max-w-2xl text-pretty text-xl leading-snug text-zinc-300">
                If you have any questions or run into issues, reach me on{' '}
                <Linky href="https://x.com/sethdavis512">X (@sethdavis512)</Linky> or{' '}
                <Linky href="https://www.linkedin.com/in/sethdavis512/">LinkedIn</Linky>.
            </p>
        </div>
    );
}
