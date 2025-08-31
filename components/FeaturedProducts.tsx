"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react'

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      category: 'Смартфоны',
      price: 129999,
      oldPrice: 149999,
      rating: 4.9,
      reviews: 127,
      image: '/api/placeholder/300/300',
      isNew: true,
      discount: 13,
      inStock: true
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      category: 'Ноутбуки',
      price: 89999,
      oldPrice: 99999,
      rating: 4.8,
      reviews: 89,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 10,
      inStock: true
    },
    {
      id: 3,
      name: 'Samsung QLED 4K 65"',
      category: 'Телевизоры',
      price: 89999,
      oldPrice: 109999,
      rating: 4.7,
      reviews: 156,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 18,
      inStock: true
    },
    {
      id: 4,
      name: 'Bosch Serie 8',
      category: 'Стиральные машины',
      price: 65999,
      oldPrice: 79999,
      rating: 4.6,
      reviews: 203,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 17,
      inStock: false
    },
    {
      id: 5,
      name: 'Sony WH-1000XM5',
      category: 'Наушники',
      price: 29999,
      oldPrice: 34999,
      rating: 4.9,
      reviews: 312,
      image: '/api/placeholder/300/300',
      isNew: true,
      discount: 14,
      inStock: true
    },
    {
      id: 6,
      name: 'Canon EOS R6 Mark II',
      category: 'Фотоаппараты',
      price: 189999,
      oldPrice: 219999,
      rating: 4.8,
      reviews: 67,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 14,
      inStock: true
    },
    {
      id: 7,
      name: 'PlayStation 5',
      category: 'Игровые консоли',
      price: 49999,
      oldPrice: 59999,
      rating: 4.9,
      reviews: 445,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 17,
      inStock: true
    },
    {
      id: 8,
      name: 'LG OLED 4K 55"',
      category: 'Телевизоры',
      price: 79999,
      oldPrice: 99999,
      rating: 4.8,
      reviews: 178,
      image: '/api/placeholder/300/300',
      isNew: false,
      discount: 20,
      inStock: true
    }
  ]

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-secondary-50 to-primary-50 dark:from-secondary-800 dark:to-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-secondary-900 dark:text-white mb-4">
            Популярные товары
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Самые востребованные модели бытовой техники и электроники по выгодным ценам
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="card h-full overflow-hidden">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  {/* Product Image */}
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

                  {/* Stock Status */}
                  {!product.inStock && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-secondary-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                        Нет в наличии
                      </span>
                    </div>
                  )}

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
                  {/* Category */}
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-2">
                    {product.category}
                  </p>

                  {/* Name */}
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

                  {/* Stock Status */}
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${
                      product.inStock 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {product.inStock ? 'В наличии' : 'Нет в наличии'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/catalog" className="btn-primary">
            Посмотреть все товары
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts
