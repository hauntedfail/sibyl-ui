"use client";

import * as React from "react";

export interface ProgressiveSliceResult<T> {
  visibleItems: T[];
  hasMore: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Incrementally expands a rendered list via IntersectionObserver so large
 * datasets keep initial DOM node count small without Load More buttons.
 */
export function useProgressiveSlice<T>(
  items: readonly T[],
  opts?: {
    batchSize?: number;
    resetKey?: string | number;
    rootMargin?: string;
  },
): ProgressiveSliceResult<T> {
  const batchSize = Math.max(1, opts?.batchSize ?? 24);
  const resetKey = opts?.resetKey;
  const rootMargin = opts?.rootMargin ?? "320px 0px";
  const totalCount = items.length;

  const [visibleCount, setVisibleCount] = React.useState(batchSize);
  const sentinelRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setVisibleCount(batchSize);
  }, [batchSize, totalCount, resetKey]);

  React.useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visibleCount >= totalCount) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisibleCount(totalCount);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((n) => Math.min(totalCount, n + batchSize));
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [batchSize, rootMargin, totalCount, visibleCount]);

  const visibleItems = React.useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount],
  );

  return {
    visibleItems,
    hasMore: visibleItems.length < totalCount,
    sentinelRef,
  };
}

export const InfiniteScrollSentinel = React.memo(function InfiniteScrollSentinel({
  hasMore,
  sentinelRef,
}: {
  hasMore: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}) {
  if (!hasMore) return null;
  return <div ref={sentinelRef} aria-hidden="true" className="h-6 w-full" />;
});
