import { UserButton } from '@clerk/nextjs';
import { PanelLeftIcon } from 'lucide-react';
import { usePathname } from 'next/navigation'
import React from 'react'

const Navbar = () => {

    const pathname = usePathname();

    const currentPath = pathname
    .split('/')
    .filter(Boolean)
    .pop()                // gets "products"
    ?.replace(/-/g, ' ')  // "user-settings" -> "user settings"
    .replace(/^./, c => c.toUpperCase()); // capitalize first letter

  return (
    <div className='navbar w-full bg-base-300'>
        <label htmlFor="my-drawer" className='btn btn-square btn-ghost' aria-label='open sidebar'>
            <PanelLeftIcon className='size-5' />
        </label>
        <div className='flex-1 px-4'>
            <h1 className='text-xl font-bold'>
                {currentPath}
            </h1>
        </div>
        <div className='mr-5'>
            <UserButton />
        </div>
    </div>
  )
}

export default Navbar