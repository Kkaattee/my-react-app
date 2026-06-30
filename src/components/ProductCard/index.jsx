import { useState } from "react";
import { PRODUCT_IMAGE_HEIGHT, PRICE_DECIMALS } from "../../constants";
import "../../styles/components/_product-card.scss";

export default function ProductCard({
  product,
  cartItems,
  addToCart,
  updateQuantity,
  favorites,
  toggleFavorite,
}) {
  const [localQuantity, setLocalQuantity] = useState(1);

  const cartItem = cartItems.find((item) => item.id === product.id);
  const inCartQuantity = cartItem ? cartItem.quantity : 0;
  const isInCart = inCartQuantity > 0;
  const isFavorite = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product.id, localQuantity);
  };

  return (
    <div className="product-card">
      <div
        className="photo"
        style={{
          backgroundImage: `url(${product.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: PRODUCT_IMAGE_HEIGHT,
        }}
      >
        <div className="top-bar">
          <div className="labels">
            {product.isSale && <div className="label sale">Sale</div>}
            {product.isNew && <div className="label new">New</div>}
          </div>

          <div className="favorites" onClick={() => toggleFavorite(product.id)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#ff4444" : "none"}
              stroke={isFavorite ? "#ff4444" : "#999999"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="info">
        <div className="name">{product.name}</div>
        <div className="price">
          <div className="current-price">
            ${product.price.toFixed(PRICE_DECIMALS)}
          </div>
          {product.oldPrice && (
            <div className="old-price">
              ${product.oldPrice.toFixed(PRICE_DECIMALS)}
            </div>
          )}
        </div>

        <div className="action-block">
          {isInCart ? (
            <div className="quantity-controls">
              <button
                onClick={() => updateQuantity(product.id, inCartQuantity - 1)}
                className="count-btn"
              >
                –
              </button>
              <span className="quantity">{inCartQuantity}</span>
              <button
                onClick={() => updateQuantity(product.id, inCartQuantity + 1)}
                className="count-btn"
              >
                +
              </button>
            </div>
          ) : (
            <button onClick={handleAdd} className="buy-btn">
              Купить
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
