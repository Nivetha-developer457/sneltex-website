import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav>
      <Link to="/" className="logo">SNEL<span>TEX</span></Link>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
      <Link to="/contact" className="nav-btn">LET’S TALK</Link>
    </nav>
  )
}

export default Navbar