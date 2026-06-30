export default function CartItem({
  product,
  quantity,
  onUpdateQuantity,
  onRemove,
}) {
  return (
    <div className="product">
      <div
        className="photo"
        style={{
          backgroundImage: `url(${product.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="product-info">
        <div className="title">{product.name}</div>

        <div className="price-wrapper">
          <div className="price-and-quantity">
            <div className="price">
              <div className="current-price">${product.price.toFixed(2)}</div>
              {product.oldPrice && (
                <div className="old-price">${product.oldPrice.toFixed(2)}</div>
              )}
            </div>

            <div className="quantity">
              <button
                onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                className="count-button"
              >
                –
              </button>
              <div className="count">{quantity}</div>
              <button
                onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                className="count-button"
              >
                +
              </button>
            </div>
          </div>

          <div className="total-price">
            ${(product.price * quantity).toFixed(2)}
          </div>
        </div>
      </div>

      <div
        className="close"
        onClick={() => onRemove(product.id)}
        style={{ cursor: "pointer" }}
      >
        X
      </div>
    </div>
  );
}
