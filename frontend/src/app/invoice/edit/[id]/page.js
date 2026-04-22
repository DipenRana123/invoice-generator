'use client'

import { use, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function EditInvoicePage({ params }) {
  const { id } = use(params)
  const router = useRouter()

  useEffect(() => {
    // Redirect to new invoice page with edit mode
    router.push(`/invoice/new?edit=${id}`)
  }, [id, router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Loading invoice for editing...</p>
      </div>
    </div>
  )
}
