import products from '../data/products'
import './Products.css'

function Products() {
  return (
    <section className="products">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.category}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products