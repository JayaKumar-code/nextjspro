'use client'
import { useEffect, useState } from 'react'

export default function ProductForm({
  onSave,
  selectedProduct,
}: {
  onSave: (data: any) => void
  selectedProduct: any
}) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')

  useEffect(() => {
    if (selectedProduct) {
      setName(selectedProduct.name)
      setPrice(selectedProduct.price)
      setQuantity(selectedProduct.quantity)
    } else {
      setName('')
      setPrice('')
      setQuantity('')
    }
  }, [selectedProduct])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      name,
      price: Number(price),
      quantity: Number(quantity),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border bg-white p-6 shadow-default"
    >
      <h2 className="mb-4 text-lg font-semibold">
        {selectedProduct ? 'Edit Product' : 'Add Product'}
      </h2>

      <input
        className="mb-3 w-full rounded border p-2"
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="mb-3 w-full rounded border p-2"
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <input
        className="mb-4 w-full rounded border p-2"
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        required
      />

      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {selectedProduct ? 'Update Product' : 'Save Product'}
      </button>
    </form>
  )
}
