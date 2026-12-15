import { Images } from 'lucide-react';
import { cx } from '~/cva.config';

interface HeroImageProps {
    src: string;
    alt: string;
    aspectRatio?: string;
    clickable?: boolean;
    onClick?: () => void;
    imageCount?: number;
    responsive?: boolean;
}

export function HeroImage({
    alt,
    aspectRatio = 'aspect-[16/9]',
    src,
    clickable = false,
    onClick,
    imageCount,
    responsive = false
}: HeroImageProps) {
    const showGalleryBadge = clickable && imageCount && imageCount > 1;
    const getResponsiveSrc = () => {
        if (!responsive) return { src };
        if (src.startsWith('http://') || src.startsWith('https://')) {
            return { src };
        }

        const baseName = src.replace(/\.[^.]+$/, '');
        const srcSetParts = [
            `/optimized${baseName}-640w.webp 640w`,
            `/optimized${baseName}-1024w.webp 1024w`
        ];

        return {
            src: `/optimized${baseName}-1024w.webp`,
            srcSet: srcSetParts.join(', ')
        };
    };

    const imageSources = getResponsiveSrc();

    return (
        <figure
            className={cx(
                'group relative overflow-hidden rounded-md',
                aspectRatio,
                clickable &&
                    'cursor-pointer hover:opacity-90 transition-opacity'
            )}
            onClick={clickable ? onClick : undefined}
            role={clickable ? 'button' : undefined}
            tabIndex={clickable ? 0 : undefined}
            onKeyDown={
                clickable
                    ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onClick?.();
                          }
                      }
                    : undefined
            }
        >
            <img
                className="w-full"
                src={imageSources.src}
                srcSet={imageSources.srcSet}
                sizes="100vw"
                alt={alt}
                loading="eager"
            />

            {showGalleryBadge && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-md bg-black/85 text-white text-xs font-medium">
                    <Images className="w-4 h-4" />
                    <span>{imageCount} images</span>
                </div>
            )}

            {clickable && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 pointer-events-none">
                    <div className="px-4 py-2.5 rounded-md bg-black/85 text-white text-xs font-medium">
                        View gallery
                    </div>
                </div>
            )}
        </figure>
    );
}
