function ContentBlock({ pageTitle, onShopClick, onCartClick }) {
  return (
    <section className="section-main">
      <div className="wrapper-title">
        <div className="left-block">
          <div className="vector-object">
            <img src="/images/vector-obj.svg" alt="object" />
          </div>

          <div className="logo">
            <div className="mini-menu">
              <div className="big-logo">{pageTitle}</div>

              <div className="menu">
                <div className="vertical-line"></div>

                <span
                  onClick={onShopClick}
                  style={{
                    cursor: "pointer",
                    marginRight: "12px",
                    color: pageTitle === "Shop" ? "#ff8e8e" : "#444444",
                    fontWeight: pageTitle === "Shop" ? "600" : "400",
                  }}
                >
                  Shop
                </span>

                <span
                  onClick={onCartClick}
                  style={{
                    cursor: "pointer",
                    color: pageTitle === "Cart" ? "#ff8e8e" : "#444444",
                    fontWeight: pageTitle === "Cart" ? "600" : "400",
                  }}
                >
                  Cart
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="right-block"></div>
      </div>
    </section>
  );
}

export default ContentBlock;
