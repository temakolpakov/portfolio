export type Project = {
  slug: string;
  name: string;
  brief: string;
  summary: string;
  features: string[];
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "casher",
    name: "Интернет-магазин Casher",
    brief: "Бекенд для интернет-магазина одежды cashercollection.com",
    summary: "Сайт для бренда одежды CASHER",
    features: [
      "Продажа товаров бренда",
      "Полноценная админ-панель",
      "Глубокая интеграция с системами МойСклад, СДЭК, Почта Росии, AMOCRM",
    ],
    cover: "/images/casher_title.svg",
    coverAlt: "Логотип интернет-магазина Casher",
    gallery: [{ src: "/images/casher_title.svg", alt: "Логотип интернет-магазина Casher" }],
  },
  {
    slug: "volleyball",
    name: "Запись на волейбол",
    brief: "Бот, для записи на игру в волейбол",
    summary: "Удобная и быстрая запись на волейбольные тренировки.",
    features: [
      "Запись на тренировки",
      "Оплата тренировок",
      "Просмотр расписания тренировок",
      "Просмотр своих записей",
      "Отмена записи",
    ],
    cover: "/images/volleyball_title.jpg",
    coverAlt: "Обложка бота записи на волейбол",
    gallery: [
      { src: "/images/volleyball_title.jpg", alt: "Обложка бота записи на волейбол" },
      { src: "/images/volleyball_1.PNG", alt: "Экран бота: подтверждение записи на игру" },
      { src: "/images/volleyball_2.PNG", alt: "Экран бота: список созданных игр" },
    ],
  },
  {
    slug: "krok",
    name: "ИТ-каникулы с КРОК",
    brief: "Бот, для получения купонов",
    summary: "Бот для розыгрыша, получения купонов и скидок на мероприятии КРОК",
    features: ["Розыгрыш промокодов", "Запись на спартакиаду", "Информация о мероприятии"],
    cover: "/images/krok_title.jpg",
    coverAlt: "Обложка бота ИТ-каникулы с КРОК",
    gallery: [{ src: "/images/krok_title.jpg", alt: "Обложка бота ИТ-каникулы с КРОК" }],
  },
  {
    slug: "dreamers",
    name: "Web3 проект Dreamers",
    brief: "Социальное казино Dreamers",
    summary: "Web3 платформа геймификации Dreamers с более чем 200к аудиторией",
    features: ["Геймификация действий пользователей", "Раскрутка новых продуктов"],
    cover: "/images/dreamers_title.jpeg",
    coverAlt: "Обложка проекта Dreamers",
    gallery: [{ src: "/images/dreamers_title.jpeg", alt: "Обложка проекта Dreamers" }],
  },
  {
    slug: "sber",
    name: "Система поощрения сотрудников СБЕР",
    brief: "Система поощрения сотрудников",
    summary: "Сплочение рабочего коллектива.",
    features: [
      "Просмотр новостей компании",
      "Поощрение сотрудников за активность и достижения",
      "Просмотр своих достижений",
      "Рейтинг сотрудников",
    ],
    cover: "/images/sber_title.jpg",
    coverAlt: "Обложка системы поощрения сотрудников СБЕР",
    gallery: [{ src: "/images/sber_title.jpg", alt: "Обложка системы поощрения сотрудников СБЕР" }],
  },
  {
    slug: "mts",
    name: "Новогодний проект для МТС",
    brief: "Бекенд, для проекта МТС",
    summary: "Поздравление детей с новым годом.",
    features: ["Именные поздравления", "Просмотр своего поздравления"],
    cover: "/images/mts_title.png",
    coverAlt: "Обложка новогоднего проекта для МТС",
    gallery: [{ src: "/images/mts_title.png", alt: "Обложка новогоднего проекта для МТС" }],
  },
  {
    slug: "2x2",
    name: "Проект для мультсериала 2x2",
    brief: "Бот, для проекта 2x2",
    summary: "Проект для мультсериала 2x2.",
    features: [
      "Развлекательные тесты",
      "Просмотр рейтинга",
      "Просмотр своих результатов",
      "Повышение вовлеченности пользователей",
    ],
    cover: "/images/2x2_title.jpg",
    coverAlt: "Обложка проекта для мультсериала 2x2",
    gallery: [{ src: "/images/2x2_title.jpg", alt: "Обложка проекта для мультсериала 2x2" }],
  },
  {
    slug: "astrology",
    name: "Астрологические услуги",
    brief: "Бот, для получения астрологических услуг",
    summary: "Астрологические услуги.",
    features: [
      "Задать вопрос астрологу лично",
      "Создание натальную карту",
      "Проверка совместимости",
      "Гороскоп на код",
    ],
    cover: "/images/astrology_title.jpg",
    coverAlt: "Обложка бота астрологических услуг",
    gallery: [{ src: "/images/astrology_title.jpg", alt: "Обложка бота астрологических услуг" }],
  },
  {
    slug: "lina-dianova",
    name: "Телеграм-канал Лины Диановой",
    brief: "Бот, для доступа в канал",
    summary: "Покупка доступа в канал блогера.",
    features: ["Оплата доступа", "Просмотр контента", "Просмотр своих покупок", "Рассылки"],
    cover: "/images/linadianova_title.jpg",
    coverAlt: "Обложка бота доступа в канал Лины Диановой",
    gallery: [
      { src: "/images/linadianova_title.jpg", alt: "Обложка бота доступа в канал Лины Диановой" },
    ],
  },
  {
    slug: "staff-tests",
    name: "Система оценки знаний сотрудников",
    brief: "Система оценки знаний сотрудников",
    summary: "Оценка знаний сотрудников риелтерской компании.",
    features: ["Прохождение тестов", "Просмотр своих результатов", "Повышение квалификации"],
    cover: "/images/tests_title.jpg",
    coverAlt: "Обложка системы оценки знаний сотрудников",
    gallery: [{ src: "/images/tests_title.jpg", alt: "Обложка системы оценки знаний сотрудников" }],
  },
  {
    slug: "flowers",
    name: "Покупка цветов",
    brief: "Бот, для покупки цветов",
    summary: "Покупка и доставка цветов.",
    features: [
      "Просмотр каталога",
      "Оплата заказа",
      "Просмотр своих заказов",
      "Отслеживание заказа",
    ],
    cover: "/images/tgflower_title.jpg",
    coverAlt: "Обложка бота покупки цветов",
    gallery: [{ src: "/images/tgflower_title.jpg", alt: "Обложка бота покупки цветов" }],
  },
  {
    slug: "civil",
    name: "Бронирование столов в ресторане",
    brief: "Бот, для бронирования столов",
    summary: "Бронирование столиков в ресторане.",
    features: [
      "Просмотр свободных столиков",
      "Бронирование столика",
      "Просмотр своих бронирований",
      "Отмена бронирования",
      "Выбор конкретного столика",
    ],
    cover: "/images/civil_title.jpg",
    coverAlt: "Обложка бота бронирования столов Civil",
    gallery: [{ src: "/images/civil_title.jpg", alt: "Обложка бота бронирования столов Civil" }],
  },
  {
    slug: "diets",
    name: "Подбор рациона питания",
    brief: "Бот, для подбора рациона",
    summary: "Подбор оптимального рациона питания.",
    features: [
      "Подбор индивидуального рациона питания",
      "Просмотр своего рациона",
      "Простые рецепты на каждый день",
    ],
    cover: "/images/diets_title.jpg",
    coverAlt: "Обложка бота подбора рациона питания",
    gallery: [{ src: "/images/diets_title.jpg", alt: "Обложка бота подбора рациона питания" }],
  },
  {
    slug: "schedule",
    name: "Расписание",
    brief: "Бот, для получения расписания",
    summary: "Удобный формат просмотра расписания в университете.",
    features: ["Просмотр расписания", "Уведомления об изменения", "Напоминание о занятиях"],
    cover: "/images/nstu_title.png",
    coverAlt: "Обложка бота расписания",
    gallery: [{ src: "/images/nstu_title.png", alt: "Обложка бота расписания" }],
  },
  {
    slug: "content-panel",
    name: "Веб-панель для управления контентом",
    brief: "Веб-панель, для удобного управления контентом",
    summary: "Удобный способ управления контентом.",
    features: [
      "Просмотр статистики",
      "Управление контентом",
      "Просмотр пользователей",
      "Просмотр контента",
    ],
    cover: "/images/admin_title.png",
    coverAlt: "Обложка веб-панели управления контентом",
    gallery: [{ src: "/images/admin_title.png", alt: "Обложка веб-панели управления контентом" }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectKind(project: Project): string {
  const brief = project.brief.toLowerCase();
  if (brief.includes("панел")) {
    return "Админ-панель";
  }
  if (brief.includes("бекенд")) {
    return "Бекенд";
  }
  if (brief.includes("бот")) {
    return "Бот";
  }
  return "Система";
}

export function nearbyLabel(project: Project): string {
  const kind = projectKind(project);
  if (kind === "Бот") {
    return "Другие боты";
  }
  if (kind === "Бекенд") {
    return "Другие бекенд-проекты";
  }
  if (kind === "Админ-панель") {
    return "Другие панели";
  }
  return "Другие системы";
}

export function nearestProjects(slug: string, count = 3): Project[] {
  const current = getProject(slug);
  if (!current) {
    return [];
  }
  const kind = projectKind(current);
  return projects.filter((project) => project.slug !== slug && projectKind(project) === kind).slice(0, count);
}

export function projectShots(project: Project): { src: string; alt: string }[] {
  return project.gallery.filter((image) => image.src.endsWith(".PNG"));
}
