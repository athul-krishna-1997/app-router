'use client'

import { useRouter } from 'next/navigation'

export default function GotoCartButton() {
  const router = useRouter()
  return (
    <button
      className='btn btn-danger'
      onClick={() => router.push('/carts')}
    >
      Go to Cart 🛒
    </button>
  )
}
