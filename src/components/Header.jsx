export default function Header({ total, cartCount, onCartOpen, search, onSearch }) {
  return (
    <>
      <header className="header">
        <div className="header-top">
          <div className="header-brand">
            <div className="header-logo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <div>
              <h1>Flexy<span>Store</span></h1>
              <p>{total} produits disponibles</p>
            </div>
          </div>

          <div className="header-actions">
            <div className="search-wrapper">
              <svg className="search-icon" viewBox="0 0 20 20" fill="none">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8"/>
                <path d="M13 13 L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <input
                className="search-input"
                type="search"
                placeholder="Rechercher un produit…"
                value={search}
                onChange={e => onSearch(e.target.value)}
              />
            </div>

            <button className="cart-btn" onClick={onCartOpen}>
              <svg viewBox="0 0 24 24" fill="none" className="cart-icon">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <div className="hero">
        <div className="hero-text">
          <div className="hero-eyebrow">
            ✦ Informatique &amp; High-Tech
          </div>
          <h2>Les meilleurs PC<br /><span>aux meilleurs prix</span></h2>
          <p>Laptops, MacBooks, Tablettes, Accessoires — Garantie et livraison incluses au Bénin</p>
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Garantie incluse
            </div>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Livraison rapide
            </div>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Paiement flexible
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
