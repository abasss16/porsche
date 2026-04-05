import "../styles/about.css"

function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">

        <div className="about-left">
          <p className="section-eyebrow">OUR HERITAGE</p>
          <h2 className="about-title">75 Years of<br /><em>Pure Excellence</em></h2>
          <p className="about-text">
            Since 1948, Porsche has been setting the standard for sports car performance.
            Every vehicle is engineered with obsessive attention to detail — a seamless
            fusion of track-proven technology and everyday usability.
          </p>
          <p className="about-text">
            From the iconic 911 to the electrifying Taycan, we push the boundaries
            of what's possible, delivering an unmatched driving experience for those
            who refuse to compromise.
          </p>
          <a href="#models" className="about-link">Discover Our Story →</a>
        </div>

        <div className="about-right">
          <div className="about-image-block">

            {/* Gambar besar - 911 GT3 RS */}
            <div className="main-img-wrap">
              <img
                src="https://images.ctfassets.net/s699s7kh1jys/252RSF4efvadqYtH1MF8BJ/e56224f0573ec1ec0d6bdf8003c8b2ed/Porche_911_GT3_RS_parked_on_racetrack_wallpaper_desktop_1.jpg"
                alt="Porsche 911 GT3 RS"
                className="about-img"
              />
              <span className="img-label">911 GT3 RS</span>
            </div>

            {/* Badge tengah */}
            <div className="about-badge">
              <span className="badge-num">75</span>
              <span className="badge-text">Years of<br />Excellence</span>
            </div>

            {/* Gambar kecil - Taycan */}
            <div className="small-img-wrap">
              <img
                src="https://imgcdn.oto.com/large/gallery/exterior/31/2340/porsche-taycan-front-angle-low-view-450516.jpg?tr=w-510,h-340"
                alt="Porsche Taycan"
                className="about-img"
              />
              <span className="img-label">Taycan Turbo S</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About