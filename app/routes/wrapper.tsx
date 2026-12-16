import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Logo } from '~/components/logos/SethDavisLogo';
import { cx } from '~/cva.config';

const NAV_ITEMS = [
    { to: '/work', label: 'Work', related: ['/lab'] },
    { to: '/resume', label: 'Resume', related: [] },
    { to: '/writing', label: 'Slides & Writing', related: ['/til', '/slides'] },
    { to: '/about', label: 'About', related: [] },
    { to: '/contact', label: 'Contact', related: [] }
];

const SOCIAL_LINKS = [
    { href: 'https://github.com/sethdavis512', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/sethdavis512/', label: 'LinkedIn' },
    { href: 'https://www.x.com/sethdavis512/', label: 'X' },
    { href: 'https://www.codepen.io/sethdavis512/', label: 'CodePen' }
];

const focusClass =
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400';
const footerLinkClass = cx('py-1 underline-offset-4 hover:underline', focusClass);

type SiteLinkProps = { to: string; label: string; related: string[]; className: string };

function SiteLink({ to, label, related, className }: SiteLinkProps) {
    const { pathname } = useLocation();
    const isRelated = related.some((path) => pathname === path || pathname.startsWith(`${path}/`));

    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                cx(
                    'underline-offset-[0.35em] transition-colors hover:text-primary-300',
                    (isActive || isRelated) && 'text-primary-400',
                    focusClass,
                    className
                )
            }
        >
            {label}
        </NavLink>
    );
}

export default function WrapperRoute() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location.key]);

    useEffect(() => {
        if (!isOpen) return;
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') setIsOpen(false);
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return (
        <>
            <header className="sticky top-0 z-40 bg-zinc-950">
                <div className="shell flex h-20 items-center justify-between">
                    <Link to="/" aria-label="Return to home page" className={focusClass}>
                        <Logo className="h-12 fill-white" />
                    </Link>
                    <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                        {NAV_ITEMS.map((item) => (
                            <SiteLink key={item.to} {...item} className="py-2 font-medium" />
                        ))}
                    </nav>
                    <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls="site-menu"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setIsOpen((value) => !value)}
                        className="-mr-2.5 inline-flex size-11 items-center justify-center md:hidden"
                    >
                        {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                    </button>
                </div>
                <nav
                    id="site-menu"
                    aria-label="Menu"
                    className={cx(
                        'shell absolute inset-x-0 top-20 h-[calc(100svh-5rem)] flex-col bg-zinc-950 pt-4 md:hidden',
                        isOpen ? 'flex' : 'hidden'
                    )}
                >
                    {NAV_ITEMS.map((item) => (
                        <SiteLink
                            key={item.to}
                            {...item}
                            className="py-2 font-display text-[2.5rem] font-semibold leading-tight tracking-[-0.02em]"
                        />
                    ))}
                </nav>
            </header>
            <main className="overflow-x-clip">
                <div className="shell">
                    <Outlet />
                </div>
            </main>
            <footer className="bg-zinc-900">
                <div className="shell flex flex-col gap-10 pb-10 pt-14 md:flex-row md:items-end md:justify-between">
                    <div>
                        <Logo className="h-12 fill-white" />
                        <p className="mt-5 flex items-center gap-2 text-zinc-300">
                            Made in Austin, Texas
                            <img
                                className="size-4"
                                src="https://res.cloudinary.com/setholito/image/upload/v1/portfolio/flag-of-texas-small.svg"
                                alt=""
                            />
                        </p>
                        <p className="mt-1 hidden text-zinc-400 md:block">
                            Press Cmd K to jump to any page.
                        </p>
                    </div>
                    <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
                        {SOCIAL_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-ph-capture-attribute-link_kind="social"
                                className={footerLinkClass}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a href="https://techwithseth.com" className={footerLinkClass}>
                            Tech with Seth, my studio
                        </a>
                        <a
                            href="https://techwithseth.com/digital-goods"
                            className={footerLinkClass}
                        >
                            Digital Goods
                        </a>
                    </nav>
                </div>
            </footer>
        </>
    );
}
