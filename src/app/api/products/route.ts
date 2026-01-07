import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET - Read Products
export async function GET() {
  const client = await clientPromise
  const db = client.db()
  const products = await db.collection('products').find().toArray()
  return NextResponse.json(products)
}

// POST - Create Product
export async function POST(req: Request) {
  const body = await req.json()
  const client = await clientPromise
  const db = client.db()

  const result = await db.collection('products').insertOne({
    name: body.name,
    price: body.price,
    quantity: body.quantity,
    createdAt: new Date(),
  })

  return NextResponse.json({ insertedId: result.insertedId })
}

// PUT - Update Product
export async function PUT(req: Request) {
  const body = await req.json()
  const client = await clientPromise
  const db = client.db()

  await db.collection('products').updateOne(
    { _id: new ObjectId(body.id) },
    {
      $set: {
        name: body.name,
        price: body.price,
        quantity: body.quantity,
      },
    }
  )

  return NextResponse.json({ success: true })
}

// DELETE - Delete Product
export async function DELETE(req: Request) {
  const { id } = await req.json()
  const client = await clientPromise
  const db = client.db()

  await db.collection('products').deleteOne({
    _id: new ObjectId(id),
  })

  return NextResponse.json({ success: true })
}
