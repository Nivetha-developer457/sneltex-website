import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Sending...')
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('Thank you! We will contact you soon.')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('Something went wrong. Please try again.')
      }
    } catch {
      setStatus('Could not reach the server.')
    }
  }

  return (
    <section className="contact">
      <h1>Contact Us</h1>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Address</h3>
          <p>No.12, 12/1, NRI Garden Annex, Vilankurichi, Coimbatore, Tamil Nadu, India - 641 035</p>
          <h3>Phone</h3>
          <p>+91 98948 88858</p>
          <h3>Email</h3>
          <p>admin@sneltex.com</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Your message" rows="5" value={form.message} onChange={handleChange} required></textarea>
          <button type="submit">Send Enquiry</button>
          <p>{status}</p>
        </form>
      </div>
    </section>
  )
}

export default Contact