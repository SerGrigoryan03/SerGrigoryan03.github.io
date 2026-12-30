// Russian overrides for src/data/portfolio.js. Objects merge by key, arrays by index,
// and `projects` / `experience` by id. Anything omitted falls back to English.
export default {
  portfolio: {
    name: 'Сергей Григорян',
    firstName: 'Сергей',
    portrait: { alt: 'Сергей Григорян' },
    role: 'Backend-разработчик',
    summary: 'Создаю надёжные API и backend-сервисы на Node.js и TypeScript.',
    currentWork: 'Сейчас — Backend-разработчик в gHost Services LLC.',
    hero: {
      headline: 'Создаю системы',
      highlight: 'в основе отличных продуктов.',
      tagline: 'API, сервисы и данные. С вниманием к деталям.',
      primaryAction: { label: 'Мои проекты' },
      highlights: [
        { subtitle: 'Backend-разработка' },
        { subtitle: 'Опыт работы' },
        { title: '4 года', subtitle: 'API и сервисы' },
      ],
    },
    aboutHeadline: 'Backend-разработчик, создающий надёжные сервисы на Node.js.',
    about: 'Я backend-разработчик из Гюмри, Армения, с четырьмя годами опыта. Создаю те части продукта, которые пользователи редко видят, но на которые всегда полагаются: API, сервисы и данные за ними. В основном работаю с Node.js и TypeScript, использую NestJS, Express и Fastify вместе с PostgreSQL, MongoDB и Redis, а также разрабатываю Telegram-ботов. Мне важен понятный, предсказуемый код и системы, которые легко понять и развивать следующему разработчику. Сейчас учусь в Армянском государственном экономическом университете и продолжаю учиться каждый день.',
    location: 'Гюмри, Армения',
    education: [
      { institution: 'Армянский государственный экономический университет (АГЭУ)', qualification: 'Бакалавриат', period: '2025 — 2030 (ожидается)', status: 'Учусь сейчас' },
      { institution: 'Гюмрийский технологический центр (GTC)', qualification: 'Курс программирования' },
      {},
      { institution: 'Центр креативных технологий TUMO' },
    ],
    languages: ['Армянский — родной', 'Русский — свободно', 'Английский — A2+'],
  },
  navigation: [
    { label: 'Главная' },
    { label: 'Обо мне' },
    { label: 'Проекты' },
    { label: 'Навыки' },
    { label: 'Опыт' },
    { label: 'Сертификаты' },
    { label: 'Контакты' },
  ],
  skillGroups: [
    { title: 'Языки и среды выполнения' },
    { title: 'Backend-фреймворки' },
    { title: 'API и архитектура', items: ['RESTful API', 'gRPC', 'WebSockets', 'Микросервисная архитектура', 'OAuth 2.0', 'Безопасность API', 'Telegram-боты'] },
    { title: 'Базы данных и поиск' },
    { title: 'Облако и DevOps' },
    { title: 'Frontend' },
    { title: 'Инструменты', items: ['Git', 'GitHub', 'Jira', 'Postman', 'AI-ассистенты для разработки'] },
  ],
  experience: {
    'ghost-services': {
      role: 'Backend-разработчик',
      period: '2022 — настоящее время',
      description: 'Проектирую, разрабатываю и поддерживаю API и backend-сервисы на Node.js и TypeScript.',
    },
  },
  projects: {
    eswap: {
      category: 'SaaS-платформа',
      description: 'Система многоканального управления запасами и заказами, которая в реальном времени синхронизирует остатки, заказы и доставку между каналами продаж и складами.',
      highlights: [
        'Разработал backend-сервисы, синхронизирующие остатки и заказы между каналами продаж и складами.',
        'Создал REST API для управления запасами, заказами и каталогом.',
      ],
      logo: { alt: 'Логотип eSwap' },
    },
    bidygo: {
      category: 'E-commerce платформа',
      description: 'Платформа для покупок с идеей «Покупай с умом. Плати свою цену». Сейчас в разработке.',
      highlights: [
        'Разработал backend платформы, где покупатели сами предлагают цену.',
        'Создал REST API для товаров, предложений и аккаунтов продавцов.',
      ],
      logo: { alt: 'Логотип Bidygo' },
    },
    lavmama: {
      category: 'Мобильное приложение',
      description: 'Бесплатное армянское приложение для родителей с 20 000+ пользователей: сказки и подкасты на армянском, детские мероприятия в Ереване, каталог проверенных специалистов и скидки от партнёров.',
      highlights: [
        'Разработал backend-сервисы и API для приложений на iOS и Android.',
        'Обеспечил работу аудиосказок и подкастов, афиши мероприятий и каталогов специалистов.',
      ],
      logo: { alt: 'Логотип Lav Mama' },
    },
  },
};
