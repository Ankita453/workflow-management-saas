'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'

export default function Page() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()
  const [isRedirecting, setIsRedirecting] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoggedIn) {
        router.push('/dashboard')
      } else {
        router.push('/auth/login')
      }
      setIsRedirecting(false)
    }, 0)

    return () => clearTimeout(timer)
  }, [isLoggedIn, router])

  if (isRedirecting) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return null
}
