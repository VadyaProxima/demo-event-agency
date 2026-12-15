/**
 * Demo content structured for future CMS (Strapi/Next.js).
 * All data is fictional for demonstration purposes.
 */
window.SITE_DATA = {
  brand: {
    name: "1987 Masters",
    short: "1987",
    tagline: "Создаём события для безупречного опыта",
    phone: "+7 (495) 120-87-87",
    email: "hello@1987masters.ru",
    address: "Москва, ул. Нижняя Сыромятническая, 10с3",
    socials: [
      { label: "Telegram", href: "#" },
      { label: "VK", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" }
    ]
  },

  services: [
    {
      id: "weddings",
      title: "Свадьбы",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
      short: "От камерных церемоний до масштабных торжеств с полной режиссурой дня.",
      description:
        "Проектируем свадьбу как целостный опыт: концепция, площадка, сценарий, подрядчики и контроль в день события. Работаем с бюджетом от камерных форматов до премиальных торжеств.",
      includes: [
        "Концепция и визуальный стиль",
        "Подбор площадки и подрядчиков",
        "Сценарий дня и тайминг",
        "Декор, свет и техническое сопровождение",
        "Координация в день мероприятия"
      ]
    },
    {
      id: "corporate",
      title: "Корпоративы",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
      short: "Тимбилдинги, презентации продуктов, юбилеи компаний и деловые форумы.",
      description:
        "Собираем корпоративные события, которые усиливают бренд и вовлекают аудиторию: от деловых конференций до ярких after-party с шоу-программой.",
      includes: [
        "Бриф и креативная концепция",
        "Площадка, логистика и кейтеринг",
        "Сцена, свет, звук и медиа",
        "Ведущие и артисты",
        "Брендинг и фото/видеосъёмка"
      ]
    },
    {
      id: "birthdays",
      title: "Дни рождения",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=80",
      short: "Персональные праздники с характером — от домашних форматов до клубных вечеринок.",
      description:
        "Делаем дни рождения, которые запоминаются деталями: атмосфера, программа, неожиданные моменты и безупречная организация без стресса для именинника.",
      includes: [
        "Идея и moodboard",
        "Локация и зонирование",
        "Декор и фотозоны",
        "Развлекательная программа",
        "Техническое обеспечение"
      ]
    },
    {
      id: "festivals",
      title: "Фестивали",
      image: "assets/images/pulse-open-air.jpg",
      short: "Музыкальные, городские и брендовые фестивали с полной production-командой.",
      description:
        "Берём на себя production крупных open-air и indoor-фестивалей: сцена, безопасность, артисты, навигация гостей и операционный контроль площадки.",
      includes: [
        "Планировка площадки",
        "Сценические конструкции",
        "Свет, звук, экраны",
        "Операционный менеджмент",
        "Работа с артистами и подрядчиками"
      ]
    },
    {
      id: "private",
      title: "Частные мероприятия",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80",
      short: "Закрытые ужины, юбилеи, презентации для узкого круга.",
      description:
        "Организуем приватные события с акцентом на атмосферу и сервис: от камерных ужинов до закрытых показов и клубных вечеров.",
      includes: [
        "Персональная концепция",
        "Подбор локации",
        "Гастрономия и сервис",
        "Акустика и освещение",
        "Дискретная координация"
      ]
    },
    {
      id: "custom",
      title: "Индивидуальные проекты",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
      short: "Нестандартные форматы под задачу бренда или частного клиента.",
      description:
        "Если задача выходит за рамки классических форматов — собираем команду под проект: креатив, техника, логистика и реализация «под ключ».",
      includes: [
        "Исследование и стратегия",
        "Креатив и режиссура",
        "Технический production",
        "Управление бюджетом",
        "Постпродакшн и отчётность"
      ]
    }
  ],

  cases: [
    {
      id: "aurora-gala",
      title: "Aurora Gala Night",
      category: "corporate",
      categoryLabel: "Корпоратив",
      year: "2025",
      location: "Москва",
      cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Годовой гала-вечер технологической компании на 650 гостей.",
      concept:
        "Концепция «северное сияние» объединила холодную световую палитру, кинетические инсталляции и сценическое шоу. Мы спроектировали маршрут гостя от welcome-зоны до afterparty и синхронизировали свет, контент и тайминг выступлений."
    },
    {
      id: "garden-vow",
      title: "Garden Vow",
      category: "weddings",
      categoryLabel: "Свадьба",
      year: "2025",
      location: "Подмосковье",
      cover: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Садовая церемония и вечерний ужин на 120 гостей.",
      concept:
        "Натуральные материалы, мягкий свет и флористика в пастельных тонах. Техническая часть осталась незаметной: беспроводной звук, скрытые источники света и точный сценарий переходов."
    },
    {
      id: "pulse-open-air",
      title: "PULSE Open Air",
      category: "festivals",
      categoryLabel: "Фестиваль",
      year: "2024",
      location: "Санкт-Петербург",
      cover: "assets/images/pulse-open-air.jpg",
      gallery: [
        "assets/images/pulse-open-air.jpg",
        "assets/images/pulse-open-air.jpg",
        "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Двухдневный open-air фестиваль электронной музыки.",
      concept:
        "Две сцены, LED-контент, зонирование rest/dance и единый визуальный язык навигации. Команда 1987 Masters вела technical production и операционный контроль площадки."
    },
    {
      id: "thirty-six",
      title: "Thirty Six",
      category: "birthdays",
      categoryLabel: "День рождения",
      year: "2025",
      location: "Москва",
      cover: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Закрытая вечеринка в индустриальном лофте на 90 гостей.",
      concept:
        "Контраст бетона и тёплого акцентного света, live DJ-сет, иммерсивные фотозоны и кастомный бар-меню. Гость ощущал праздник как кинематографический эпизод."
    },
    {
      id: "atelier-dinner",
      title: "Atelier Dinner",
      category: "private",
      categoryLabel: "Частное",
      year: "2024",
      location: "Москва",
      cover: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Камерный ужин-превью fashion-бренда на 40 гостей.",
      concept:
        "Минималистичная сервировка, точечный свет и акустический live-сет. Задача — создать ощущение закрытого ателье, где продукт раскрывается через атмосферу."
    },
    {
      id: "north-summit",
      title: "North Summit",
      category: "corporate",
      categoryLabel: "Корпоратив",
      year: "2024",
      location: "Сочи",
      cover: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1400&q=80"
      ],
      short: "Деловая конференция и вечерняя программа для 400 участников.",
      concept:
        "Строгая дневная сцена с трансляцией на экраны и вечерняя трансформация зала: цвет, свет и саундскейп сменились под формат networking afterparty."
    }
  ],

  equipment: [
    {
      id: "line-array-r12",
      name: "Line Array R12",
      category: "sound",
      categoryLabel: "Звук",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
      description: "Компактный line array для площадок до 1500 гостей. Чистый вокал и запас по громкости.",
      price: "от 45 000 ₽ / сутки"
    },
    {
      id: "dj-monitor-set",
      name: "DJ Monitor Set Pro",
      category: "sound",
      categoryLabel: "Звук",
      image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&w=1200&q=80",
      description: "Комплект мониторов и микшерного пульта для DJ и live-сетов.",
      price: "от 18 000 ₽ / сутки"
    },
    {
      id: "moving-head-pack",
      name: "Moving Head Pack 12",
      category: "light",
      categoryLabel: "Свет",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
      description: "12 приборов с управлением через DMX. Подходит для концертов и гала-вечеров.",
      price: "от 32 000 ₽ / сутки"
    },
    {
      id: "led-wash-kit",
      name: "LED Wash Atmosphere",
      category: "light",
      categoryLabel: "Свет",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
      description: "Набор LED wash для архитектурной и атмосферической подсветки зала.",
      price: "от 14 000 ₽ / сутки"
    },
    {
      id: "stage-deck-6x4",
      name: "Сценический подиум 6×4",
      category: "stage",
      categoryLabel: "Сцена",
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80",
      description: "Модульная сцена с регулируемой высотой, ограждениями и лестницами.",
      price: "от 28 000 ₽ / сутки"
    },
    {
      id: "truss-system",
      name: "Ферменная конструкция T50",
      category: "stage",
      categoryLabel: "Сцена",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
      description: "Алюминиевые фермы для подвеса света, экранов и декора.",
      price: "от 22 000 ₽ / сутки"
    },
    {
      id: "led-wall-3x2",
      name: "LED-экран 3×2 м",
      category: "media",
      categoryLabel: "Медиа",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
      description: "Высокая яркость для indoor/outdoor. Пульт и медиасервер в комплекте.",
      price: "от 55 000 ₽ / сутки"
    },
    {
      id: "projector-4k",
      name: "Проектор 4K + экран",
      category: "media",
      categoryLabel: "Медиа",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
      description: "Комплект для презентаций и mapping-проекций на средних площадках.",
      price: "от 20 000 ₽ / сутки"
    },
    {
      id: "lounge-set",
      name: "Lounge-зона Velvet",
      category: "furniture",
      categoryLabel: "Мебель",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      description: "Диваны, кресла и столики для VIP и networking-зон.",
      price: "от 16 000 ₽ / сутки"
    },
    {
      id: "bar-counter",
      name: "Барная стойка Modular",
      category: "furniture",
      categoryLabel: "Мебель",
      image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
      description: "Модульный бар с подсветкой и местом под оборудование.",
      price: "от 12 000 ₽ / сутки"
    },
    {
      id: "haze-machine",
      name: "Генератор дыма HD",
      category: "extra",
      categoryLabel: "Дополнительно",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      description: "Плотный управляемый haze для концертного света и шоу-номеров.",
      price: "от 4 500 ₽ / сутки"
    },
    {
      id: "radio-kit",
      name: "Рации Team 12",
      category: "extra",
      categoryLabel: "Дополнительно",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
      description: "Комплект из 12 раций с гарнитурами для координации площадки.",
      price: "от 6 000 ₽ / сутки"
    }
  ],

  packages: [
    {
      id: "start",
      name: "Start",
      label: "Базовый",
      description: "Для камерных событий до 60 гостей, когда нужна чёткая организация без лишнего.",
      price: "от 180 000 ₽",
      featured: false,
      includes: [
        "Консультация и план мероприятия",
        "Координация в день события",
        "Базовый свет и звук",
        "Тайминг и чек-листы",
        "Подбор ключевых подрядчиков"
      ]
    },
    {
      id: "signature",
      name: "Signature",
      label: "Рекомендуем",
      description: "Оптимальный пакет для свадеб, корпоративов и дней рождения до 200 гостей.",
      price: "от 420 000 ₽",
      featured: true,
      includes: [
        "Креативная концепция и moodboard",
        "Полная координация проекта",
        "Свет, звук и сцена",
        "Декор и зонирование",
        "Ведущий / DJ по согласованию",
        "Фотосъёмка 6 часов"
      ]
    },
    {
      id: "grand",
      name: "Grand Production",
      label: "Премиум",
      description: "Масштабные события с шоу-элементами, медиаконтентом и расширенной командой.",
      price: "от 980 000 ₽",
      featured: false,
      includes: [
        "Режиссура и production management",
        "Сцена, LED, свет и спецэффекты",
        "Шоу-программа и артисты",
        "Брендинг площадки",
        "Фото и видеопродакшн",
        "Постсобытийный отчёт"
      ]
    }
  ],

  team: [
    {
      name: "Алексей Морозов",
      role: "Основатель / Creative Director",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Мария Соколова",
      role: "Head of Production",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Игорь Волков",
      role: "Technical Director",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Елена Ким",
      role: "Client Partner",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80"
    }
  ]
};
