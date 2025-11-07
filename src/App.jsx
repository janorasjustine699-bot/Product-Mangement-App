import React, { useState } from 'react'
import ProductList from './components/ProductList'
import AddProduct from './components/AddProduct'
import CartModal from './components/CartModal'
import ProductModal from './components/ProductModal'
import FerrariImg from './assets/Ferrari.jpg'
import LamborghiniImg from './assets/Lamborghini.jpg'
import BugattiImg from './assets/bugatti.jpg'
import './App.css'

const defaultProducts = [
  {
    id: 1,
    name: 'Ferrari LaFerrari',
    category: 'Sports Car',
    price: 85000000,
    qty: 2,
    rating: 5.0,
    img: FerrariImg,
    description:
      'A hybrid hypercar blending V12 power with electric innovation, delivering breathtaking performance and Italian design.',
    spec: '6.3L V12 + Electric Motor, 950hp, Top Speed 350 km/h',
  },
  {
    id: 2,
    name: 'Lamborghini Aventador',
    category: 'Sports Car',
    price: 45000000,
    qty: 4,
    rating: 4.9,
    img: LamborghiniImg,
    description:
      'A true icon of luxury and speed, featuring bold lines, scissor doors, and an aggressive V12 engine roar.',
    spec: '6.5L V12, 730hp, Top Speed 350 km/h',
  },
  {
    id: 3,
    name: 'Bugatti Chiron',
    category: 'Hyper Car',
    price: 150000000,
    qty: 1,
    rating: 5.0,
    img: BugattiImg,
    description:
      'The pinnacle of engineering excellence, combining extreme speed, luxury, and craftsmanship.',
    spec: '8.0L W16 Quad-Turbo, 1500hp, Top Speed 420 km/h',
  },
]

export default function App() {
  const [products, setProducts] = useState(defaultProducts)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [cart, setCart] = useState([])
  const [isCartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const addProduct = (product) => {
    product.id = Date.now()
    setProducts((prev) => [product, ...prev])
  }

  const updateQuantity = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: Math.max(0, p.qty + delta) } : p
      )
    )
  }

  const addToCart = (id) => {
    const prod = products.find((p) => p.id === id)
    if (!prod || prod.qty <= 0) return

    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
    )

    setCart((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) {
        return prev.map((i) =>
          i.id === id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [
        {
          id: prod.id,
          name: prod.name,
          price: prod.price,
          qty: 1,
          img: prod.img,
        },
        ...prev,
      ]
    })

    setToast(`${prod.name} added to cart!`)
    setTimeout(() => setToast(null), 2000)
  }

  const removeFromCart = (id) => {
    const item = cart.find((c) => c.id === id)
    if (!item) return
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: p.qty + item.qty } : p
      )
    )
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  const changeCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    )
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: Math.max(0, p.qty - delta) } : p
      )
    )
  }

  const clearCart = () => {
    setProducts((prev) =>
      prev.map((p) => {
        const inCart = cart.find((c) => c.id === p.id)
        return inCart ? { ...p, qty: p.qty + inCart.qty } : p
      })
    )
    setCart([])
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      setToast('🛒 Your cart is empty!')
    } else {
      setToast('✅ Thank you for your purchase!')
      clearCart()
      setCartOpen(false)
    }
    setTimeout(() => setToast(null), 2500)
  }

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]
  const total = products.reduce((s, p) => s + p.price * p.qty, 0)
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0)

  return (
    <div className="app shop-app">
      <header className="header header-hero">
        <div>
          <h1>Product Management App</h1>
          <p className="subtitle">Pre-Final Exam — Janoras (Cars Edition)</p>
        </div>
        <div className="header-actions">
          <div className="search-total">
            <label className="cat-label">
              Category:
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <div className="total-badge">Total: ₱ {total.toLocaleString()}</div>
          </div>
          <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
            🛒 Cart ({cart.length})
          </button>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <ProductList
            products={products}
            filter={filter}
            onView={setSelected}
            onInc={(id) => updateQuantity(id, +1)}
            onDec={(id) => updateQuantity(id, -1)}
            onAddToCart={addToCart}
          />
        </section>

        <aside className="right">
          <AddProduct onAdd={addProduct} />
        </aside>
      </main>

      <ProductModal product={selected} onClose={() => setSelected(null)} />

      <CartModal
        open={isCartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        changeQty={changeCartQty}
        remove={removeFromCart}
        clear={clearCart}
        total={cartTotal}
        onCheckout={handleCheckout}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
