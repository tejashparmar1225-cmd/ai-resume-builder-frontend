// src/hooks/useInfiniteScroll.js

import {
  useEffect,
  useRef,
  useCallback,
} from "react";

/**
 * Infinite Scroll Hook
 *
 * @param {Function} fetchNextPage
 * @param {boolean} hasMore
 * @param {boolean} isLoading
 *
 * @returns {Object}
 */
export default function useInfiniteScroll({
  fetchNextPage,
  hasMore = true,
  isLoading = false,
  root = null,
  rootMargin = "200px",
  threshold = 0,
}) {
  const observerRef = useRef(null);

  const lastElementRef =
    useCallback(
      (node) => {
        if (isLoading) return;

        if (
          observerRef.current
        ) {
          observerRef.current.disconnect();
        }

        observerRef.current =
          new IntersectionObserver(
            (entries) => {
              const firstEntry =
                entries[0];

              if (
                firstEntry.isIntersecting &&
                hasMore
              ) {
                fetchNextPage?.();
              }
            },
            {
              root,
              rootMargin,
              threshold,
            }
          );

        if (node) {
          observerRef.current.observe(
            node
          );
        }
      },
      [
        fetchNextPage,
        hasMore,
        isLoading,
        root,
        rootMargin,
        threshold,
      ]
    );

  useEffect(() => {
    return () => {
      if (
        observerRef.current
      ) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return {
    lastElementRef,
  };
}