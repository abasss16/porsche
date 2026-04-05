import { useState } from "react"
import "../styles/services.css"

const models = [
  {
    name: "911 Carrera",
    category: "SPORTS CAR",
    power: "385 hp",
    speed: "4.2s",
    price: "From $106,100",
    color: "#c0392b",
    desc: "The icon. Unchanged in character, unmatched in performance. The 911 defines what a sports car should be.",
    img: "https://images.mobilinanews.com/posts/1/2025/2025-07-05/62cfe51f12e50a4576f70a5401d56b15_1.jpg",
  },
  {
    name: "Taycan Turbo S",
    category: "ELECTRIC",
    power: "750 hp",
    speed: "2.8s",
    price: "From $185,000",
    color: "#2980b9",
    desc: "The future is electric, and it's exhilarating. Instant torque meets Porsche DNA in this all-electric masterpiece.",
    img: "https://imgcdn.oto.com/large/gallery/exterior/31/2340/porsche-taycan-88937.jpg",
  },
  {
    name: "Cayenne GTS",
    category: "SUV",
    power: "460 hp",
    speed: "4.5s",
    price: "From $127,250",
    color: "#16a085",
    desc: "Luxury without limits. The Cayenne GTS blends SUV versatility with the soul of a sports car.",
    img: "https://cdn.motor1.com/images/mgl/AkQr3N/s3/2025-porsche-cayenne-gts-coupe-first-drive-review.webp",
  },
  {
    name: "Panamera 4S",
    category: "SEDAN",
    power: "440 hp",
    speed: "3.9s",
    price: "From $101,300",
    color: "#8e44ad",
    desc: "Four doors. Zero compromise. The Panamera redefines executive luxury with relentless performance.",
    img: "https://hips.hearstapps.com/hmg-prod/images/13-w24-7017-669829b067176.jpg?resize=1800:*",
  },
]

function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="services" id="models">
      <div className="services-header">
        <p className="section-eyebrow" style={{ justifyContent: "center" }}>OUR LINEUP</p>
        <h2 className="services-title">Choose Your<br /><em>Porsche</em></h2>
      </div>

      <div className="models-tabs">
        {models.map((m, i) => (
          <button
            key={i}
            className={`tab-btn ${active === i ? "tab-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="model-showcase">
        <div className="model-visual" style={{ "--accent": models[active].color }}>
          <div className="model-glow"></div>
          <img
            key={active}
            src={models[active].img}
            alt={models[active].name}
            className="model-car-img"
          />
          <span className="model-category-badge">{models[active].category}</span>
          <div className="model-img-overlay"></div>
        </div>

        <div className="model-info">
          <h3 className="model-name">{models[active].name}</h3>
          <p className="model-desc">{models[active].desc}</p>
          <div className="model-specs">
            <div className="spec">
              <span className="spec-val">{models[active].power}</span>
              <span className="spec-key">Power</span>
            </div>
            <div className="spec">
              <span className="spec-val">{models[active].speed}</span>
              <span className="spec-key">0–100 km/h</span>
            </div>
          </div>
          <p className="model-price">{models[active].price}</p>
          <div className="model-actions">
            <button className="btn-primary">Configure</button>
            <button className="btn-ghost">Test Drive</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services