// components/OptimizedImage.tsx

"use client"; // if needed, though this typically doesn't require state

import React from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  priority = false
}) => {
  // Convert image URL to WebP if it's a regular image URL
  const getWebPUrl = (url: string) => {
    if (url.includes('freepik.com')) {
      // For Freepik images, append WebP format if possible
      return `${url}&format=webp`;
    }
    return url;
  };

  const fallbackUrl = src;
  const webpUrl = getWebPUrl(src);

  return (
    <picture>
      <source srcSet={webpUrl} type="image/webp" />
      <img
        src={fallbackUrl}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
};

export default OptimizedImage;
