import "../styles/footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo-icon">⬡</span>
            <span className="footer-logo-text">PORSCHE</span>
            <p className="footer-tagline">There is no substitute.</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Models</h4>
              <a href="#">911</a>
              <a href="#">Taycan</a>
              <a href="#">Cayenne</a>
              <a href="#">Panamera</a>
              <a href="#">Macan</a>
            </div>
            <div className="footer-col">
              <h4>Experience</h4>
              <a href="#">Test Drive</a>
              <a href="#">Configure</a>
              <a href="#">Porsche Clubs</a>
              <a href="#">Motorsport</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">About Porsche</a>
              <a href="#">Careers</a>
              <a href="#">Press</a>
              <a href="#">Sustainability</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Porsche AG. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Imprint</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer