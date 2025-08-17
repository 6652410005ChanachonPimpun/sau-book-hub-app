import NavbarBook from '@/components/NavbarBook';
import React from 'react'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <h1 className="text-3xl text-center">Book Page</h1>
      <br />
      <p className="text-center text-lg">
        ส่วนหน้านี้เป็นหน้าแนะนำหนังสือตามหมวดหมู่นะครับพรี่ คือผมไม่อยากใช้ lorem คือก็บอกไปแล้วว่าไม่อยากใช้ แต่ก็นั่นแหละ  
      </p>
      <br />
      <hr />
      <br />
        <h1 className='text-2xl text-center text-black'>
            แถบนำทางหมวดหมู่หนังสือ
        </h1>
        <NavbarBook/>
        {children}
    </div>
  )
}