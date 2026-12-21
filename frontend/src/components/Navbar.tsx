import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="navbar">
      <div className="brand">🐾 Pet Lover</div>
      <button className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </button>
      <ul className={open ? 'menu open' : 'menu'}>
        <li><Link to="/" onClick={close}>Home</Link></li>
        <li><Link to="/products" onClick={close}>Products</Link></li>
        <li><Link to="/products/add" onClick={close}>Add Product</Link></li>
      </ul>
    </nav>
  )
}