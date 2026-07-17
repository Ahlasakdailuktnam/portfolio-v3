// app/page.tsx
import Navbar from '@/components/layout/Navbar'
import React from 'react'
import Hero from './page/Hero'


export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
    </main>
  )
}