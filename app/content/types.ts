import type { ContentStatus } from './collection';

export interface GalleryImage {
    src: string;
    alt: string;
    sortOrder: number;
}

export interface WorkExample {
    video: string;
    title: string;
    caption: string;
    aspect?: string;
}

export interface WorkEpisode {
    heading: string;
    title: string;
    note: string;
    audio: string;
    transcript: { who: string; says: string }[];
}

export interface WorkFrontmatter {
    title: string;
    status: ContentStatus;
    description: string;
    cta: string;
    sortOrder: number;
    heroImage: string;
    thumbnailImage: string;
    showcaseVideo?: string;
    showcaseCaption?: string;
    showcaseSound?: boolean;
    episode?: WorkEpisode;
    examples?: WorkExample[];
    pullQuote?: string;
    role?: string;
    about: string;
    learned: string;
    impact: string;
    techStack: string[];
    sourceUrl: string;
    demoUrl: string;
    demoUrlText: string;
    tags: string[];
    galleryImages: GalleryImage[];
    hasContent: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface TilFrontmatter {
    title: string;
    status: ContentStatus;
    type: string;
    tags: string[];
    excerpt: string;
    createdAt: string;
    updatedAt: string;
}

export interface AboutFact {
    id: string;
    emoji: string | null;
    title: string;
    content: string | null;
    linkUrl: string | null;
    linkExternal: string | null;
    sortOrder: number;
}

export interface Quote {
    id: string;
    text: string;
    author: string;
    sortOrder: number;
}

export interface Value {
    id: string;
    title: string;
    description: string;
    sortOrder: number;
}

export type SlideTransition =
    | 'depth'
    | 'fade'
    | 'lift'
    | 'zoom'
    | 'flip'
    | 'none';

export interface SlideFrontmatter {
    title: string;
    order: number;
    transition?: SlideTransition;
}

export interface DeckMeta {
    title: string;
    description?: string;
    order?: number;
    status?: ContentStatus;
    updatedAt?: string;
    tags?: string[];
}

export interface Testimonial {
    id: string;
    workSlug: string;
    quote: string;
    author: string;
    role: string;
    sortOrder: number;
}
