import Link from 'next/link'
import React from 'react'
import Image from 'next/image'


export default function NavbarBook() {
  return (
    <div className='flex justify-center gap-12 text-3xl bg-blue-400'>
      <Link href="/book/category/business">
      <Image src="/images/business-book.png" alt="business-book" title='business-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/comics">
      <Image src="/images/comic-book.png" alt="comics-book" title='comics-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/education">
      <Image src="/images/education-book.png" alt="education-book" title='education-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/fiction">
      <Image src="/images/fiction-book.png" alt="fiction-book" title='fiction-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/kids" >
      <Image src="/images/kids-book.png" alt="kids-book" title='kids-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/lifestyle">
      <Image src="/images/lifestyle-book.png" alt="lifestyle-book" title='lifestyle-book' width={50} height={50}/>
      </Link>
      <Link href="/book/category/non-fiction">
      <Image src="/images/non-fiction-book.png" alt="non-fiction-book" title='non-fiction-book' width={50} height={50}/>
      </Link>
    </div>
  )
}
