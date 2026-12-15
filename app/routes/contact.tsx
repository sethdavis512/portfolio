import { Linky } from '~/components/Linky';
import { CodepenLogo } from '~/components/logos/CodepenLogo';
import { GitHubLogo } from '~/components/logos/GitHubLogo';
import { LinkedInLogo } from '~/components/logos/LinkedInLogo';
import { XLogo } from '~/components/logos/XLogo';
import { PageHeader } from '~/components/PageHeader';
import { CONTACT_EMAIL } from '~/constants';
import { generateRouteMeta } from '~/utils/seo';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Contact',
        descriptionContent:
            'Get in touch with Seth Davis. Email directly about a role or a collaboration.',
        ogUrl: 'https://sethdavis.tech/contact'
    });
}

const socials = [
    { href: 'https://github.com/sethdavis512', label: 'GitHub', Logo: GitHubLogo },
    {
        href: 'https://www.linkedin.com/in/sethdavis512/',
        label: 'LinkedIn',
        Logo: LinkedInLogo
    },
    { href: 'https://www.x.com/sethdavis512/', label: 'X (Twitter)', Logo: XLogo },
    {
        href: 'https://www.codepen.io/sethdavis512/',
        label: 'CodePen',
        Logo: CodepenLogo
    }
];

export default function ContactRoute() {
    return (
        <div className="pb-24 sm:pb-32">
            <PageHeader
                title="Get in touch"
                lead="Hiring, or just want to compare notes? Email is the fastest way to reach me, or find me on any of the socials below."
            />
            <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-ph-capture-attribute-link_kind="email"
                className="break-words font-display text-[clamp(1.5rem,3.8vw,3.5rem)] font-semibold leading-tight tracking-[-0.02em] text-primary-400 underline decoration-2 underline-offset-[0.14em] transition-colors hover:text-primary-300 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-400"
            >
                {CONTACT_EMAIL}
            </a>
            <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-5 text-xl">
                {socials.map(({ href, label, Logo }) => (
                    <li key={href}>
                        <Linky href={href} data-ph-capture-attribute-link_kind="social">
                            <Logo aria-hidden="true" className="size-6" />
                            {label}
                        </Linky>
                    </li>
                ))}
            </ul>
        </div>
    );
}
