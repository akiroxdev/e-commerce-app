import { navItems } from '@/lib/constants';
import { useUser } from '@clerk/nextjs';
import { ShoppingBagIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'
import React from 'react'

const Sidebar = () => {

  const path = usePathname();
  const { user } = useUser();

  return (
    <div className='drawer-side is-drawer-close:overflow-visible'>
      <label htmlFor="my-drawer" aria-label='close sidebar' className='drawer-overlay'></label>

      <div className='flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64'>
      <div className='p-4 w-full'>
          <div className='flex items-center gap-3'>
              <div className='size-10 bg-primary rounded-xl flex items-center justify-center shrink-0'>
                  <ShoppingBagIcon className='size-6 text-primary-content' />
              </div>
              <span className='text-xl font-bold is-drawer-open:hidden'>Admin</span>
          </div>
      </div>

      <ul className='menu w-full grow flex flex-col gap-2'>
        {
          navItems.map(item => {
            const isActive = path === item.path
            return (
                <li key={item.path}>
                  <Link href={item.path} className={`is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 p-3 rounded-lg ${isActive ? 'bg-primary text-primary-content' : ''}`}>
                    <item.icon className={item.attributes} />
                    <span className='is-drawer-close:hidden'>{item.name}</span>
                  </Link>
                </li>
            )
          })
        }
      </ul>

      <div className='p-4 w-full'>
        <div className='flex items-center gap-3'>
            <img src={user?.imageUrl} alt={user?.name } className='size-10 rounded-full' />
        </div>
        <div className='flex-1 min-w-0 is-drawer-close:hidden'>
          <p className='text-sm font-semibold truncate'>
            {user?.firstName} {user?.lastName}
          </p>
          <p className='text-xs opacity-60 truncate'>
            {user?.emailAddresses[0].emailAddress}
            </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Sidebar