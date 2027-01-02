import './About.css'

const steps = ['Enquiry', 'Sourcing', 'Quality Check', 'Delivery']

function About() {
  return (
    <>
      <section className="about">
        <h1>Who <span className="serif">We Are</span></h1>
        <p className="lead">
          Sneltex Private Limited is a Coimbatore-based buying house for knits
          and woven products.
        </p>
        <div className="about-grid">
          <div className="about-box">
            <h3>Our Vision</h3>
            <p>To be a textile partner that buyers trust.</p>
          </div>
          <div className="about-box">
            <h3>Our Mission</h3>
            <p>To deliver quality products on time.</p>
          </div>
        </div>
      </section>

      <section className="process">
        <h2>How <span className="serif">We Work</span></h2>
        <div className="steps">
          {steps.map((step, index) => (
            <div className="step" key={step}>
              <span>0{index + 1}</span>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default About