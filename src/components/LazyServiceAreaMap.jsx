import { lazy, Suspense } from 'react';

// Leaflet is a heavy, below-the-fold dependency — keep it out of the initial bundle.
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
  return (
    <Suspense fallback={<MapSkeleton height={props.height ?? 420} className={props.className ?? ''} />}>
      <ServiceAreaMap {...props} />
    </Suspense>
  );
}
