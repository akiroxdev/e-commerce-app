'use client'
import React, { useEffect } from 'react'
import { useAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'



export default function PagesLayout(
    { children } : Readonly<{ children: React.ReactNode }>) {


        const { isSignedIn } = useAuth()
        const router = useRouter()


        useEffect(() => {
            if(!isSignedIn) {
                router.push('/')
            }
        },[isSignedIn])

        return <>{children}</>
    }