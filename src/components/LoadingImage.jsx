import { useLayoutEffect, useRef, useState } from 'react';

/**
 * An image that keeps its final size from the start and shows a shimmering placeholder
 * until it is fully loaded, then fades in: a slow connection never shows a half-drawn print.
 * Once loaded, a new src (the large version of the same print) replaces it without the placeholder.
 */
export default function LoadingImage({ src, orientation, label, className = '', ...rest }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    // already in the browser cache: onLoad may have fired before React listened
    const img = ref.current;
    if (img && img.complete && img.naturalWidth) setLoaded(true);
  }, []);

  return (
    <span className={`pic ${orientation} ${loaded ? 'ready' : ''} ${className}`.trim()} aria-busy={!loaded}>
      <img ref={ref} src={src} onLoad={() => setLoaded(true)} {...rest} />
      {!loaded && label && <span className="sr-only">{label}</span>}
    </span>
  );
}
