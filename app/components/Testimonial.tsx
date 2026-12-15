import type { Testimonial as TestimonialData } from '~/content/types';

interface TestimonialProps {
    testimonial: TestimonialData;
    className?: string;
}

export function Testimonial({ testimonial, className }: TestimonialProps) {
    return (
        <figure className={className}>
            <blockquote className="max-w-5xl text-pretty font-display text-[clamp(1.375rem,2.5vw,2.375rem)] font-medium leading-[1.22] tracking-[-0.01em] text-zinc-50">
                &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-lg text-zinc-300">
                {testimonial.author}, {testimonial.role}
            </figcaption>
        </figure>
    );
}
