"use client"
import React from 'react'
import { SignIn, useAuth } from '@clerk/nextjs'

const Login = () => {

  const { isSignedIn } = useAuth()

  return (
    <div>
      <button>
      <SignIn />
      </button>
    </div>
  )
}

export default Login