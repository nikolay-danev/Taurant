export const PAGES = [
  { id: 'cover', type: 'cover' },

  {
    id: 'hot-soft',
    type: 'content',
    eyebrow: 'Топли напитки & безалкохолни',
    title: 'Напитки',
    columns: [
      {
        label: 'Hot Drinks',
        items: [
          { name: 'Еспресо', en: 'Espresso' },
          { name: 'Капучино', en: 'Cappuccino' },
          { name: 'Фрапе', en: 'Frappé' },
          { name: 'Чай', en: 'Tea' },
          { name: 'Горещ шоколад', en: 'Hot Chocolate' },
        ],
      },
      {
        label: 'Soft Drinks',
        items: [
          { name: 'Coca-Cola' },
          { name: 'Coca-Cola Ken' },
          { name: 'Sprite' },
          { name: 'Fanta' },
          { name: 'Швепс', en: 'Schweppes' },
          { name: 'Сок Cappy' },
          { name: "Сок Queen's" },
          { name: 'Nestea студен чай' },
          { name: 'Сок BBB' },
          { name: 'Hell Energy Drink' },
          { name: 'Вода Банкя 500 мл' },
          { name: 'Вода Банкя 1.5 л' },
          { name: 'Вода Велинград 500 мл' },
          { name: 'Вода Велинград 1.5 л' },
        ],
      },
    ],
  },

  {
    id: 'spirits',
    type: 'content',
    eyebrow: 'Спиртни напитки · 100 мл',
    title: 'Алкохол',
    columns: [
      {
        groups: [
          {
            label: 'Ракия · Brandy',
            items: [
              { name: 'Бургаска Мускатова' },
              { name: 'Поморийска' },
              { name: 'Бургас 63' },
              { name: 'Яболска Гроздова' },
            ],
          },
          {
            label: 'Уиски · Whiskey',
            items: [
              { name: 'Johnnie Walker' },
              { name: "Jack Daniel's" },
              { name: 'Jim Beam' },
              { name: 'Bushmills' },
              { name: 'Jameson' },
              { name: 'J&B' },
              { name: 'The Famous Grouse' },
              { name: "Grant's" },
            ],
          },
        ],
      },
      {
        groups: [
          {
            label: 'Водка · Vodka',
            items: [
              { name: 'Savoy' }, { name: 'Zytnia' }, { name: 'Absolut' },
              { name: 'Barska' }, { name: 'Russian Standard' }, { name: 'Smirnoff' },
            ],
          },
          { label: 'Джин · Gin', items: [{ name: 'Savoy' }, { name: 'Beefeater' }] },
          { label: 'Коняк · Cognac', items: [{ name: 'Metaxa' }, { name: 'Слънчев бряг' }] },
          {
            label: 'Анасонови',
            items: [
              { name: 'Ouzo Plomari' }, { name: 'Мастика Пещера' },
              { name: 'Pernod' }, { name: 'Ricard' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'beer-wine',
    type: 'content',
    eyebrow: 'Ликьори · Вино · Бира',
    title: 'Напитки II',
    columns: [
      {
        groups: [
          { label: 'Ликьор · Liqueur', items: [{ name: 'Baileys' }, { name: 'Мента Пещера' }] },
          {
            label: 'Вино · Wine · 250 мл',
            items: [
              { name: 'Бяло вино', en: 'White Wine' },
              { name: 'Розе', en: 'Rosé' },
              { name: 'Червено вино', en: 'Red Wine' },
            ],
          },
        ],
      },
      {
        label: 'Бира · Beer',
        items: [
          { name: 'Пиринско' }, { name: 'Шуменско' }, { name: 'Младо пиво' },
          { name: 'Наливна бира', en: 'Draft Beer' },
          { name: 'Tuborg' }, { name: 'Carlsberg' }, { name: 'Corona' }, { name: 'Somersby' },
        ],
      },
    ],
  },

  {
    id: 'soups-salads',
    type: 'content',
    eyebrow: 'Първи ястия & свежи салати',
    title: 'Супи & Салати',
    columns: [
      {
        label: 'Супи · Soups',
        items: [
          { name: 'Шкембе чорба', en: 'Tripe Soup' },
          { name: 'Пилешка супа', en: 'Chicken Soup' },
          { name: 'Топчета', en: 'Meatball Soup' },
          { name: 'Боб с наденица', en: 'Bean with Sausage' },
        ],
      },
      {
        label: 'Салати · Salads',
        items: [
          { name: 'Шопска салата', en: 'Shopska Salad', weight: '300 г' },
          { name: 'Овчарска салата', en: 'Shepherd Salad', weight: '400 г' },
          { name: 'Редена салата', en: 'Chopped Salad', weight: '300 г' },
          { name: 'Зелева салата', en: 'Cabbage Salad', weight: '250 г' },
        ],
      },
    ],
  },

  {
    id: 'grill',
    type: 'content',
    eyebrow: 'На жаравата',
    title: 'Скара',
    columns: [
      {
        label: 'Скара · Grill',
        items: [
          { name: 'Кюфтета', en: 'Meat Balls', weight: '80 г', photo: null },
          { name: 'Кебапчета', en: 'Kebapche', weight: '80 г', photo: null },
          { name: 'Пилешка пържола', en: 'Chicken Steak', weight: '200 г', photo: null },
          { name: 'Свинска пържола', en: 'Pork Steak', weight: '250 г', photo: null },
          { name: 'Карначе', en: 'Karnache', weight: '200 г', photo: null },
          { name: 'Плескавица', en: 'Pleskavitsa', weight: '200 г', photo: null },
          { name: 'Свинско шишче', en: 'Pork Skewer', weight: '200 г', photo: null },
        ],
      },
    ],
    photoItems: true,
  },

  {
    id: 'quick-desserts',
    type: 'content',
    eyebrow: 'Бързи ястия · Гарнитури · Десерти',
    title: 'Ястия & Десерти',
    columns: [
      {
        groups: [
          {
            label: 'Бързи ястия',
            photoItems: true,
            items: [
              { name: 'Омлет', en: 'Сирене, кашкавал, гъби, шунка', weight: '200 г', photo: null },
              { name: 'Паниран кашкавал', weight: '200 г', photo: null },
              { name: 'Панирани пилешки хапки', weight: '200 г', photo: null },
              { name: 'Панирана бяла риба', weight: '200 г', photo: null },
              { name: 'Панирано сирене', weight: '200 г', photo: null },
              { name: 'Панирано топени сирене', weight: '200 г', photo: null },
              { name: 'Паниран език', weight: '200 г', photo: null },
              { name: 'Шницел', weight: '200 г', photo: null },
              { name: 'Пържени картофи', weight: '300 г', photo: null },
              { name: 'Пържени картофи със сирене', weight: '350 г', photo: null },
              { name: 'Пилешки крилца', weight: '250 г', photo: null },
            ],
          },
        ],
      },
      {
        groups: [
          {
            label: 'Гарнитури · Sides',
            items: [
              { name: 'Домати' }, { name: 'Краставици' },
              { name: 'Зеле' }, { name: 'Пържени картофи' },
            ],
          },
          {
            label: 'Десерти · Desserts',
            items: [
              { name: 'Крем карамел', en: 'Crème Caramel' },
              { name: 'Макарони на фурна', en: 'Baked Macaroni' },
              { name: 'Мляко с ориз', en: 'Rice Pudding' },
            ],
          },
        ],
      },
    ],
  },

  { id: 'back', type: 'back' },
]
