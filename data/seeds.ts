export const seedProducts = [
  {
    id: 1,
    title: 'UltraVolt X12 Pro',
    category: 'Смартфоны',
    brand: 'VoltTech',
    price: 389990,
    rating: 4.8,
    status: 'Хит',
    cover: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80',
    description: 'Флагманский смартфон с OLED-дисплеем 120 Гц, тройной камерой и быстрой зарядкой 65 Вт.'
  },
  {
    id: 2,
    title: 'CircuitBook Air 14',
    category: 'Ноутбуки',
    brand: 'Circuit',
    price: 549990,
    rating: 4.7,
    status: 'Новинка',
    cover: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
    description: 'Лёгкий ультрабук на 14 дюймов с автономностью до 18 часов и металлическим корпусом.'
  },
  {
    id: 3,
    title: 'PulseBuds Pro ANC',
    category: 'Аудио',
    brand: 'Pulse',
    price: 64990,
    rating: 4.6,
    status: 'Хит',
    cover: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80',
    description: 'Беспроводные наушники с активным шумоподавлением и до 30 часов работы с кейсом.'
  },
  {
    id: 4,
    title: 'NodeWatch Fit 3',
    category: 'Умные часы',
    brand: 'Node',
    price: 89990,
    rating: 4.5,
    status: 'Новинка',
    cover: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=80',
    description: 'Умные часы с отслеживанием здоровья, GPS и защитой от воды до 5 атмосфер.'
  },
  {
    id: 5,
    title: 'GridView 27" 4K',
    category: 'Мониторы',
    brand: 'GridLine',
    price: 219990,
    rating: 4.4,
    status: 'Скидка',
    cover: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80',
    description: 'IPS-монитор 27 дюймов с разрешением 4K, частотой 144 Гц и поддержкой HDR400.'
  },
  {
    id: 6,
    title: 'AmberCam Action 5',
    category: 'Фото и видео',
    brand: 'Amber',
    price: 134990,
    rating: 4.6,
    status: 'Хит',
    cover: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
    description: 'Экшн-камера 5.3K со стабилизацией и защитным корпусом для съёмки под водой.'
  },
  {
    id: 7,
    title: 'SchemaKey Mechanic 87',
    category: 'Аксессуары',
    brand: 'Schema',
    price: 39990,
    rating: 4.7,
    status: 'Новинка',
    cover: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80',
    description: 'Механическая клавиатура с RGB-подсветкой и горячей заменой переключателей.'
  },
  {
    id: 8,
    title: 'VoltDrive Portable 2TB',
    category: 'Аксессуары',
    brand: 'VoltTech',
    price: 54990,
    rating: 4.5,
    status: 'Скидка',
    cover: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1200&q=80',
    description: 'Портативный SSD-накопитель на 2 ТБ со скоростью чтения до 1050 МБ/с.'
  }
]

export const seedReviews = [
  {
    id: 101,
    title: 'Сравнили пять флагманских смартфонов 2026 года по автономности',
    category: 'Сравнение',
    author: 'Редакция VoltBoard',
    date: '2026-06-15',
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Тестировали в одинаковых условиях: яркий экран, навигация и фоновая музыка целый день.'
  },
  {
    id: 102,
    title: 'Обзор CircuitBook Air 14: тихий ультрабук для дома и офиса',
    category: 'Обзор',
    author: 'Марат Волков',
    date: '2026-06-12',
    status: 'Draft',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Разбираем сборку, тепловой режим под нагрузкой и реальное время работы от батареи.'
  },
  {
    id: 103,
    title: 'ТОП-5 наушников с шумоподавлением до 70 000 тенге',
    category: 'Подборка',
    author: 'Айгерим Сатова',
    date: '2026-06-09',
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Подобрали модели с лучшим балансом цены, шумоподавления и качества звука.'
  }
]

export const seedCategories = [
  { id: 1, name: 'Смартфоны', color: '#38bdf8', items: 34 },
  { id: 2, name: 'Ноутбуки', color: '#fb923c', items: 21 },
  { id: 3, name: 'Аудио', color: '#4ade80', items: 27 },
  { id: 4, name: 'Аксессуары', color: '#facc15', items: 42 }
]

export const seedUsers = [
  { id: 1, name: 'Бобур Каримов', role: 'Менеджер каталога', email: 'admin@voltboard.local', active: true },
  { id: 2, name: 'Айгерим Сатова', role: 'Контент-менеджер', email: 'aigerim@voltboard.local', active: true },
  { id: 3, name: 'Марат Волков', role: 'Аналитик продаж', email: 'marat@voltboard.local', active: false }
]
