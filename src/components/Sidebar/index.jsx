import Search from "./Search";
import Categories from "./Categories";
import Price from "./Price";
import Colors from "./Colors";
import ApplyFilter from "./ApplyFilter";
import ReviewedByYou from "./ReviewedByYou";

export default function Sidebar({
  availableFilters,
  searchQuery,
  onSearchChange,
  pendingCategories,
  onPendingCategoriesChange,
  pendingColors,
  onPendingColorsChange,
  pendingPrice,
  onPendingPriceChange,
  onApplyFilters,
}) {
  return (
    <div className="sidebar">
      <Search value={searchQuery} onChange={onSearchChange} />

      <Categories
        categories={availableFilters?.categories || []}
        selected={pendingCategories}
        onChange={onPendingCategoriesChange}
      />

      <Price
        minPrice={availableFilters?.minPrice}
        maxPrice={availableFilters?.maxPrice}
        value={pendingPrice}
        onChange={onPendingPriceChange}
      />

      <Colors
        colors={availableFilters?.colors || []}
        selected={pendingColors}
        onChange={onPendingColorsChange}
      />

      <ApplyFilter onClick={onApplyFilters} />

      <ReviewedByYou />

      <div className="season-sale">
        <img
          src="/images/seasion-sale.svg"
          alt="Season Sale"
        />
      </div>
    </div>
  );
}