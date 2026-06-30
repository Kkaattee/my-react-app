import { useState, useMemo, useEffect } from "react";
import ContentBlock from "../../components/ContentBlock";
import Sidebar from "../../components/Sidebar";
import ProductCard from "../../components/ProductCard";
import Sort from "../../components/Sort";
import Pagination from "../../components/Pagination";

import { useSort } from "../../hooks/useSort";
import { usePagination } from "../../hooks/usePagination";

import { SORT_TYPES, ITEMS_PER_PAGE } from "../../constants";

function Shop({
  products,
  cartItems,
  addToCart,
  updateQuantity,
  favorites,
  toggleFavorite,
  onShopClick,
  onCartClick,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortType, setSortType] = useState(SORT_TYPES.RELEVANCE);
  const [currentPage, setCurrentPage] = useState(1);

  const [pendingCategories, setPendingCategories] = useState([]);
  const [appliedCategories, setAppliedCategories] = useState([]);

  const [pendingColors, setPendingColors] = useState([]);
  const [appliedColors, setAppliedColors] = useState([]);

  const [pendingPrice, setPendingPrice] = useState({ min: "", max: "" });
  const [appliedPrice, setAppliedPrice] = useState({ min: "", max: "" });

  // Фильтрация товаров
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p) => p.name.toLowerCase().includes(query));
    }

    if (appliedCategories.length > 0) {
      result = result.filter((p) =>
        p.categories?.some((cat) => appliedCategories.includes(cat)),
      );
    }

    if (appliedColors.length > 0) {
      result = result.filter((p) => appliedColors.includes(p.color));
    }

    const minP = appliedPrice.min ? Number(appliedPrice.min) : 0;
    const maxP = appliedPrice.max ? Number(appliedPrice.max) : Infinity;

    if (minP > 0 || maxP < Infinity) {
      result = result.filter((p) => {
        const price = Number(p.price);
        return price >= minP && price <= maxP;
      });
    }

    return result;
  }, [products, searchQuery, appliedCategories, appliedColors, appliedPrice]);

  const sortedProducts = useSort(filteredProducts, sortType);
  const paginatedProducts = usePagination(sortedProducts, currentPage);

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, appliedCategories, appliedColors, appliedPrice, sortType]);

  const handleApplyFilters = () => {
    setAppliedCategories([...pendingCategories]);
    setAppliedColors([...pendingColors]);
    setAppliedPrice({ ...pendingPrice });
  };

  const handleSortChange = (newSortType) => setSortType(newSortType);
  const handlePageChange = (page) => setCurrentPage(Math.max(1, Number(page)));

  return (
    <>
      <ContentBlock
        pageTitle="Shop"
        onShopClick={onShopClick}
        onCartClick={onCartClick}
      />

      <section className="shop-section">
        <div className="container">
          <div className="shop-header">
            <h1 className="shop-title">Shop</h1>
            <div className="breadcrumbs">
              <span>Home</span> <span className="separator">/</span>{" "}
              <span className="current">Shop</span>
            </div>
          </div>

          <div className="shop-wrapper">
            <Sidebar
              availableFilters={{
                categories: [
                  ...new Set(products.flatMap((p) => p.categories || [])),
                ].sort(),
                colors: [...new Set(products.map((p) => p.color))]
                  .filter(Boolean)
                  .sort(),
                minPrice: Math.min(...products.map((p) => Number(p.price))),
                maxPrice: Math.max(...products.map((p) => Number(p.price))),
              }}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              pendingCategories={pendingCategories}
              onPendingCategoriesChange={setPendingCategories}
              pendingColors={pendingColors}
              onPendingColorsChange={setPendingColors}
              pendingPrice={pendingPrice}
              onPendingPriceChange={setPendingPrice}
              onApplyFilters={handleApplyFilters}
            />

            <div className="shop-content">
              <div className="shop-top-bar">
                <Sort sortType={sortType} onSortChange={handleSortChange} />
                <div className="results-count">
                  Показано {paginatedProducts.length} из {sortedProducts.length}{" "}
                  товаров
                </div>
              </div>

              <div className="products-grid">
                {paginatedProducts.length > 0 ? (
                  paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      cartItems={cartItems}
                      addToCart={addToCart}
                      updateQuantity={updateQuantity}
                      favorites={favorites}
                      toggleFavorite={toggleFavorite}
                    />
                  ))
                ) : (
                  <p className="no-results">
                    Товары не найдены по выбранным фильтрам
                  </p>
                )}
              </div>

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Shop;
