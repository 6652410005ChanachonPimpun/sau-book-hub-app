import Link from 'next/link'
import React from 'react'

export default function NavBarMain() {
  return (
    <div className='flex justify-center gap-5 text-3xl bg-blue-400'>
      <Link href="/" className='text-white hover:text-black'>Home</Link>
      <Link href="/book" className='text-white hover:text-black'>Book</Link>
      <Link href="/chat" className='text-white hover:text-black'>Chat</Link>
      </div>
  )
}
