'use client';

interface Props {
  src: string;
  alt: string;
  className: string;
  fallback?: string;
}

export default function ClientImage({
  src,
  alt,
  className,
  fallback = '/images/blog-inner.avif',
}: Props) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        (e.target as HTMLImageElement).src = fallback;
      }}
    />
  );
}
