import React, { useState } from 'react'

const empty = {
  name: '',
  category: '',
  price: '',
  qty: '',
  img: '',
  description: '',
  spec: '',
  rating: 4,
  file: null
}

export default function AddProduct({ onAdd }) {
  const [form, setForm] = useState(empty)
  const [err, setErr] = useState('')

  const handle = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()

    // ✅ Validate required fields
    const required = ['name', 'category', 'price', 'qty', 'description', 'spec', 'rating']
    for (const key of required) {
      if (!form[key] && form[key] !== 0) {
        setErr('⚠️ Please fill in all required fields.')
        return
      }
    }

    // ✅ Validate number fields
    if (isNaN(form.price) || isNaN(form.qty) || isNaN(form.rating)) {
      setErr('⚠️ Price, quantity, and rating must be numeric values.')
      return
    }

    // ✅ Handle file or image URL
    let imagePath = form.img
    if (form.file) {
      imagePath = URL.createObjectURL(form.file) // temporary preview URL
    }

    const prod = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: parseFloat(form.price),
      qty: parseInt(form.qty),
      img: imagePath || 'src/assets/placeholder.jpg', // ✅ fallback image
      description: form.description.trim(),
      spec: form.spec.trim(),
      rating: parseFloat(form.rating)
    }

    onAdd(prod)
    setForm(empty)
    setErr('')
  }

  return (
    <div className="add-box">
      <h2>Add New Product</h2>
      {err && <div className="error">{err}</div>}

      <form onSubmit={submit}>
        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => handle('name', e.target.value)}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => handle('category', e.target.value)}
        />

        <input
          placeholder="Image URL (optional)"
          value={form.img}
          onChange={(e) => handle('img', e.target.value)}
        />

        {/* ✅ File Upload Field */}
        <label className="file-label">or Choose File:</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handle('file', e.target.files[0])}
          className="file-input"
        />

        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => handle('price', e.target.value)}
        />
        <input
          placeholder="Quantity"
          type="number"
          value={form.qty}
          onChange={(e) => handle('qty', e.target.value)}
        />
        <input
          placeholder="Rating (0-5)"
          type="number"
          step="0.1"
          max="5"
          min="0"
          value={form.rating}
          onChange={(e) => handle('rating', e.target.value)}
        />
        <input
          placeholder="Specification"
          value={form.spec}
          onChange={(e) => handle('spec', e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => handle('description', e.target.value)}
        />
        <button className="primary" type="submit">
          Add Product
        </button>
      </form>
    </div>
  )
}
