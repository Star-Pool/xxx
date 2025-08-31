"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Bell, Gift, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('Пожалуйста, введите email адрес')
      return
    }

    if (!email.includes('@')) {
      toast.error('Пожалуйста, введите корректный email адрес')
      return
    }

    // Здесь будет логика отправки email
    toast.success('Спасибо за подписку! Вы будете получать уведомления о новых акциях и скидках.')
    setIsSubscribed(true)
    setEmail('')
  }

  const benefits = [
    {
      icon: Bell,
      title: 'Уведомления о скидках',
      description: 'Первыми узнавайте о распродажах и специальных предложениях'
    },
    {
      icon: Gift,
      title: 'Эксклюзивные предложения',
      description: 'Получайте доступ к закрытым акциям только для подписчиков'
    },
    {
      icon: Mail,
      title: 'Полезные советы',
      description: 'Узнавайте о новинках техники и полезных функциях'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-800" />
      
      {/* Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 30, 0],
          rotate: [0, -10, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 left-10 w-60 h-60 bg-white/5 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
              <Bell className="w-4 h-4" />
              <span>Подписка на новости</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
              Будьте в курсе{' '}
              <span className="text-accent-300">
                лучших предложений
              </span>
            </h2>

            <p className="text-xl text-primary-100 leading-relaxed">
              Подпишитесь на нашу рассылку и получайте первыми информацию о новых товарах, 
              акциях и специальных предложениях. Никакого спама, только полезная информация.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-primary-100 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Newsletter Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              {!isSubscribed ? (
                <>
                  <h3 className="text-2xl font-display font-bold text-white mb-6 text-center">
                    Подписаться на рассылку
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email адрес
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Введите ваш email"
                          className="w-full px-4 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-primary-200 focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                        />
                        <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-200" />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-accent-500 hover:bg-accent-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2"
                    >
                      <span>Подписаться</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>

                  <p className="text-primary-200 text-sm text-center mt-4">
                    Отписывайтесь в любое время. Мы уважаем вашу конфиденциальность.
                  </p>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    Спасибо за подписку!
                  </h3>
                  <p className="text-primary-200">
                    Теперь вы будете получать уведомления о лучших предложениях
                  </p>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">15,000+</div>
                <div className="text-primary-200 text-sm">Подписчиков</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">99%</div>
                <div className="text-primary-200 text-sm">Довольных</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-primary-200 text-sm">Поддержка</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
