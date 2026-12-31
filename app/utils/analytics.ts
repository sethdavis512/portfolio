export function track(event: string, properties?: Record<string, unknown>) {
    if (typeof window === 'undefined') return;
    window.posthog?.capture(event, properties);
}
