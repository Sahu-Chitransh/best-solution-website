import { useState } from 'react';

/**
 * OptimizedImage — prevents CLS, shows skeleton while loading, and supports optional WebP source.
 *
 * Props:
 *   src        — image path (e.g. "/images/hero/slide-1.jpg" or "/images/hero/slide-1.webp")
 *   webpSrc    — optional explicit WebP path (e.g. "/images/hero/slide-1.webp") to avoid 404 sources
 *   alt        — alt text (required for accessibility)
 *   width      — intrinsic width (number or string)
 *   height     — intrinsic height (number or string)
 *   className  — classes for the <img> element
 *   loading    — "lazy" (default) or "eager"
 *   priority   — if true, sets fetchPriority="high" and loading="eager"
 *   sizes      — responsive sizes attribute
 *   ...rest    — any other props forwarded to <img>
 */
export default function OptimizedImage({
  src,
  webpSrc,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  priority = false,
  sizes,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);

  if (!src) return null;

  const cleanPath = src.split(/[?#]/)[0];
  const isAlreadyWebp = /\.webp$/i.test(cleanPath);
  const resolvedWebpSrc = !isAlreadyWebp && webpSrc && webpSrc !== src ? webpSrc : null;

  const imgLoading = priority ? 'eager' : loading;
  const fetchPriority = priority ? 'high' : undefined;

  return (
    <picture>
      {resolvedWebpSrc && <source srcSet={resolvedWebpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={imgLoading}
        decoding="async"
        fetchPriority={fetchPriority}
        sizes={sizes}
        className={`${className} ${loaded ? '' : 'bg-slate-100 animate-pulse'}`}
        onLoad={() => setLoaded(true)}
        {...rest}
      />
    </picture>
  );
}
