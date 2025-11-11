'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/app/context/CartContext'

export default function Navbar() {
  const pathname = usePathname()
  const { cart } = useCart()
  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/carts', label: `Cart (${cart.length})` },
  ]

  return (
    <nav style={{
      display: 'flex',
      gap: '20px',
      background: '#7e1882ff',
      color: 'white',
      padding: '15px 25px',
      position:'fixed',
      zIndex:'100',
      top:0,left:0,right:0,
    }}>
      <div style={{fontSize:'16px',fontWeight:'bold',position:'relative',bottom:'4px',color:'yellow'}}>
        ShopEase
      </div>
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            color: pathname === link.href ? 'yellow' : 'white',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
