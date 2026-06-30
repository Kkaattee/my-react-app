import { useMemo } from "react";
import { ITEMS_PER_PAGE } from "../constants/index";

export const usePagination = (items, currentPage) => {
  return useMemo(() => {
    if (!items || items.length === 0) return [];

    const safeCurrentPage = Math.max(1, Number(currentPage) || 1);

    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    return items.slice(startIndex, endIndex);
  }, [items, currentPage]);
};
