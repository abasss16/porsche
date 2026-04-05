import { useState } from "react"
import "../styles/contact.css"

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", model: "", message: "" })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <p className="section-eyebrow">GET IN TOUCH</p>
          <h2 className="contact-title">Book a<br /><em>Test Drive</em></h2>
          <p className="contact-sub">
            Visit one of our experience centres and feel the difference. Our specialists 
            are ready to guide you to your perfect Porsche.
          </p>
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <strong>Porsche Centre Jakarta</strong>
                <p>Jl. TB Simatupang No.18, Jakarta Selatan</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <strong>Sales Hotline</strong>
                <p>+62 21 7884 5500</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🕐</span>
              <div>
                <strong>Operating Hours</strong>
                <p>Mon–Sat: 09:00 – 18:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          {submitted ? (
            <div className="success-msg">
              <span className="success-icon">✓</span>
              <h3>Request Received</h3>
              <p>A Porsche specialist will contact you within 24 hours.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Preferred Model</label>
                <select name="model" value={form.model} onChange={handleChange} required>
                  <option value="">Select a model</option>
                  <option>911 Carrera</option>
                  <option>Taycan Turbo S</option>
                  <option>Cayenne GTS</option>
                  <option>Panamera 4S</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                ></textarea>
              </div>
              <button type="submit" className="btn-submit">
                Submit Request →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact