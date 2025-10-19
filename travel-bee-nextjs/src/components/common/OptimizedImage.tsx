'use client';
import React, { useState } from 'react';
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  fill?: boolean;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  quality?: number;
  unoptimized?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  placeholder = 'empty',
  blurDataURL,
  sizes,
  fill = false,
  objectFit = 'cover',
  quality = 85,
  unoptimized = false,
  onLoad,
  onError,
  ...props
}: OptimizedImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Generate a low-quality placeholder if none provided
  const generateBlurDataURL = (w: number = 8, h: number = 8) => {
    return `data:image/svg+xml;base64,${Buffer.from(
      `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
      </svg>`
    ).toString('base64')}`;
  };

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  // Fallback image for errors
  const fallbackSrc = '/assets/images/placeholder.jpg';

  if (hasError) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}
           style={{ width: width || '100%', height: height || 'auto' }}>
        <span className="text-gray-500 text-sm">Image not available</span>
      </div>
    );
  }

  return (
    <div className={`relative ${isLoading ? 'animate-pulse bg-gray-200' : ''}`}>
      <Image
        src={src || fallbackSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        className={className}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={blurDataURL || (placeholder === 'blur' ? generateBlurDataURL(width, height) : undefined)}
        sizes={sizes}
        quality={quality}
        unoptimized={unoptimized}
        style={{
          objectFit: fill ? objectFit : undefined,
        }}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    </div>
  );
};

// Specialized image components for common use cases
export function HeroImage({
  src,
  alt,
  className = '',
  ...props
}: Omit<OptimizedImageProps, 'priority' | 'sizes'>) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={className}
      priority={true}
      sizes="100vw"
      quality={90}
      {...props}
    />
  );
}

export function TourCardImage({
  src,
  alt,
  className = '',
  ...props
}: Omit<OptimizedImageProps, 'sizes' | 'width' | 'height'>) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={className}
      width={400}
      height={300}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      quality={80}
      {...props}
    />
  );
}

export function BlogImageCard({
  src,
  alt,
  className = '',
  ...props
}: Omit<OptimizedImageProps, 'sizes' | 'width' | 'height'>) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={className}
      width={600}
      height={400}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      quality={80}
      {...props}
    />
  );
}

export function CarImage({
  src,
  alt,
  className = '',
  ...props
}: Omit<OptimizedImageProps, 'sizes' | 'width' | 'height'>) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={className}
      width={350}
      height={250}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      quality={80}
      {...props}
    />
  );
}

export function AvatarImage({
  src,
  alt,
  className = '',
  size = 64,
  ...props
}: Omit<OptimizedImageProps, 'width' | 'height' | 'sizes'> & { size?: number }) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      className={`rounded-full ${className}`}
      width={size}
      height={size}
      sizes={`${size}px`}
      quality={85}
      {...props}
    />
  );
}

// SEO-optimized image component with structured data
export function SEOImage({
  src,
  alt,
  caption,
  photographer,
  location,
  dateCreated,
  className = '',
  ...props
}: OptimizedImageProps & {
  caption?: string;
  photographer?: string;
  location?: string;
  dateCreated?: string;
}) {
  const imageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: src,
    description: alt,
    ...(caption && { caption }),
    ...(photographer && {
      creator: {
        '@type': 'Person',
        name: photographer,
      },
    }),
    ...(location && {
      contentLocation: {
        '@type': 'Place',
        name: location,
      },
    }),
    ...(dateCreated && { dateCreated }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageSchema) }}
      />
      <figure className={className}>
        <OptimizedImage src={src} alt={alt} {...props} />
        {caption && (
          <figcaption className="text-sm text-gray-600 mt-2">{caption}</figcaption>
        )}
      </figure>
    </>
  );
}

export default OptimizedImage;
