'use client'
import React, { useEffect } from 'react'
import { SignOutButton, useAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'



export default function DashboardLayout(
    { children } : Readonly<{ children: React.ReactNode }>) {


        const { isSignedIn } = useAuth()
        const router = useRouter()


        useEffect(() => {
            if(!isSignedIn) {
                router.push('/login')
            }
        },[isSignedIn])

        return (
        <div>
            <nav>navbar
                <div>
                    <SignOutButton />
                </div>
            </nav>
            <aside>sidebar</aside>

            {children}
            </div>)
    }