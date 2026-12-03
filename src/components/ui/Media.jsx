// Project media: a real responsive image when one is configured, otherwise a
// pink, clearly labelled placeholder so missing photos never look broken.
import { asset, srcSet } from '../../config/assets.js';
import { SakuraOutline } from '../sakura/Sakura.jsx';
import './media.css';

export function ResponsiveImage({ image, sizes = '100vw', priority = false, className = '' }) {
  const widths = image.widths || [640, 1000, 1500];
  const fallbackW = widths.includes(1000) ? 1000 : widths[widths.length - 1];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(image.key, widths, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image.key, widths, 'webp')} sizes={sizes} />
      <img
        src={asset(`${image.key}-${fallbackW}.webp`)}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}

export function MediaPlaceholder({ theme = 'sakura', label, className = '' }) {
  return (
    <div className={`ph ph--${theme} ${className}`} role="img" aria-label={`${label}, coming soon`}>
      <div className="ph__blooms" aria-hidden="true">
        <SakuraOutline size={92} className="ph__b1" />
        <SakuraOutline size={48} className="ph__b2" />
        <SakuraOutline size={34} className="ph__b3" />
      </div>
      <p className="ph__label">
        <span>{label.toLowerCase()}</span>
        <span>coming soon</span>
      </p>
    </div>
  );
}

export function ProjectMedia({ project, sizes, priority, className = '' }) {
  const hero = project.media?.hero;
  if (hero) return <ResponsiveImage image={hero} sizes={sizes} priority={priority} className={`media-img ${className}`} />;
  const label = project.media?.wanted?.[0] || 'Project photo';
  return <MediaPlaceholder theme={project.theme} label={label} className={className} />;
}
