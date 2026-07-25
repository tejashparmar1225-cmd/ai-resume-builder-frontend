// src/hooks/usePagination.js

import { useMemo, useState } from "react";

/**
 * Custom pagination hook
 *
 * @param {Array} data
 * @param {number} itemsPerPage
 */
export default function usePagination(
  data = [],
  itemsPerPage = 10
) {
  const [currentPage, setCurrentPage] =
    useState(1);

  /* ==========================
     CALCULATIONS
  ========================== */

  const totalItems = data.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / itemsPerPage)
  );

  const paginatedData = useMemo(() => {
    const startIndex =
      (currentPage - 1) *
      itemsPerPage;

    const endIndex =
      startIndex + itemsPerPage;

    return data.slice(
      startIndex,
      endIndex
    );
  }, [
    data,
    currentPage,
    itemsPerPage,
  ]);

  /* ==========================
     NAVIGATION
  ========================== */

  const goToPage = (page) => {
    const safePage = Math.min(
      Math.max(page, 1),
      totalPages
    );

    setCurrentPage(safePage);
  };

  const nextPage = () => {
    setCurrentPage((prev) =>
      Math.min(
        prev + 1,
        totalPages
      )
    );
  };

  const previousPage = () => {
    setCurrentPage((prev) =>
      Math.max(prev - 1, 1)
    );
  };

  const firstPage = () => {
    setCurrentPage(1);
  };

  const lastPage = () => {
    setCurrentPage(totalPages);
  };

  /* ==========================
     HELPERS
  ========================== */

  const hasNextPage =
    currentPage < totalPages;

  const hasPreviousPage =
    currentPage > 1;

  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) *
          itemsPerPage +
        1;

  const endItem = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  return {
    // Data
    paginatedData,

    // Stats
    totalItems,
    totalPages,
    currentPage,
    itemsPerPage,

    startItem,
    endItem,

    // Booleans
    hasNextPage,
    hasPreviousPage,

    // Actions
    goToPage,
    nextPage,
    previousPage,
    firstPage,
    lastPage,

    setCurrentPage,
  };
}