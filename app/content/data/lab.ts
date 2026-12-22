export type LabPiece = {
    slug: string;
    title: string;
    what: string;
    why: string;
    fits: string;
    source?: { label: string; url: string };
    note?: string;
};

export type LabGroup = { title: string; pieces: LabPiece[] };

export const LAB_URL: string =
    import.meta.env?.VITE_LAB_URL ?? 'https://techwithseth.com/prototypes/ui-lab/';

export const LAB_PIECE_COUNT = 70;

export const labGroups: LabGroup[] = [
    {
        title: 'When AI does the work',
        pieces: [
            {
                slug: 'agent-run',
                title: 'Agent Run',
                what: 'A plan you can edit before it starts, then a live trace of each step, the tools it used, and the one that failed.',
                why: "People stop trusting an agent when they can't see what it's doing. Showing the plan first lets them fix a misunderstanding before it costs anything, and stopping to ask on a failure is better than guessing.",
                fits: 'Any feature where AI works for more than a few seconds.',
                note: 'Scripted on a timer. No model runs behind it.'
            },
            {
                slug: 'ghost-cursor',
                title: 'Ghost Cursor',
                what: "An agent fills in a form while you watch, with a lit edge showing who's driving. Take over whenever you like, then hand it back.",
                why: 'It answers the two questions people have about an agent acting for them: what is it touching, and how do I stop it? Handing control back without losing edits is the hard part.',
                fits: 'Browser agents, data entry, and assisted checkout or booking.',
                note: 'Scripted on a timer. No model runs behind it.'
            },
            {
                slug: 'inline-diff',
                title: 'Inline Diff',
                what: 'Suggested edits sit in the sentence they change, and each one is accepted or rejected on its own.',
                why: 'A rewritten block makes people reread everything. Small edits in place keep them in charge, and the keyboard path makes a long review quick.',
                fits: 'Writing tools, contract review, and AI suggestions of any kind.'
            },
            {
                slug: 'stream-fade',
                title: 'Stream Fade',
                what: 'Text arrives in uneven bursts, the way a model writes, and each word eases in.',
                why: 'Streamed text stutters. A short fade on each word makes the same wait feel calm, and it costs almost nothing to add.',
                fits: 'Chat, summaries, and anywhere a model writes to the screen.',
                source: { label: 'Streamdown', url: 'https://streamdown.ai/docs/animation' }
            }
        ]
    },
    {
        title: 'When the screen is dense',
        pieces: [
            {
                slug: 'gantt',
                title: 'Gantt Chart',
                what: 'One project drawn three ways, from plain bars to a schedule with dependencies that reflows when you drag it.',
                why: "Teams often ask for the most complex version first. Seeing all three side by side makes it easy to decide which layer earns its place and which is clutter.",
                fits: 'Planning, operations, and construction or production schedules.'
            },
            {
                slug: 'week-grid',
                title: 'Week Grid',
                what: "Drag to hold a time on a calendar, and a colleague's busy hours show through while you drag.",
                why: 'It puts the missing information on screen at the moment of the decision, so nobody has to check another calendar and come back.',
                fits: 'Scheduling, bookings, and shift planning.',
                source: {
                    label: 'Notion Calendar for iOS',
                    url: 'https://www.notion.com/blog/rebuilding-notion-calendar-for-ios'
                }
            },
            {
                slug: 'crossfilter',
                title: 'Crossfilter',
                what: 'Three linked charts. Select a range in one and the others redraw to match.',
                why: 'People can follow a hunch without writing a query or waiting on a report. One gesture replaces a panel full of filters.',
                fits: 'Analytics, reporting, and any table people keep exporting.',
                source: {
                    label: 'Linked brushing, by Observable',
                    url: 'https://old.observablehq.com/blog/linked-brushing'
                },
                note: 'The data is made up.'
            },
            {
                slug: 'cell-select',
                title: 'Cell Select',
                what: 'Spreadsheet selection, editing, and a fill handle that continues the pattern.',
                why: "People who live in spreadsheets bring those habits with them. When a grid looks like a spreadsheet but doesn't act like one, it feels broken.",
                fits: 'Admin tools, pricing tables, and bulk editing.'
            }
        ]
    },
    {
        title: 'When small details matter',
        pieces: [
            {
                slug: 'hold-to-confirm',
                title: 'Hold to Confirm',
                what: 'Hold the button for two seconds to delete. Let go early and it snaps back.',
                why: 'It prevents accidents without a dialog that people learn to click through. Backing out is always faster than going ahead.',
                fits: "Deletes, payments, and anything you can't undo.",
                source: {
                    label: 'Emil Kowalski',
                    url: 'https://emilkowal.ski/ui/building-a-hold-to-delete-component'
                }
            },
            {
                slug: 'safe-triangle',
                title: 'Safe Triangle',
                what: 'A menu that stays open when your pointer cuts across it on the way to a submenu. The triangle is drawn so you can see it work.',
                why: "Nobody notices this when it works. When it's missing, the menu keeps closing and people blame themselves.",
                fits: 'Navigation and nested menus on desktop.',
                source: { label: 'Linear', url: 'https://linear.app/now/invisible-details' },
                note: 'Needs a mouse or trackpad.'
            },
            {
                slug: 'code-field',
                title: 'Code Field',
                what: 'Six boxes drawn over one real input, so pasting, selecting, and autofill behave normally.',
                why: 'Six separate inputs look the same and break paste, undo, and autofill. Sign-in is the worst place to lose someone.',
                fits: 'Sign-in codes, gift cards, and license keys.',
                source: { label: 'input-otp', url: 'https://github.com/guilhermerodz/input-otp' }
            },
            {
                slug: 'morphing-tray',
                title: 'Morphing Tray',
                what: 'One container that changes shape to hold each step, instead of opening a new screen.',
                why: 'People keep their place. A short flow feels like one action instead of four pages.',
                fits: 'Checkout options, quick setup, and mobile flows.',
                source: { label: 'Benji Taylor', url: 'https://benji.org/family-values' }
            }
        ]
    },
    {
        title: 'When you want to be remembered',
        pieces: [
            {
                slug: 'planet-generator',
                title: 'Planet Generator',
                what: 'A planet drawn pixel by pixel from noise, with terrain, clouds, and city lights. Every seed is a new one.',
                why: 'It gives a brand artwork that nobody else has, at any size, with no stock library and no image to download.',
                fits: 'Launch pages, avatars, and empty states.'
            },
            {
                slug: 'liquid-glass',
                title: 'Liquid Glass',
                what: 'A lens you can drag that bends whatever is under it.',
                why: "It shows what the trend can and can't do on the web today. It only bends in Chrome and similar browsers, which is worth knowing before a design depends on it.",
                fits: 'A single feature moment. Not a whole interface.',
                source: {
                    label: 'Apple, WWDC25',
                    url: 'https://developer.apple.com/videos/play/wwdc2025/219/'
                },
                note: 'Other browsers get frosted glass.'
            },
            {
                slug: 'screen-tones',
                title: 'Screen Tones',
                what: 'One lit sphere printed as halftone dots, a dither pattern, or type.',
                why: 'A print texture gives digital work some character, and it runs on the graphics card, so it stays smooth.',
                fits: 'Campaign pages, music, and editorial.',
                source: {
                    label: 'Maxime Heckel',
                    url: 'https://blog.maximeheckel.com/posts/shades-of-halftone/'
                }
            },
            {
                slug: 'lanyard',
                title: 'Lanyard',
                what: 'A visitor pass on a strap that swings, drags, and can be thrown.',
                why: "People play with it, then show it to someone. That's a lot of attention for one small object.",
                fits: 'Events, sign-up confirmations, and member cards.',
                source: { label: "Vercel's Ship badge", url: 'https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber' }
            }
        ]
    },
    {
        title: 'When motion tells the story',
        pieces: [
            {
                slug: 'chain-reaction',
                title: 'Chain Reaction',
                what: 'Fourteen steps set each other off, from a rolling ball to a bell. Drag the bar and the whole machine runs backwards.',
                why: 'A process is easier to follow when each step visibly causes the next. Being able to stop, slow down, and rewind lets people take it at their own pace.',
                fits: 'Explaining how something works, onboarding, and launch pages.'
            },
            {
                slug: 'throw-drum',
                title: 'Throw Drum',
                what: 'A ring of 36 cards you grab and throw. It always coasts to a stop on a card, and it rearranges into a helix, a globe, or a wall.',
                why: 'It makes browsing feel like handling something real. Landing on a card every time keeps the fun part from getting in the way.',
                fits: 'Portfolios, collections, and event line-ups. Not a list people need to search.'
            },
            {
                slug: 'point-swarm',
                title: 'Point Swarm',
                what: 'Twenty-six thousand points that turn from a sphere into a knot, a word, and three more shapes, and part around your pointer.',
                why: 'One moving image can carry several ideas in a row without a cut. Change shape halfway through and the points carry on from where they are, so it never jumps.',
                fits: 'Launch pages, event screens, and a hero that has to hold attention.',
                note: 'Needs WebGL.'
            },
            {
                slug: 'handle-with-care',
                title: 'Handle with Care',
                what: 'Type that shatters where you press, hangs in slow motion while you hold, and puts itself back together when you let go.',
                why: 'The break starts where you touch it, so it feels like your doing and never plays the same way twice. That makes a headline worth a second press.',
                fits: 'A headline worth playing with. One per site is plenty.'
            }
        ]
    }
];

export const labPieces: LabPiece[] = labGroups.flatMap((group) => group.pieces);

export function labPath(slug: string) {
    return `/lab/${slug}`;
}

export function labEmbedUrl(slug: string) {
    return `${LAB_URL}?theme=dark#/embed/${slug}`;
}
