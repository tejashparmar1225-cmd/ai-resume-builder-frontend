// src/hooks/useLocalStorage.js

import { useState, useEffect } from "react";

/**
 * Custom hook for localStorage state management
 *
 * @param {string} key
 * @param {*} initialValue
 * @returns [value, setValue, removeValue]
 */
export default function useLocalStorage(
  key,
  initialValue
) {
  const readValue = () => {
    try {
      const item =
        window.localStorage.getItem(key);

      return item
        ? JSON.parse(item)
        : initialValue;
    } catch (error) {
      console.error(
        `Error reading localStorage key "${key}"`,
        error
      );

      return initialValue;
    }
  };

  const [storedValue, setStoredValue] =
    useState(readValue);

  const setValue = (value) => {
    try {
      const valueToStore =
        value instanceof Function
          ? value(storedValue)
          : value;

      setStoredValue(valueToStore);

      window.localStorage.setItem(
        key,
        JSON.stringify(valueToStore)
      );

      window.dispatchEvent(
        new Event("local-storage")
      );
    } catch (error) {
      console.error(
        `Error setting localStorage key "${key}"`,
        error
      );
    }
  };

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);

      setStoredValue(initialValue);

      window.dispatchEvent(
        new Event("local-storage")
      );
    } catch (error) {
      console.error(
        `Error removing localStorage key "${key}"`,
        error
      );
    }
  };

  useEffect(() => {
    setStoredValue(readValue());
  }, [key]);

  useEffect(() => {
    const handleStorageChange = () => {
      setStoredValue(readValue());
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    window.addEventListener(
      "local-storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "local-storage",
        handleStorageChange
      );
    };
  }, [key]);

  return [
    storedValue,
    setValue,
    removeValue,
  ];
}