import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <h3>SNELTEX</h3>
          <p>Your Trusted Textile Partner</p>
        </div>
        <div>
          <h4>Pages</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Products</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="mailto:admin@sneltex.com">admin@sneltex.com</a>
          <a href="tel:+919894888858">+91 98948 88858</a>
          <p>Coimbatore, Tamil Nadu</p>
        </div>
      </div>
      <p className="copy">© 2027 Sneltex Private Limited</p>
    </footer>
  )
}

export default Footer