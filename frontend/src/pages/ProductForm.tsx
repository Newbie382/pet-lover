import { useEffect, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client'
import type { IProduct } from '../types/product'

export default function ProductForm() {
  const { id } = useParams()          // undefined on the add page
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [brand, setBrand] = useState('')

  useEffect(() => {
    if (!id) return
    api.get<IProduct>(`/products/${id}`)
      .then((res) => {
        setTitle(res.data.title)
        setBrand(res.data.brand)
      })
      .catch(() => alert('Product not found'))
  }, [id])

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    try {
      if (id) {
        await api.put(`/products/${id}`, { title, brand })
      } else {
        await api.post('/products', { title, brand })
      }
      navigate('/products')
    } catch {
      alert('Failed to save')
    }
  }

  return (
    <div className="page">
      <h1>{id ? 'Edit Product' : 'Add Product'}</h1>
      <form className="form" onSubmit={submit}>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={100} />
        </label>
        <label>
          Brand
          <input value={brand} onChange={(e) => setBrand(e.target.value)} required maxLength={100} />
        </label>
        <button className="btn btn-primary" type="submit">
          Save
        </button>
      </form>
    </div>
  )
}