import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import Catalog from '@/components/Catalog'
import Brands from '@/components/Brands'
import About from '@/components/About'
import Footer from '@/components/Footer'
import WhatsAppFAB from '@/components/WhatsAppFAB'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Catalog />
        <Brands />
        <About />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
