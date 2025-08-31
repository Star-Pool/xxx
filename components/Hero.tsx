"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Star, Truck, Shield, Clock } from 'lucide-react'

const Hero = () => {
  const features = [
    {
      icon: Truck,
      title: 'Быстрая доставка',
      description: 'По всей России'
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: '2 года гарантии'
    },
    {
      icon: Clock,
      title: 'Поддержка 24/7',
      description: 'Всегда на связи'
    }
  ]

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900" />
      
      {/* Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-10 w-32 h-32 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 blur-3xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 left-10 w-40 h-40 bg-accent-200 dark:bg-accent-800 rounded-full opacity-20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-accent-100 dark:bg-accent-900 text-accent-800 dark:text-accent-200 px-4 py-2 rounded-full text-sm font-medium"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>Лучшие цены на рынке</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl lg:text-6xl font-display font-bold leading-tight"
            >
              <span className="text-secondary-900 dark:text-white">
                Бытовая техника{' '}
              </span>
              <span className="text-gradient">
                для вашего дома
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed"
            >
              Широкий выбор качественной бытовой техники от ведущих производителей. 
              Надежность, качество и доступные цены в одном месте.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/catalog" className="btn-primary inline-flex items-center space-x-2 group">
                <span>Перейти в каталог</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link href="/about" className="btn-secondary">
                Узнать больше
              </Link>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-500 dark:text-secondary-400 text-xs">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Main Image Placeholder */}
              <div className="relative w-full h-96 lg:h-[500px] bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900 dark:to-accent-900 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-200/50 to-accent-200/50 dark:from-primary-800/50 dark:to-accent-800/50" />
                
                {/* Floating Product Cards */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-10 left-10 w-24 h-32 bg-white dark:bg-secondary-800 rounded-xl shadow-large p-3"
                >
                  <div className="w-full h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mb-2" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-3/4 mb-1" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-1/2" />
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, -2, 0]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-10 right-10 w-28 h-36 bg-white dark:bg-secondary-800 rounded-xl shadow-large p-3"
                >
                  <div className="w-full h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-lg mb-2" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-4/5 mb-1" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-2/3" />
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 3, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-40 bg-white dark:bg-secondary-800 rounded-xl shadow-large p-4"
                >
                  <div className="w-full h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg mb-3" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-full mb-1" />
                  <div className="h-2 bg-secondary-200 dark:bg-secondary-600 rounded w-3/4" />
                </motion.div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-200/30 to-accent-200/30 dark:from-primary-800/30 dark:to-accent-800/30 rounded-3xl transform rotate-3 scale-105 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
