import { useEffect, useState } from 'react';
import {
    isRouteErrorResponse,
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration
} from 'react-router';
import posthog from 'posthog-js';
import { cx } from '~/cva.config';

import { Heading } from './components/Heading';
import { CommandPalette } from '~/components/CommandPalette';
import { works } from '~/content';
import { POSTHOG_PROXY_PATH, toBrowserPath } from '../server/posthog-paths';

import type { Route } from './+types/root';

import './app.css';

export function loader() {
    return {
        workNavItems: works.published().map((w) => ({
            title: w.frontmatter.title,
            slug: w.slug
        }))
    };
}

function PosthogInit() {
    useEffect(() => {
        if (window.location.hostname === 'localhost') return;

        posthog.init('phc_NIVP9tJ3sH5xgM3DFKV4ADJFOJb14DCG6KBMzGiHPeC', {
            api_host: POSTHOG_PROXY_PATH,
            ui_host: 'https://us.posthog.com',
            rewriteRequestPath: rewritePostHogPath,
            defaults: '2026-01-30',
            custom_blocked_useragents: ['spider'],
            loaded: () => {
                window.posthog = posthog;
                flagInternalTraffic();
            }
        });
    }, []);

    return null;
}

function rewritePostHogPath(url: URL) {
    if (url.pathname.startsWith(`${POSTHOG_PROXY_PATH}/`)) {
        const posthogPath = url.pathname.slice(POSTHOG_PROXY_PATH.length);
        url.pathname = POSTHOG_PROXY_PATH + toBrowserPath(posthogPath);
    }
    return url;
}

function flagInternalTraffic() {
    const internal = new URLSearchParams(window.location.search).get('internal');
    if (internal === '1') posthog.register({ internal_user: true });
    if (internal === '0') posthog.unregister('internal_user');
}

function useCommandPalette(): [boolean, (open: boolean) => void] {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };
        document.addEventListener('keydown', down);

        return () => document.removeEventListener('keydown', down);
    }, []);

    return [open, setOpen];
}

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className="dark">
            <head>
                <meta charSet="utf-8" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <link
                    rel="preconnect"
                    href="https://res.cloudinary.com"
                />
                <link
                    rel="preconnect"
                    href="https://fonts.googleapis.com"
                />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap"
                />
                <Meta />
                <Links />
            </head>
            <body
                className={cx(
                    `md:min-h-screen md:grid md:grid-cols-[minmax(0,1fr)] md:grid-rows-[auto_1fr_auto]`
                )}
            >
                {children}
                <ScrollRestoration />
                <Scripts />
                <PosthogInit />
            </body>
        </html>
    );
}

export default function App({ loaderData }: Route.ComponentProps) {
    const [open, setOpen] = useCommandPalette();

    return (
        <>
            <Outlet />
            <CommandPalette
                open={open}
                onOpenChange={setOpen}
                workItems={loaderData.workNavItems}
            />
        </>
    );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    let message = 'Oops!';
    let details = 'An unexpected error occurred.';
    let stack: string | undefined;

    if (isRouteErrorResponse(error)) {
        message = error.status === 404 ? '404' : 'Error';
        details =
            error.status === 404
                ? 'The requested page could not be found.'
                : error.statusText || details;
    } else if (import.meta.env.DEV && error && error instanceof Error) {
        details = error.message;
        stack = error.stack;
    }

    return (
        <>
            <title>{`${message} | Seth Davis' Portfolio`}</title>
            <main className="shell py-24">
                <Heading as="h1" size="1">{message}</Heading>
                <p className="text-xl">{details}</p>
                <a href="/" className="mt-6 inline-block text-xl underline decoration-primary-400 underline-offset-4">
                    Go to the homepage
                </a>
                {stack && (
                    <pre className="w-full p-4 overflow-x-auto">
                        <code>{stack}</code>
                    </pre>
                )}
            </main>
        </>
    );
}
