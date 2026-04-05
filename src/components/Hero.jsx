import "../styles/hero.css"

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-img">
        <img
          src="https://imgsrv2.voi.id/Z630yQLCuCO2ujIFuNxOeIETGmTu-bKZVzWrNYBybiI/auto/1200/675/sm/1/bG9jYWw6Ly8vcHVibGlzaGVycy8zODUyNTIvMjAyNDA1MjkxNTExLW1haW4uY3JvcHBlZF8xNzE2OTcwMjY1LmpwZWc.jpg"
          alt="Porsche 911 Carrera GTS"
          className="hero-bg-photo"
        />
        <div className="hero-overlay"></div>
        <div className="hero-grid-lines"></div>
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">2025 COLLECTION</p>
        <h1 className="hero-title">
          <span className="line-1">DRIVEN BY</span>
          <span className="line-2">PERFECTION</span>
        </h1>
        <p className="hero-subtitle">
          Experience the pinnacle of automotive engineering — where precision meets passion.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">Explore Models</button>
          <button className="btn-secondary">Watch Film ▶</button>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-num">3.2<em>s</em></span>
          <span className="stat-label">0–100 km/h</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat">
          <span className="stat-num">650<em>hp</em></span>
          <span className="stat-label">Peak Power</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat">
          <span className="stat-num">330<em>km/h</em></span>
          <span className="stat-label">Top Speed</span>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero