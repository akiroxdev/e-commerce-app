'use client'
import React, { useEffect } from 'react'
import { SignOutButton, useAuth } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'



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
        <div className='drawer lg:drawer-open'>
            <input id='my-drawer' type='checkbox' className='drawer-toggle' defaultChecked />
            <div className='drawer-content'>
                <Navbar />
                <main className='p-6'>
                    {children}
                </main>
            </div>
          <Sidebar />
        </div>
        )
    };