import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import type { IProduct } from '../types/product'
import { formatDate } from '../utils/date'

export default function Products() {
  const [products, setProducts] = useState<IProduct[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const load = async () => {
    try {
      const res = await api.get<IProduct[]>('/products')
      setProducts(res.data)
    } catch {
      alert('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const remove = async (id: number) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await api.delete(`/products/${id}`)
      setProducts(products.filter((p) => p.id !== id))
    } catch {
      alert('Failed to delete')
    }
  }

  if (loading) return <div className="page">Loading...</div>

  return (
    <div className="page">
      <h1>Product List</h1>
      {products.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Brand</th>
                <th>Created</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{p.brand}</td>
                  <td>{formatDate(p.createdAt)}</td>
                  <td>{formatDate(p.updatedAt)}</td>
                  <td>
                    <button className="btn btn-edit" onClick={() => navigate(`/products/edit/${p.id}`)}>
                      Edit
                    </button>
                    <button className="btn btn-delete" onClick={() => remove(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}