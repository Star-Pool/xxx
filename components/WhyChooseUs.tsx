"use client"

import { motion } from 'framer-motion'
import { 
  Truck, 
  Shield, 
  Clock, 
  Star, 
  CreditCard, 
  Headphones,
  CheckCircle,
  Zap
} from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    {
      icon: Truck,
      title: 'Быстрая доставка',
      description: 'Доставляем по всей России в течение 1-3 дней. Бесплатная доставка при заказе от 5000 ₽',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      darkBgColor: 'from-blue-900/20 to-blue-800/20'
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Все товары имеют официальную гарантию производителя от 1 до 3 лет',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      darkBgColor: 'from-green-900/20 to-green-800/20'
    },
    {
      icon: Clock,
      title: 'Поддержка 24/7',
      description: 'Наши специалисты готовы помочь вам в любое время суток',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      darkBgColor: 'from-purple-900/20 to-purple-800/20'
    },
    {
      icon: Star,
      title: 'Лучшие цены',
      description: 'Регулярные акции и скидки. Гарантируем самые низкие цены на рынке',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'from-yellow-50 to-yellow-100',
      darkBgColor: 'from-yellow-900/20 to-yellow-800/20'
    },
    {
      icon: CreditCard,
      title: 'Удобная оплата',
      description: 'Принимаем все популярные способы оплаты. Возможность покупки в кредит',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'from-indigo-50 to-indigo-100',
      darkBgColor: 'from-indigo-900/20 to-indigo-800/20'
    },
    {
      icon: Headphones,
      title: 'Профессиональная консультация',
      description: 'Поможем выбрать подходящую технику под ваши потребности и бюджет',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100',
      darkBgColor: 'from-pink-900/20 to-pink-800/20'
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Довольных клиентов' },
    { number: '15,000+', label: 'Товаров в каталоге' },
    { number: '99.8%', label: 'Положительных отзывов' },
    { number: '24/7', label: 'Поддержка клиентов' }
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
            Почему выбирают нас
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Мы предлагаем не только качественные товары, но и отличный сервис
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="card h-full p-6 text-center group-hover:shadow-large transition-all duration-300">
                {/* Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.bgColor} dark:${feature.darkBgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-10 h-10 text-gradient bg-gradient-to-r ${feature.color} bg-clip-text`} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-display font-bold text-secondary-900 dark:text-white mb-4">
              Наши достижения
            </h3>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              Цифры говорят сами за себя
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-display font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <p className="text-secondary-600 dark:text-secondary-400 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-accent-100 dark:bg-accent-900 text-accent-800 dark:text-accent-200 px-6 py-3 rounded-full text-lg font-medium mb-8">
            <CheckCircle className="w-6 h-6" />
            <span>Дополнительные преимущества</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start space-x-3">
              <Zap className="w-6 h-6 text-accent-500 mt-1 flex-shrink-0" />
              <div className="text-left">
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                  Быстрая обработка заказов
                </h4>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                  Обрабатываем заказы в течение 1 часа в рабочее время
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Shield className="w-6 h-6 text-accent-500 mt-1 flex-shrink-0" />
              <div className="text-left">
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                  Безопасные покупки
                </h4>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                  Защищенные платежи и конфиденциальность данных
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Truck className="w-6 h-6 text-accent-500 mt-1 flex-shrink-0" />
              <div className="text-left">
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                  Отслеживание доставки
                </h4>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                  SMS-уведомления о статусе заказа и доставки
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs
