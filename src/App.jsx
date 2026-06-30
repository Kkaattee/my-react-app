import { useState, useEffect } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Shop from "./pages/Shop";
import Cart from "./pages/Cart";

import productsData from "./products.json";
import { PAGES } from "./constants/index.js";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentPage, setCurrentPage] = useState(PAGES.SHOP);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const addToCart = (productId, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { id: productId, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  const handleShopClick = () => setCurrentPage(PAGES.SHOP);
  const handleCartClick = () => setCurrentPage(PAGES.CART);

  return (
    <>
      <Header
        activePage={currentPage === PAGES.SHOP ? "Shop" : "Cart"}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        likedCount={favorites.length}
        onCartClick={handleCartClick}
      />

      {currentPage === PAGES.SHOP ? (
        <Shop
          products={productsData.products}
          cartItems={cartItems}
          addToCart={addToCart}
          updateQuantity={updateQuantity}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          onShopClick={handleShopClick}
          onCartClick={handleCartClick}
        />
      ) : (
        <Cart
          cartItems={cartItems}
          products={productsData.products}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          onShopClick={handleShopClick}
          onCartClick={handleCartClick}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
