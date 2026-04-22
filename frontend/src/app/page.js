'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { authService } from '@/lib/services'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to dashboard if already logged in, otherwise show landing page
    if (authService.isAuthenticated()) {
      router.push('/dashboard')
    } else {
      router.push('/landing')
    }
  }, [router])

  return null
}