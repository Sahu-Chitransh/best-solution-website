/**
 * OptimizedImage — serves local WebP with original fallback and safe external URL passthrough.
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  pictureClassName = 'contents',
  loading = 'lazy',
  priority = false,
  sizes,
  ...rest
}) {
  if (!src) return null;

  const isLocal = src.startsWith('/') && !src.startsWith('//');
  const dotIdx = src.lastIndexOf('.');
  const ext = dotIdx !== -1 ? src.substring(dotIdx) : '';
  const webpSrc =
    isLocal && ext && /\.(png|jpe?g)$/i.test(ext)
      ? src.substring(0, dotIdx) + '.webp'
      : null;

  const imgLoading = priority ? 'eager' : loading;
  const fetchPriority = priority ? 'high' : undefined;

  return (
    <picture className={pictureClassName}>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={imgLoading}
        decoding="async"
        fetchPriority={fetchPriority}
        sizes={sizes}
        className={className}
        {...rest}
      />
    </picture>
  );
}
