import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row row__column">
          <div className="footer__list">
            <Link to="/" className="footer__link">Home</Link>
            <Link to="/about" className="footer__link">About</Link>
            <Link to="/products" className="footer__link">Products</Link>
            <Link to="/services" className="footer__link">Services</Link>
            <Link to="/contact" className="footer__link">Contact</Link>
          </div>
          <div className="footer__copyright">
            &copy; 2026 Glasco LLC
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
