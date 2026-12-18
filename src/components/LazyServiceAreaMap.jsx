import { lazy, Suspense, useEffect, useState } from 'react';

// Leaflet is a heavy, below-the-fold dependency and needs `window`, so it only loads in the browser.
const ServiceAreaMap = lazy(() => import('./ServiceAreaMap'));

function MapSkeleton({ height, className }) {
  return (
    <div
      className={`animate-pulse rounded-[1.7rem] border border-slate-200 bg-slate-100 ${className}`}
      style={{ height }}
    />
  );
}

export default function LazyServiceAreaMap(props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const skeleton = <MapSkeleton height={props.height ?? 420} className={props.className ?? ''} />;
  if (!mounted) return skeleton;

  return (
    <Suspense fallback={skeleton}>
      <ServiceAreaMap {...props} />
    </Suspense>
  );
}
