import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import { CartProvider } from './context/CartContext'
import './globals.css'
import 'bootstrap/dist/css/bootstrap.min.css'

export const metadata = {
  title: 'Next.js eCommerce',
  description: 'eCommerce App using Next.js App Router'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"></link>
      </head>
      <body>
        <CartProvider>
        <Navbar/>
        <main style={{ marginTop:'50px', minHeight:'100vh' }}>{children}</main>
        </CartProvider>
        <Footer/>
      </body>
    </html>
  )
}
