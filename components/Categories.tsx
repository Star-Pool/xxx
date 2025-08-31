"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Smartphone, 
  Laptop, 
  Tv, 
  Home, 
  WashingMachine,
  Headphones,
  Camera,
  Gamepad2,
  Monitor,
  Printer,
  Router,
  Speaker
} from 'lucide-react'

const Categories = () => {
  const categories = [
    {
      name: 'Смартфоны',
      icon: Smartphone,
      href: '/category/smartphones',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      darkBgColor: 'from-blue-900/20 to-blue-800/20',
      count: '150+ товаров'
    },
    {
      name: 'Ноутбуки',
      icon: Laptop,
      href: '/category/laptops',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      darkBgColor: 'from-purple-900/20 to-purple-800/20',
      count: '80+ товаров'
    },
    {
      name: 'Телевизоры',
      icon: Tv,
      href: '/category/tvs',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      darkBgColor: 'from-green-900/20 to-green-800/20',
      count: '120+ товаров'
    },
    {
      name: 'Кухонная техника',
      icon: Home,
      href: '/category/kitchen',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      darkBgColor: 'from-orange-900/20 to-orange-800/20',
      count: '200+ товаров'
    },
    {
      name: 'Стиральные машины',
      icon: WashingMachine,
      href: '/category/washing',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'from-cyan-50 to-cyan-100',
      darkBgColor: 'from-cyan-900/20 to-cyan-800/20',
      count: '90+ товаров'
    },
    {
      name: 'Наушники',
      icon: Headphones,
      href: '/category/headphones',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100',
      darkBgColor: 'from-pink-900/20 to-pink-800/20',
      count: '180+ товаров'
    },
    {
      name: 'Фотоаппараты',
      icon: Camera,
      href: '/category/cameras',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'from-indigo-50 to-indigo-100',
      darkBgColor: 'from-indigo-900/20 to-indigo-800/20',
      count: '60+ товаров'
    },
    {
      name: 'Игровые консоли',
      icon: Gamepad2,
      href: '/category/gaming',
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100',
      darkBgColor: 'from-red-900/20 to-red-800/20',
      count: '40+ товаров'
    },
    {
      name: 'Мониторы',
      icon: Monitor,
      href: '/category/monitors',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'from-teal-50 to-teal-100',
      darkBgColor: 'from-teal-900/20 to-teal-800/20',
      count: '70+ товаров'
    },
    {
      name: 'Принтеры',
      icon: Printer,
      href: '/category/printers',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'from-yellow-50 to-yellow-100',
      darkBgColor: 'from-yellow-900/20 to-yellow-800/20',
      count: '50+ товаров'
    },
    {
      name: 'Wi-Fi роутеры',
      icon: Router,
      href: '/category/routers',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'from-emerald-50 to-emerald-100',
      darkBgColor: 'from-emerald-900/20 to-emerald-800/20',
      count: '30+ товаров'
    },
    {
      name: 'Колонки',
      icon: Speaker,
      href: '/category/speakers',
      color: 'from-violet-500 to-violet-600',
      bgColor: 'from-violet-50 to-violet-100',
      darkBgColor: 'from-violet-900/20 to-violet-800/20',
      count: '110+ товаров'
    }
  ]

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
    <section className="py-20 bg-white dark:bg-secondary-900">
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
            Категории товаров
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Выберите интересующую вас категорию бытовой техники и электроники
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <Link href={category.href}>
                <div className="card h-full p-6 text-center group-hover:shadow-large transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.bgColor} dark:${category.darkBgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className={`w-8 h-8 text-gradient bg-gradient-to-r ${category.color} bg-clip-text`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {category.name}
                  </h3>

                  {/* Count */}
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">
                    {category.count}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </Link>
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
            Посмотреть все категории
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Categories
