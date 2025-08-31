"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Filter, 
  Grid, 
  List, 
  Search, 
  SlidersHorizontal,
  ChevronDown,
  Star,
  Heart,
  ShoppingCart,
  Eye
} from 'lucide-react'
import Header from './Header'
import Footer from './Footer'

const CatalogPage = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 500000])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('popular')

  // Моковые данные товаров
  const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      category: 'Смартфоны',
      brand: 'Apple',
      price: 129999,
      oldPrice: 149999,
      rating: 4.9,
      reviews: 127,
      image: '/api/placeholder/300/300',
      isNew: true,
      discount: 13,
      inStock: true,
      features: ['5G', 'A17 Pro', '48MP камера', 'Титан']
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      category: 'Ноутбуки',
      brand: 'Apple',
      price: 89999,
      oldPrice: 99999,
      rating: 4.8,
      reviews: 89,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 10,
      inStock: true,
      features: ['M2 чип', '13.6" дисплей', '18 часов работы', 'Бесшумность']
    },
    {
      id: 3,
      name: 'Samsung QLED 4K 65"',
      category: 'Телевизоры',
      brand: 'Samsung',
      price: 89999,
      oldPrice: 109999,
      rating: 4.7,
      reviews: 156,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 18,
      inStock: true,
      features: ['4K разрешение', 'QLED технология', 'HDR', 'Smart TV']
    },
    {
      id: 4,
      name: 'Bosch Serie 8',
      category: 'Стиральные машины',
      brand: 'Bosch',
      price: 65999,
      oldPrice: 79999,
      rating: 4.6,
      reviews: 203,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 17,
      inStock: false,
      features: ['9 кг загрузка', 'A+++ энергопотребление', 'Тихая работа', '1400 об/мин']
    },
    {
      id: 5,
      name: 'Sony WH-1000XM5',
      category: 'Наушники',
      brand: 'Sony',
      price: 29999,
      oldPrice: 34999,
      rating: 4.9,
      reviews: 312,
      image: '/api/placeholder/300/300',
      isNew: true,
      discount: 14,
      inStock: true,
      features: ['Шумоподавление', '30 часов работы', 'Bluetooth 5.2', 'Касания']
    },
    {
      id: 6,
      name: 'Canon EOS R6 Mark II',
      category: 'Фотоаппараты',
      brand: 'Canon',
      price: 189999,
      oldPrice: 219999,
      rating: 4.8,
      reviews: 67,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 14,
      inStock: true,
      features: ['24.2 МП', '4K видео', 'Стабилизация', 'Быстрая фокусировка']
    }
  ]

  const categories = [
    { id: 'all', name: 'Все категории', count: products.length },
    { id: 'smartphones', name: 'Смартфоны', count: products.filter(p => p.category === 'Смартфоны').length },
    { id: 'laptops', name: 'Ноутбуки', count: products.filter(p => p.category === 'Ноутбуки').length },
    { id: 'tvs', name: 'Телевизоры', count: products.filter(p => p.category === 'Телевизоры').length },
    { id: 'kitchen', name: 'Кухонная техника', count: 0 },
    { id: 'washing', name: 'Стиральные машины', count: products.filter(p => p.category === 'Стиральные машины').length },
    { id: 'headphones', name: 'Наушники', count: products.filter(p => p.category === 'Наушники').length },
    { id: 'cameras', name: 'Фотоаппараты', count: products.filter(p => p.category === 'Фотоаппараты').length }
  ]

  const brands = ['Apple', 'Samsung', 'Sony', 'Bosch', 'Canon', 'LG', 'Panasonic', 'Philips']

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price)
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category.toLowerCase().includes(selectedCategory)
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)
    
    return matchesSearch && matchesCategory && matchesPrice && matchesBrand
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'newest':
        return b.isNew ? 1 : -1
      default:
        return b.reviews - a.reviews
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 dark:from-secondary-900 dark:to-secondary-800">
      <Header />
      
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-4">
              Каталог товаров
            </h1>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              Найдено {filteredProducts.length} товаров
            </p>
          </div>

          {/* Search and Controls */}
          <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 mb-8 shadow-soft">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-secondary-100 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-primary-100 text-primary-600' 
                      : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-primary-100 text-primary-600' 
                      : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Sort */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                  Сортировка:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-secondary-100 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="popular">По популярности</option>
                  <option value="price-low">По цене (возрастание)</option>
                  <option value="price-high">По цене (убывание)</option>
                  <option value="rating">По рейтингу</option>
                  <option value="newest">По новизне</option>
                </select>
              </div>

              {/* Filters Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <div className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:w-80 flex-shrink-0`}>
              <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-soft sticky top-32">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
                  Фильтры
                </h3>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-medium text-secondary-700 dark:text-secondary-300 mb-3">
                    Категории
                  </h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="category"
                            value={category.id}
                            checked={selectedCategory === category.id}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-secondary-700 dark:text-secondary-300">
                            {category.name}
                          </span>
                        </div>
                        <span className="text-sm text-secondary-500 dark:text-secondary-400">
                          {category.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-medium text-secondary-700 dark:text-secondary-300 mb-3">
                    Цена
                  </h4>
                  <div className="space-y-3">
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        placeholder="От"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 bg-secondary-100 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="До"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full px-3 py-2 bg-secondary-100 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Brands */}
                <div className="mb-6">
                  <h4 className="font-medium text-secondary-700 dark:text-secondary-300 mb-3">
                    Бренды
                  </h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBrands([...selectedBrands, brand])
                            } else {
                              setSelectedBrands(selectedBrands.filter(b => b !== brand))
                            }
                          }}
                          className="text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-secondary-700 dark:text-secondary-300 text-sm">
                          {brand}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory('all')
                    setPriceRange([0, 500000])
                    setSelectedBrands([])
                    setSearchQuery('')
                  }}
                  className="w-full py-2 px-4 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors duration-200"
                >
                  Сбросить фильтры
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="card group"
                    >
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-secondary-100 to-secondary-200 dark:from-secondary-700 dark:to-secondary-800 flex items-center justify-center">
                          <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-400 rounded-lg opacity-20" />
                        </div>

                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {product.isNew && (
                            <span className="bg-accent-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                              Новинка
                            </span>
                          )}
                          {product.discount > 0 && (
                            <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                              -{product.discount}%
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button className="w-8 h-8 bg-white dark:bg-secondary-800 rounded-full flex items-center justify-center shadow-medium hover:scale-110 transition-transform duration-200">
                            <Heart className="w-4 h-4 text-secondary-600" />
                          </button>
                          <button className="w-8 h-8 bg-white dark:bg-secondary-800 rounded-full flex items-center justify-center shadow-medium hover:scale-110 transition-transform duration-200">
                            <Eye className="w-4 h-4 text-secondary-600" />
                          </button>
                        </div>

                        {/* Quick Add to Cart */}
                        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                          <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors duration-200">
                            <ShoppingCart className="w-4 h-4" />
                            <span>В корзину</span>
                          </button>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-2">
                          {product.brand} • {product.category}
                        </p>
                        <h3 className="font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                          {product.name}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-accent-500 fill-current'
                                    : 'text-secondary-300 dark:text-secondary-600'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-secondary-500 dark:text-secondary-400">
                            ({product.reviews})
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="text-xl font-bold text-secondary-900 dark:text-white">
                            {formatPrice(product.price)} ₽
                          </span>
                          {product.oldPrice && (
                            <span className="text-sm text-secondary-500 dark:text-secondary-400 line-through">
                              {formatPrice(product.oldPrice)} ₽
                            </span>
                          )}
                        </div>

                        {/* Features */}
                        <div className="space-y-1">
                          {product.features.slice(0, 2).map((feature, index) => (
                            <p key={index} className="text-xs text-secondary-500 dark:text-secondary-400">
                              • {feature}
                            </p>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {sortedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="card p-6"
                    >
                      <div className="flex gap-6">
                        {/* Product Image */}
                        <div className="w-32 h-32 bg-gradient-to-br from-secondary-100 to-secondary-200 dark:from-secondary-700 dark:to-secondary-800 rounded-lg flex items-center justify-center flex-shrink-0">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-400 rounded-lg opacity-20" />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-1">
                                {product.brand} • {product.category}
                              </p>
                              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                                {product.name}
                              </h3>
                            </div>
                            <div className="flex items-center space-x-2">
                              {product.isNew && (
                                <span className="bg-accent-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                                  Новинка
                                </span>
                              )}
                              {product.discount > 0 && (
                                <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                                  -{product.discount}%
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Features */}
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            {product.features.map((feature, index) => (
                              <p key={index} className="text-sm text-secondary-600 dark:text-secondary-400">
                                • {feature}
                              </p>
                            ))}
                          </div>

                          {/* Rating and Price */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(product.rating)
                                        ? 'text-accent-500 fill-current'
                                        : 'text-secondary-300 dark:text-secondary-600'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-secondary-500 dark:text-secondary-400">
                                {product.rating} ({product.reviews} отзывов)
                              </span>
                            </div>

                            <div className="flex items-center space-x-4">
                              <div className="text-right">
                                <span className="text-2xl font-bold text-secondary-900 dark:text-white">
                                  {formatPrice(product.price)} ₽
                                </span>
                                {product.oldPrice && (
                                  <div className="text-sm text-secondary-500 dark:text-secondary-400 line-through">
                                    {formatPrice(product.oldPrice)} ₽
                                  </div>
                                )}
                              </div>
                              <button className="bg-primary-600 hover:bg-primary-700 text-white py-2 px-6 rounded-lg font-medium transition-colors duration-200">
                                В корзину
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* No Results */}
              {sortedProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-secondary-200 dark:bg-secondary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-12 h-12 text-secondary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                    Товары не найдены
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    Попробуйте изменить параметры поиска или фильтры
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CatalogPage
