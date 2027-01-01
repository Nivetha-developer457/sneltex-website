import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <>
      <section className="hero">
        <p className="tag">BUYING HOUSE FOR KNITS AND WOVEN PRODUCTS</p>
        <h1>Your Trusted Textile Partner</h1>
        <p className="intro">
          We source quality knit and woven products for buyers around the world.
        </p>
        <Link to="/contact" className="btn">Send Enquiry</Link>
      </section>

      <section className="categories">
        <h2>Our Products</h2>
        <div className="cards">
          <div className="card">
            <h3>Knits</h3>
            <p>T-shirts, polos and knitwear.</p>
          </div>
          <div className="card">
            <h3>Woven</h3>
            <p>Shirts, trousers and woven garments.</p>
          </div>
        </div>
      </section>

      <section className="why">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div className="why-item">
            <h3>Quality Sourcing</h3>
            <p>Carefully selected suppliers.</p>
          </div>
          <div className="why-item">
            <h3>On-Time Delivery</h3>
            <p>Shipments that meet deadlines.</p>
          </div>
          <div className="why-item">
            <h3>Trusted Partner</h3>
            <p>Long-term buyer relationships.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home