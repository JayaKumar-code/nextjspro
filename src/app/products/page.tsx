'use client'
import { useEffect, useState } from 'react'
import ProductForm from '@/components/products/ProductForm'

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null)

  const fetchProducts = async () => {
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const saveProduct = async (data: any) => {
    await fetch('/api/products', {
      method: selectedProduct ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        selectedProduct
          ? { ...data, id: selectedProduct._id }
          : data
      ),
    })

    setSelectedProduct(null)
    fetchProducts()
  }

  const deleteProduct = async (id: string) => {
    await fetch('/api/products', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })

    fetchProducts()
  }

  return (
    <div className="p-6">
      <ProductForm
        onSave={saveProduct}
        selectedProduct={selectedProduct}
      />

      <div className="mt-6 rounded-sm border bg-white shadow-default">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4 text-left">Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Qty</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="p-4">{p.name}</td>
                <td className="p-4">{p.price}</td>
                <td className="p-4">{p.quantity}</td>
                <td className="p-4 flex gap-2">
                  <button
                    className="text-blue-600"
                    onClick={() => setSelectedProduct(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-600"
                    onClick={() => deleteProduct(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
