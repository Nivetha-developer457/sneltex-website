import { useState } from 'react'
import products from '../data/products'
import './Products.css'

function Products() {
  const [selected, setSelected] = useState('All')

  const shown = selected === 'All'
    ? products
    : products.filter((item) => item.category === selected)

  return (
    <section className="products">
      <h1>Our <span className="serif">Products</span></h1>

      <div className="filters">
        {['All', 'Knits', 'Woven'].map((name) => (
          <button
            key={name}
            className={selected === name ? 'filter active' : 'filter'}
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {shown.map((item) => (
          <div className="product-card" key={item.id}>
            <p>{item.category}</p>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products