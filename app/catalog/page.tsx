import { Suspense } from 'react'
import CatalogPage from '@/components/CatalogPage'
import Loading from '@/components/Loading'

export const metadata = {
  title: 'Каталог товаров - ТехноМаркет',
  description: 'Широкий выбор бытовой техники и электроники. Фильтры, поиск, сравнение товаров.',
}

export default function Catalog() {
  return (
    <Suspense fallback={<Loading />}>
      <CatalogPage />
    </Suspense>
  )
}
