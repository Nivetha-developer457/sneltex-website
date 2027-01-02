import { Link } from 'react-router-dom'
import Rail from '../components/Rail'
import './Home.css'

function Home() {
  return (
    <>
      <section className="split">
        <div className="split-text">
          <h1>From thread to <span className="serif">shipment.</span></h1>
          <p>A Coimbatore buying house for knits and woven products.</p>
          <Link to="/contact" className="cta">Send Enquiry →</Link>
        </div>
        <div className="split-art">
          <Rail />
        </div>
      </section>

      <div className="ticker">
        <p>KNITS ✦ WOVEN ✦ SOURCING ✦ QUALITY CHECK ✦ DELIVERY ✦ KNITS ✦ WOVEN ✦ SOURCING</p>
      </div>

      <section className="labels">
        <Link to="/products" className="label"><h2>Knits</h2><p>T-shirts, polos, knitwear</p></Link>
        <Link to="/products" className="label"><h2>Woven</h2><p>Shirts, trousers, garments</p></Link>
      </section>

      <section className="thread">
        <h2>How we work</h2>
        <div className="thread-line">
          <span>Enquiry</span>
          <span>Sourcing</span>
          <span>Quality Check</span>
          <span>Delivery</span>
        </div>
      </section>
    </>
  )
}

export default Home