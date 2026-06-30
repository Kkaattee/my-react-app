import { useMemo } from "react";
import { SORT_TYPES } from "../constants/index";

export const useSort = (products, sortType) => {
  return useMemo(() => {
    if (!products || products.length === 0) return [];

    const sorted = [...products];

    switch (sortType) {
      case SORT_TYPES.NAME_ASC:
        return sorted.sort((a, b) => a.name.localeCompare(b.name));

      case SORT_TYPES.PRICE_ASC:
        return sorted.sort((a, b) => a.price - b.price);

      case SORT_TYPES.RELEVANCE:
      default:
        return products;
    }
  }, [products, sortType]);
};
