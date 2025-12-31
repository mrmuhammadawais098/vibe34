import link from 'next/link'
import React from 'react'
import Link from "next/link"
const Navbar = () => {
  return (
    <div>
      <Link href="/">home</Link>
      <Link href="/"> about</Link>
      <Link href="/"> contact</Link>
    </div>
  )
}

export default Navbar
