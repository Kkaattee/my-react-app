import "../../styles/components/_header.scss";

function Header({
  activePage = "Shop",
  cartCount = 0,
  likedCount = 0,
  onCartClick,
}) {
  return (
    <header className="header">
      <div className="left-side">
        <div className="logo-container">
          <div className="burger-menu">
            <input
              type="checkbox"
              id="burger-checkbox"
              className="burger-checkbox"
            />
            <label className="burger" htmlFor="burger-checkbox"></label>
          </div>
          <div className="logo">
            <img src="/icons/logo.svg" alt="logo" />
          </div>
        </div>

        <nav className="menu">
          <div className="menu-item">
            <span>Home</span>
          </div>
          <div className="menu-item">
            <span>Pages</span>
          </div>
          <div className={`menu-item ${activePage === "Shop" ? "active" : ""}`}>
            <span>Shop</span>
          </div>
          <div className="menu-item">
            <span>Blog</span>
          </div>
          <div className="menu-item">
            <span>Contact</span>
          </div>
        </nav>
      </div>

      <div className="right-side">
        <div className="header-icon">
          <img src="/icons/search.svg" alt="search" />
        </div>
        <div className="header-icon">
          <img src="/icons/user.svg" alt="user" />
        </div>

        <div className="header-icon">
          <img src="/icons/heart.svg" alt="favorites" />
          {likedCount > 0 && <div className="counter">{likedCount}</div>}
        </div>

        <div className="header-icon cart-icon" onClick={onCartClick}>
          <img src="/icons/cart.svg" alt="cart" />
          {cartCount > 0 && <div className="counter">{cartCount}</div>}
        </div>
      </div>
    </header>
  );
}

export default Header;
