// src/hooks/useDebounce.js

import { useState, useEffect } from "react";

/**
 * Delays value updates until
 * the user stops changing it.
 *
 * @param {*} value
 * @param {number} delay
 * @returns debouncedValue
 */
export default function useDebounce(
  value,
  delay = 500
) {
  const [
    debouncedValue,
    setDebouncedValue,
  ] = useState(value);

  useEffect(() => {
    const timer =
      setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}