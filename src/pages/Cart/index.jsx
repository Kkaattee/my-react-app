import { useState } from "react";
import ContentBlock from "../../components/ContentBlock";
import CartItem from "./CartItem";
import {
  DELIVERY_COST,
  FREE_DELIVERY_THRESHOLD,
  DISCOUNT_RATE,
  PROMO_CODE,
  PRICE_DECIMALS,
} from "../../constants";

function Cart({
  cartItems,
  products,
  removeFromCart,
  updateQuantity,
  onShopClick,
  onCartClick,
}) {
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Соединяем данные корзины с полной информацией о товарах
  const cartProducts = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_COST;
  const discount = appliedPromo ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount + delivery;

  const handleApplyPromo = () => {
    if (promoCodeInput.toLowerCase() === PROMO_CODE) {
      setAppliedPromo(PROMO_CODE);
      alert(`Промокод применён! Скидка ${DISCOUNT_RATE * 100}%`);
    } else {
      alert("Неверный промокод");
    }
  };

  const handleCheckout = () => {
    console.log("=== ЗАКАЗ ОФОРМЛЕН ===");
    console.log("Товары:", cartProducts);
    console.log("Сумма товаров:", subtotal.toFixed(PRICE_DECIMALS));
    console.log("Скидка:", discount.toFixed(PRICE_DECIMALS));
    console.log("Доставка:", delivery);
    console.log("Итого:", total.toFixed(PRICE_DECIMALS));
    alert("Заказ оформлен! Подробности в консоли.");
  };

  return (
    <>
      <ContentBlock
        pageTitle="Cart"
        onShopClick={onShopClick}
        onCartClick={onCartClick}
      />

      <div className="container">
        <div className="cart">
          <div className="order-wrapper">
            <div className="product-list">
              {cartProducts.length === 0 ? (
                <p className="empty-cart">
                  Ваша корзина пуста.<br />
                  Добавьте товары из каталога!
                </p>
              ) : (
                cartProducts.map((item) => (
                  <CartItem
                    key={item.id}
                    product={item}
                    quantity={item.quantity}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))
              )}
            </div>

            {cartProducts.length > 0 && (
              <div className="order">
                <div className="title">Your Order</div>
                <div className="order-price-wrapper">
                  <div className="price-row">
                    <div className="name">Order price</div>
                    <div className="price">${subtotal.toFixed(PRICE_DECIMALS)}</div>
                  </div>
                  <div className="price-row">
                    <div className="name">Discount for promo code</div>
                    <div>
                      {appliedPromo
                        ? `-$${discount.toFixed(PRICE_DECIMALS)} (${DISCOUNT_RATE * 100}%)`
                        : "No"}
                    </div>
                  </div>
                  <div className="price-row delimiter">
                    <div className="name">
                      Delivery <span className="additional">(Standard)</span>
                    </div>
                    <div className="price">${delivery}</div>
                  </div>
                  <div className="price-row total">
                    <div className="name">Total</div>
                    <div className="price">${total.toFixed(PRICE_DECIMALS)}</div>
                  </div>
                </div>

                <div className="button-wrapper">
                  <button className="button" onClick={handleCheckout}>
                    Checkout
                  </button>
                  <div className="vertical-line"></div>
                </div>
              </div>
            )}
          </div>

          <div className="promo-code-wrapper">
            <div className="info">
              <div className="title">You Have A Promo Code?</div>
              <div className="description">
                To receive up-to-date promotional codes, subscribe to us on social networks.
              </div>
            </div>
            <div className="promo-code">
              <input
                type="text"
                className="input"
                placeholder="Enter promo code"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
              />
              <div className="button-wrapper">
                <button className="button" onClick={handleApplyPromo}>
                  Apply
                </button>
                <div className="vertical-line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;