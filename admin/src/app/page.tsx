"use client"
import { useAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const App = () => {

  const { isSignedIn } = useAuth()

  const router = useRouter()

  useEffect(() => {
    if(isSignedIn) {
      router.push('/dashboard')
    }
  },[isSignedIn])

  return null
}

export default App