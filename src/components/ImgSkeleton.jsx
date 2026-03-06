import { useState } from 'react';

/**
 * Drop-in <img> replacement with shimmer skeleton.
 * Requires the parent element to have `position: relative` and `overflow: hidden`.
 * The skeleton fills the parent via `absolute inset-0`.
 */
export default function ImgSkeleton({ src, alt, className = '', loading = 'lazy', ...props }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        {...props}
      />
    </>
  );
}
