import { Suspense } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import FeaturedProducts from '@/components/FeaturedProducts'
import WhyChooseUs from '@/components/WhyChooseUs'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'
import Loading from '@/components/Loading'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900">
      <Header />
      
      <Suspense fallback={<Loading />}>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <WhyChooseUs />
        <Newsletter />
      </Suspense>
      
      <Footer />
    </main>
  )
}
