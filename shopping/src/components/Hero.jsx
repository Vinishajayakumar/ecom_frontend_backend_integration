function Hero({ onShopNow }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-badge">🔥 Hot Deals</span>
          <h1 className="hero-title">
            Discover Amazing <span className="highlight">Fashion</span> & Lifestyle Products
          </h1>
          <p className="hero-subtitle">
            Shop the latest trends with unbeatable prices. Free shipping on orders over ₹500!
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
          <div className="hero-cta">
            <button className="btn-primary" onClick={onShopNow}>
              🛍️ Shop Now
            </button>
            <button className="btn-outline">View Collections</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-bg"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
