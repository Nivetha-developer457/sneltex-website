import './About.css'

function About() {
  return (
    <section className="about">
      <p className="tag">ABOUT US</p>
      <h1>Who We Are</h1>
      <p className="lead">
        Sneltex Private Limited is a buying house for knits and woven products.
      </p>

      <div className="about-grid">
        <div className="about-box">
          <h3>What We Do</h3>
          <p>We buy in bulk and supply to our clients.</p>
        </div>
        <div className="about-box">
          <h3>Why Choose Us</h3>
          <p>Quality, trust and timely delivery.</p>
        </div>
      </div>
    </section>
  )
}

export default About