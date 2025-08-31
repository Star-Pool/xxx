export const config = {
  // API Configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://b2b.i-t-p.pro',
    supplier: {
      login: process.env.NEXT_PUBLIC_SUPPLIER_LOGIN || '79936731412',
      password: process.env.NEXT_PUBLIC_SUPPLIER_PASSWORD || '6731412'
    }
  },

  // App Configuration
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || 'ТехноМаркет',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    description: 'Интернет-магазин бытовой техники и электроники'
  },

  // Features
  features: {
    darkMode: true,
    search: true,
    filters: true,
    wishlist: true,
    cart: true,
    reviews: true,
    newsletter: true
  },

  // Categories
  categories: [
    { id: 'smartphones', name: 'Смартфоны', icon: 'Smartphone' },
    { id: 'laptops', name: 'Ноутбуки', icon: 'Laptop' },
    { id: 'tvs', name: 'Телевизоры', icon: 'Tv' },
    { id: 'kitchen', name: 'Кухонная техника', icon: 'Home' },
    { id: 'washing', name: 'Стиральные машины', icon: 'WashingMachine' },
    { id: 'headphones', name: 'Наушники', icon: 'Headphones' },
    { id: 'cameras', name: 'Фотоаппараты', icon: 'Camera' },
    { id: 'gaming', name: 'Игровые консоли', icon: 'Gamepad2' },
    { id: 'monitors', name: 'Мониторы', icon: 'Monitor' },
    { id: 'printers', name: 'Принтеры', icon: 'Printer' },
    { id: 'routers', name: 'Wi-Fi роутеры', icon: 'Router' },
    { id: 'speakers', name: 'Колонки', icon: 'Speaker' }
  ],

  // Payment Methods
  paymentMethods: [
    { id: 'card', name: 'Банковская карта', icon: 'CreditCard' },
    { id: 'cash', name: 'Наличными при получении', icon: 'DollarSign' },
    { id: 'online', name: 'Онлайн оплата', icon: 'Globe' }
  ],

  // Delivery Options
  deliveryOptions: [
    { id: 'courier', name: 'Курьерская доставка', price: 500, time: '1-2 дня' },
    { id: 'pickup', name: 'Самовывоз', price: 0, time: 'В день заказа' },
    { id: 'post', name: 'Почта России', price: 300, time: '3-7 дней' }
  ]
}

export default config
