(() => {
  'use strict';

  const COLS = 12;
  const ROWS = 11;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const CASE_ASSETS = {
    uni: [
      'assets/uni/01.webp',
      'assets/uni/02.webp',
      'assets/uni/03.webp'
    ],
    cdm: [
      'assets/cdm/01.webp',
      'assets/cdm/02.webp'
    ],
    spot26: [
      'assets/spot26/01.webp',
      'assets/spot26/02.webp'
    ],
    spot25: [
      'assets/spot25/01.webp',
      'assets/spot25/02.webp'
    ],
    alice: [
      'assets/alice/01.webp',
      'assets/alice/02.webp',
      'assets/alice/03.webp'
    ]
  };

  // ------------------------------------------------------------------
  // ЧЕРНОВИК ГОЛОСА. Все строки ниже, помеченные VOICE, — имитация
  // интонации Полины, написанная до её собственных текстов. Заменяются
  // целиком, факты в них не добавлены.
  // ------------------------------------------------------------------
  const UI_EXTRA = {
    ru: {
      copyEmail: 'скопировать адрес', // VOICE
      copied: 'скопировано. жду письма :)', // VOICE
      zoom: 'ближе', // VOICE
      prevPhoto: 'Предыдущее фото',
      nextPhoto: 'Следующее фото',
      lightboxLabel: 'Просмотр фотографии'
    },
    en: {
      copyEmail: 'copy address', // VOICE
      copied: 'copied. looking forward to your email :)', // VOICE
      zoom: 'closer', // VOICE
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      lightboxLabel: 'Photo viewer'
    }
  };

  const SITE_DATA = {
    ru: {
      brand: 'Полина Воробьева',
      job: 'Креатив, Коммуникации, Бренд, Копирайтинг',
      edition: 'Портфолио / 2026',
      headline: '<span class="opening-line">профессионально ищу <span class="draft" aria-hidden="true"><span class="draft-word">правильные</span></span>нужные слова.</span><span class="closing-line">теперь ваша очередь&nbsp;:)</span>',
      puzzle: 'Филворд № 01',
      counter: 'Найдено',
      legend: 'Ищем:',
      nav: 'Разделы портфолио',
      foot: 'Полина Воробьева / Избранные работы',
      footRight: 'Слово за вами',
      close: 'назад к буквам', // VOICE
      drawerFooter: 'четыре слова обо мне. остальное — при встрече :)', // VOICE
      next: 'следующее слово', // VOICE
      bonusCount: (n) => `+${n} лишн${n === 1 ? 'ее' : 'их'}`, // VOICE
      // Пасхалки: слова из «Личности» и кейсов, спрятанные в «мусорных» буквах
      bonus: [
        { id: 'pug', word: 'МОПС', r: 6, c: 1, dr: 0, dc: 1, note: 'мопс найден. это не раздел, это любовь :)' },
        { id: 'baudelaire', word: 'БОДЛЕР', r: 3, c: 0, dr: 1, dc: 0, note: 'Бодлер. если вы нашли его в филворде — нам точно будет о чём поговорить.' },
        { id: 'aang', word: 'ААНГ', r: 2, c: 4, dr: 1, dc: 1, note: 'последний маг воздуха нашёлся. любимый фандом, без вопросов.' },
        { id: 'krug', word: 'КРУГ', r: 0, c: 6, dr: 0, dc: 1, note: 'Михаил Круг. guilty pleasure, о котором теперь знаем мы оба.' },
        { id: 'night', word: 'НОЧЬ', r: 2, c: 11, dr: 1, dc: 0, note: 'звёзды лучше видно ночью. а эту ночь лучше видно в кейсах.', action: 'к Алисе →', target: 'alice' }
      ],
      // Секретная фраза: проступает из оставшихся букв после 04 / 04
      secret: 'ПИШИТЕМНЕ',
      voice: { // VOICE
        found: [
          '',
          'первое слово найдено. дальше будет проще — проверено.',
          'два из четырёх. вы ищете быстрее, чем согласовывают брифы.',
          'осталось одно. оно точно где-то здесь, честно.'
        ],
        finaleKicker: '04 / 04 — все слова найдены',
        finaleTitle: 'пишите мне.',
        finaleText: 'это прятали оставшиеся буквы. обещаю найти нужные слова и для ответа :)',
        finaleCta: 'написать в Telegram ↗',
        finaleBack: 'ещё посмотреть на буквы',
        workLead: 'пять проектов, в которых слова обрели форму',
        experienceLead: 'где я искала нужные слова до того, как вы сюда пришли',
        contactLead: 'иногда лучшие слова — это «Привет, хочешь поучаствовать в проекте?...»',
        footnoteMark: 'мелким шрифтом',
        console: 'привет, любопытный человек. раз уж вы заглянули в консоль — вот короткий путь: t.me/apollinarierie :)'
      },
      words: [
        { id: 'work', word: 'КЕЙСЫ', r: 1, c: 1, dr: 0, dc: 1 },
        { id: 'experience', word: 'ОПЫТ', r: 3, c: 8, dr: 1, dc: 0 },
        { id: 'contact', word: 'КОНТАКТЫ', r: 9, c: 2, dr: 0, dc: 1 },
        { id: 'personality', word: 'ЛИЧНОСТЬ', r: 1, c: 10, dr: 1, dc: 0 }
      ],
      alphabet: 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ',
      seed: 972,
      sections: {
        work: {
          title: 'Кейсы',
          cases: [
            {
              id: 'uni',
              name: 'Дни Сбера в ВУЗах',
              year: '2026',
              type: 'Бренд-зона молодёжных продуктов',
              role: 'Автор идеи, креативный копирайтер',
              summary: 'Продукты Сбера для повседневной студенческой жизни.',
              task: 'Разработать содержательную концепцию бренд-зоны молодёжных продуктов Сбера для вузов России.',
              idea: 'Через игровые механики знакомим студентов с продуктами экосистемы Сбера и показываем, как с их помощью можно сделать студенческую жизнь проще.'
            },
            {
              id: 'cdm',
              name: 'Сбер × ЦДМ',
              year: '2026',
              type: 'Бренд-зона / поп-ап',
              role: 'Креативный копирайтер',
              summary: 'Из ролика любимого блогера — в реальную жизнь.',
              task: 'Разработать содержательную и визуальную концепцию зоны молодёжных продуктов Сбера в ЦДМ на Лубянке: механики активностей, дизайн стенда, мерч и промоформу.',
              idea: 'Сбер переносит в ЦДМ узнаваемый формат из видео с Эксайлом и Парадеевичем — прозрачный куб с призами. Только теперь внутри куба не любимый блогер, а сам посетитель. Молодёжная СберКарта становится пропуском внутрь.',
              result: 'Проект реализован в мае 2026 года. Более 1 500 посетителей за неделю работы стенда.',
              metric: '1 500+',
              metricLabel: 'посетителей за неделю'
            },
            {
              id: 'spot26',
              name: 'СберСпот',
              year: '2026',
              type: 'Фестиваль уличной культуры',
              role: 'Автор идеи, креативный копирайтер',
              summary: 'Быть зелёным — значит быть в движении.',
              cities: ['Санкт-Петербург', 'Екатеринбург', 'Казань', 'Москва'],
              task: 'Разработать концепцию и наполнение фестиваля СберСпот 2026 с интеграцией продуктов экосистемы Сбера.',
              idea: 'Переосмыслить ДНК Сбера через призму уличной культуры. Продукты экосистемы стали частью игровых механик: «Вжух в кольцо», «ГигаЛуки», «Выбивай профит». За участие гости получали внутреннюю валюту «СберКоины», которую могли обменять на мерч.',
              result: 'Предложенные концепции выиграли тендер. Фестиваль состоялся в Санкт-Петербурге, Екатеринбурге, Казани и Москве.',
              metric: '4',
              metricLabel: 'города России',
              link: {
                url: 'https://www.sberbank.com/promo/sberspot/',
                label: 'Сайт фестиваля'
              }
            },
            {
              id: 'spot25',
              name: 'СберСпот',
              year: '2025',
              type: 'Фестиваль уличной культуры',
              role: 'Креативный копирайтер',
              summary: 'Продукты Сбера становятся частью Города улиц.',
              cities: ['Санкт-Петербург', 'Екатеринбург', 'Нижний Новгород', 'Казань', 'Москва', 'Краснодар'],
              task: 'Разработать активации для фестиваля СберСпот 2025 с интеграцией продуктов экосистемы Сбера и партнёров.',
              idea: 'Каждый продукт становится частью уличной среды: «Уличная Ава» — стритстайл-аватарки в Kandinsky; «Спроси у GigaChat» и «GigaChat спрашивает» — уличные объявления с промптами и викторина о стрит-культуре; «Кастом за Спасибо» — кастомизация одежды и скейтов для пользователей СберПрайм; «2ГИС подсказывает» — навигация по площадке фестиваля.',
              result: 'Фестиваль состоялся в шести городах: Санкт-Петербурге, Екатеринбурге, Нижнем Новгороде, Казани, Москве и Краснодаре.',
              metric: '6',
              metricLabel: 'городов России',
              link: {
                url: 'https://www.sberbank.com/promo/sberspot/',
                label: 'Сайт фестиваля'
              }
            },
            {
              id: 'alice',
              name: 'Ночь рождения Алисы',
              year: '2025',
              type: 'Яндекс / корпоративное мероприятие',
              role: 'Автор идеи, креативный копирайтер',
              summary: 'Звёзды лучше видно ночью. Поэтому у Алисы не день рождения, а ночь.',
              strike: 'день',
              task: 'Разработать концепцию и сценарий корпоративного мероприятия к восьмилетию Яндекс Алисы. Обязательные элементы брифа — звёздная тематика и направления развития продукта.',
              idea: '«Ночь рождения» — праздник от Алисы для Алисы. Звёздочка-именинница сама приглашает гостей, составляет карту площадки и придумывает активности.',
              result: 'Концепция выиграла тендер. Мероприятие состоялось 10 октября 2025 года, его посетили более 400 гостей.',
              metric: '400+',
              metricLabel: 'гостей'
            }
          ],
          labels: {
            role: 'Роль',
            task: 'Задача',
            idea: 'Идея',
            result: 'Результат',
            open: 'Подробнее',
            pending: 'Концепция · детали уточняются',
            gallery: 'Фотографии проекта',
            photo: 'Фото'
          }
        },
        experience: {
          title: 'Опыт',
          groups: [
            {
              title: 'Работа',
              rows: [
                [
                  '2026 — н.в.',
                  'JOURNEY',
                  'Креативный копирайтер',
                  'Веду креативное направление проектов ключевого клиента: от концепций, нейминга и коммуникационных механик до презентации и защиты идей.'
                ],
                [
                  '2024 — 2026',
                  'emg',
                  'Креативный копирайтер',
                  'Разрабатывала креативные концепции, курировала визуальное наполнение презентаций и вела проекты от идеи до реализации.'
                ],
                ['2022 — 2024', 'Фриланс', 'Переводчик и копирайтер', '']
              ]
            },
            {
              title: 'Образование',
              rows: [
                ['2026', 'mads', '', ''],
                ['2023 — 2025', 'НИУ ВШЭ', 'Интегрированные коммуникации', ''],
                ['2018 — 2022', 'МГИМО', 'Международные отношения', '']
              ]
            }
          ],
          clientsLabel: 'Клиенты',
          clients: ['Сбер', 'Альфа-Банк', 'VK', 'Яндекс', 'Газпромнефть', 'Hongqi', 'OZON']
        },
        contact: {
          title: 'Контакты',
          links: [
            ['Telegram', '@apollinarierie', 'https://t.me/apollinarierie'],
            ['Instagram', '@apollinarie', 'https://www.instagram.com/apollinarie/'],
            ['Email', 'polinavorobjeva@mail.ru', 'mailto:polinavorobjeva@mail.ru']
          ]
        },
        personality: {
          title: 'Личность',
          lead: 'Ничто не расскажет о человеке лучше, чем его хобби. Поэтому давайте по пунктам:',
          interests: [
            ['Музыка', 'Massive Attack, Radiohead, ОТВААЛ, Kedr Livanskiy, Pink Floyd'],
            ['Языки', 'Русский, английский, корейский, немецкий'],
            ['Поэзия', 'Бодлер, Рыжий, Мандельштам, Маяковский'],
            ['Компьютерные игры', 'World of Warcraft, Overwatch, Civilization, Sims'],
            ['Любимый фандом', 'Аватар: легенда об Аанге'],
            ['Guilty pleasures', 'Михаил Круг, дейтинг-шоу, думскроллинг, никотин']
          ],
          closing: 'А ещё я очень люблю мопсов и всемирную историю :)'
        }
      }
    },
    en: {
      brand: 'Polina Vorobyeva',
      job: 'Creative, Communications, Brand, Copywriting',
      edition: 'Portfolio / 2026',
      headline: '<span class="opening-line">i&nbsp;find the&nbsp;<span class="draft" aria-hidden="true"><span class="draft-word">perfect</span></span>right words for&nbsp;a&nbsp;living.</span><span class="closing-line">now it’s your turn&nbsp;:)</span>',
      puzzle: 'Word search No. 01',
      counter: 'Found',
      legend: 'Find:',
      nav: 'Portfolio sections',
      foot: 'Polina Vorobyeva / Selected work',
      footRight: 'Over to you',
      close: 'back to the letters', // VOICE
      drawerFooter: 'four words about me. the rest is for when we meet :)', // VOICE
      next: 'next word', // VOICE
      bonusCount: (n) => `+${n} extra`, // VOICE
      bonus: [
        { id: 'pug', word: 'PUG', r: 3, c: 5, dr: 0, dc: 1, note: 'a pug! not a section, just love :)' },
        { id: 'baudelaire', word: 'BAUDELAIRE', r: 1, c: 0, dr: 1, dc: 0, note: 'Baudelaire. if you found him in a word search, we’ll definitely have things to talk about.' },
        { id: 'aang', word: 'AANG', r: 2, c: 9, dr: 1, dc: 0, note: 'the last airbender has been found. favourite fandom, no questions asked.' },
        { id: 'krug', word: 'KRUG', r: 8, c: 2, dr: 0, dc: 1, note: 'Mikhail Krug. a guilty pleasure that only the two of us know about now.' },
        { id: 'night', word: 'NIGHT', r: 2, c: 10, dr: 1, dc: 0, note: 'stars shine brighter at night. this one shines brightest in my work.', action: 'to Alice →', target: 'alice' }
      ],
      secret: 'SAYHELLO',
      voice: { // VOICE
        found: [
          '',
          'first word found. it gets easier from here — trust me.',
          'two out of four. you’re faster than most brief approvals.',
          'one left. it’s definitely in there, promise.'
        ],
        finaleKicker: '04 / 04 — all words found',
        finaleTitle: 'say hello.',
        finaleText: 'that’s what the leftover letters were hiding. i promise to find the right words for my reply too :)',
        finaleCta: 'message me on Telegram ↗',
        finaleBack: 'back to the letters',
        workLead: 'five projects where words took shape',
        experienceLead: 'where i was finding the right words before you got here',
        contactLead: 'sometimes the best words are “Hey, want to jump on a project?...”',
        footnoteMark: 'small print',
        console: 'hello, curious person. since you’ve made it to the console, here’s the shortcut: t.me/apollinarierie :)'
      },
      words: [
        { id: 'work', word: 'WORK', r: 10, c: 4, dr: 0, dc: 1 },
        { id: 'experience', word: 'EXPERIENCE', r: 1, c: 1, dr: 1, dc: 1 },
        { id: 'contact', word: 'CONTACT', r: 0, c: 2, dr: 0, dc: 1 },
        { id: 'personality', word: 'PERSONALITY', r: 0, c: 11, dr: 1, dc: 0 }
      ],
      alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      seed: 216,
      sections: {
        work: {
          title: 'Work',
          cases: [
            {
              id: 'uni',
              name: 'Sber Days at universities',
              year: '2026',
              type: 'Youth product brand activation',
              role: 'Concept creator, creative copywriter',
              summary: 'Sber products for everyday student life.',
              task: 'Develop the content concept for a Sber youth products brand activation for universities across Russia.',
              idea: 'Interactive games introduce students to products from the Sber ecosystem and show how they can make everyday student life easier.'
            },
            {
              id: 'cdm',
              name: 'Sber × Central Children’s Store',
              year: '2026',
              type: 'Brand activation / pop-up',
              role: 'Creative copywriter',
              summary: 'From a favourite creator’s video to real life.',
              task: 'Develop the creative and visual concept for Sber’s youth product activation at the Central Children’s Store in Moscow: activities, stand design, merchandise and promotional staff outfits.',
              idea: 'Sber brought a familiar format from videos with Exile and Paradeevich into the store: a transparent cube full of prizes. This time, the person inside was not a favourite creator, but the visitor. The Sber Youth Card was their ticket in.',
              result: 'Launched in May 2026. More than 1,500 visitors over one week.',
              metric: '1,500+',
              metricLabel: 'visitors in one week'
            },
            {
              id: 'spot26',
              name: 'SberSpot',
              year: '2026',
              type: 'Street culture festival',
              role: 'Concept creator, creative copywriter',
              summary: 'Being green means being on the move.',
              cities: ['St Petersburg', 'Yekaterinburg', 'Kazan', 'Moscow'],
              task: 'Develop the concept and programme for SberSpot 2026, integrating products from the Sber ecosystem.',
              idea: 'Reinterpret Sber’s brand DNA through street culture. Its products became part of games such as Vzhukh in the Hoop, GigaLooks and Win the Profit. Visitors earned SberCoins by taking part and exchanged them for merchandise.',
              result: 'The proposed concepts won the pitch. The festival took place in St Petersburg, Yekaterinburg, Kazan and Moscow.',
              metric: '4',
              metricLabel: 'cities across Russia',
              link: {
                url: 'https://www.sberbank.com/promo/sberspot/',
                label: 'Festival website'
              }
            },
            {
              id: 'spot25',
              name: 'SberSpot',
              year: '2025',
              type: 'Street culture festival',
              role: 'Creative copywriter',
              summary: 'Sber products become part of the City of Streets.',
              cities: ['St Petersburg', 'Yekaterinburg', 'Nizhny Novgorod', 'Kazan', 'Moscow', 'Krasnodar'],
              task: 'Develop activations for SberSpot 2025 that integrate products from Sber and its partners.',
              idea: 'Every product became part of the street environment: Street Avatar let visitors create street-style avatars with Kandinsky; Ask GigaChat and GigaChat Asks turned prompts and a street culture quiz into street posters; Custom for Spasibo offered clothing and skateboard customisation for SberPrime users; 2GIS provided festival navigation.',
              result: 'The festival took place in six cities: St Petersburg, Yekaterinburg, Nizhny Novgorod, Kazan, Moscow and Krasnodar.',
              metric: '6',
              metricLabel: 'cities across Russia',
              link: {
                url: 'https://www.sberbank.com/promo/sberspot/',
                label: 'Festival website'
              }
            },
            {
              id: 'alice',
              name: 'Alice’s Birthday Night',
              year: '2025',
              type: 'Yandex / corporate event',
              role: 'Concept creator, creative copywriter',
              summary: 'Stars shine brighter at night. So Alice gets a birthday night, not a birthday party.',
              strike: 'party',
              task: 'Develop the concept and script for an internal event celebrating the eighth anniversary of Yandex Alice, with a star theme and a focus on the product’s development areas.',
              idea: 'Birthday Night was a celebration by Alice, for Alice. The birthday star invited the guests, mapped out the venue and came up with the activities herself.',
              result: 'The concept won the pitch. The event took place on 10 October 2025 and welcomed more than 400 guests.',
              metric: '400+',
              metricLabel: 'guests'
            }
          ],
          labels: {
            role: 'Role',
            task: 'Brief',
            idea: 'Idea',
            result: 'Outcome',
            open: 'Read more',
            pending: 'Concept · details to be confirmed',
            gallery: 'Project photographs',
            photo: 'Photo'
          }
        },
        experience: {
          title: 'Experience',
          groups: [
            {
              title: 'Work',
              rows: [
                [
                  '2026 — present',
                  'JOURNEY',
                  'Creative copywriter',
                  'Lead creative development for a key agency client, from concepts, naming and activation mechanics to presenting and pitching ideas.'
                ],
                [
                  '2024 — 2026',
                  'emg',
                  'Creative copywriter',
                  'Developed creative concepts, oversaw presentation visuals and worked on projects from initial idea through delivery.'
                ],
                ['2022 — 2024', 'Freelance', 'Translator and copywriter', '']
              ]
            },
            {
              title: 'Education',
              rows: [
                ['2026', 'mads', '', ''],
                ['2023 — 2025', 'HSE University', 'Integrated Communications', ''],
                ['2018 — 2022', 'MGIMO University', 'International Relations', '']
              ]
            }
          ],
          clientsLabel: 'Clients',
          clients: ['Sber', 'Alfa-Bank', 'VK', 'Yandex', 'Gazprom Neft', 'Hongqi', 'OZON']
        },
        contact: {
          title: 'Contact',
          links: [
            ['Telegram', '@apollinarierie', 'https://t.me/apollinarierie'],
            ['Instagram', '@apollinarie', 'https://www.instagram.com/apollinarie/'],
            ['Email', 'polinavorobjeva@mail.ru', 'mailto:polinavorobjeva@mail.ru']
          ]
        },
        personality: {
          title: 'Personality',
          lead: 'Nothing tells you more about someone than their hobbies. So, here’s a list:',
          interests: [
            ['Music', 'Massive Attack, Radiohead, ОТВААЛ, Kedr Livanskiy, Pink Floyd'],
            ['Languages', 'Russian, English, Korean, German'],
            ['Poetry', 'Baudelaire, Boris Ryzhy, Mandelstam, Mayakovsky'],
            ['Video games', 'World of Warcraft, Overwatch, Civilization, Sims'],
            ['Favourite fandom', 'Avatar: The Last Airbender'],
            ['Guilty pleasures', 'Mikhail Krug, dating shows, doomscrolling, nicotine']
          ],
          closing: 'I’m also a big fan of pugs and world history :)'
        }
      }
    }
  };

  // --- State ---
  let lang = 'ru';
  const found = new Set();
  const foundBonus = new Set();
  let hotWordId = null;
  let hotBonusId = null;
  let activeSectionId = null;
  let lastTriggerEl = null;
  let secretCells = [];
  let finaleShown = false;
  let lastNotedCount = 0;
  let noteTimer = null;
  let draftPlayed = false;

  let lightboxState = {
    open: false,
    photos: [],
    index: 0,
    title: '',
    triggerEl: null
  };

  let letterEls = [];
  let pointerRaf = null;
  let lastPointer = null;
  let wordCellSet = new Set();

  // --- DOM Helpers ---
  const $ = (id) => document.getElementById(id);

  // Bind short prepositions, conjunctions, particles, dashes and smileys with NBSP
  // so no hanging prepositions appear at line ends on desktop or mobile.
  // Note: use literal ASCII space ` +` (NOT `\s+`, which in JS also matches `\u00A0`
  // and would re-consume already-bound pairs like "of\u00A0the" or "и\u00A0в").
  const RU_PRE_RE = /(^|[ \u00A0(«„"—–-])(в|во|к|ко|о|об|обо|с|со|у|и|а|я|на|по|из|изо|за|от|ото|до|не|ни|но|да|то|для|при|без|над|под|про|как|что|где|или|это|чем|из-за|из-под|мы|вы|он|она|оно|они|его|её|ее|их|им|ему|ей|нам|вам|вас|нас|уже|все|всё|так|ещё|еще|кто|раз|вот|тут|там) +/giu;
  const EN_PRE_RE = /(^|[ \u00A0(“"‘'—–-])(a|an|the|in|on|of|to|at|by|for|as|or|and|is|it|my|we|so,?|no|if|up|i|be|do) +/gi;

  function fixTypography(str) {
    let s = String(str);
    s = s.replace(/(\d) +(\d)/g, '$1\u00A0$2');
    s = s.replace(/(№) +(\d)/g, '$1\u00A0$2');
    s = s.replace(/(\d+\+?) +(года|лет|гостей|посетителей|города|городов|октября|мая|проектов|слова|слов|words|projects|guests|cities|visitors|October|May)\b/giu, '$1\u00A0$2');
    s = s.replace(/ +× +/g, '\u00A0×\u00A0');
    s = s.replace(/ +— +/g, '\u00A0— ');
    s = s.replace(/ +([:;]\))/g, '\u00A0$1');
    s = s.replace(/ +(бы|же|ли)(?=$|[ \u00A0.,!?;:»")—–-])/giu, '\u00A0$1');
    const re = /[а-яё]/i.test(s) ? RU_PRE_RE : EN_PRE_RE;
    s = s.replace(re, '$1$2\u00A0').replace(re, '$1$2\u00A0').replace(re, '$1$2\u00A0');
    return s;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function escapeTypo(str) {
    return escapeHTML(fixTypography(str));
  }

  function isReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function supportsHover() {
    return window.matchMedia('(hover: hover)').matches;
  }

  // --- Seeded 12x11 Grid Generator (matches verified collision-free seeds) ---
  function generateGrid(d) {
    let seed = d.seed;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const grid = Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => d.alphabet[Math.floor(rand() * d.alphabet.length)])
    );

    const occupied = new Set();
    const place = (w) => {
      w.cells = [];
      [...w.word].forEach((ch, idx) => {
        const r = w.r + w.dr * idx;
        const c = w.c + w.dc * idx;
        const flat = r * COLS + c;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS || occupied.has(flat)) {
          throw new Error('Invalid word placement: ' + w.word);
        }
        occupied.add(flat);
        grid[r][c] = ch;
        w.cells.push(flat);
      });
    };
    d.words.forEach(place);
    wordCellSet = new Set(occupied);
    (d.bonus || []).forEach(place);

    // Secret phrase: spread through the free cells of rows 0–3 in reading order
    // (the lower rows stay clear: the finale card sits over them, on phones too)
    const free = [];
    for (let i = 0; i < 4 * COLS; i++) if (!occupied.has(i)) free.push(i);
    const phrase = d.secret || '';
    secretCells = [];
    const step = free.length / (phrase.length + 1);
    [...phrase].forEach((ch, i) => {
      const flat = free[Math.round(step * (i + 1))];
      grid[Math.floor(flat / COLS)][flat % COLS] = ch;
      secretCells.push(flat);
    });

    return grid.flat();
  }

  // --- Pixel-Accurate SVG Brush Loops & Hotspots ---
  function buildOverlayGeometry() {
    const board = $('board');
    const svg = $('marks');
    const hotspotsEl = $('hotspots');
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const d = SITE_DATA[lang];
    const bw = rect.width;
    const bh = rect.height;
    const cellW = bw / COLS;
    const cellH = bh / ROWS;
    const unit = Math.min(cellW, cellH);

    svg.setAttribute('viewBox', `0 0 ${bw.toFixed(1)} ${bh.toFixed(1)}`);
    svg.replaceChildren();
    hotspotsEl.replaceChildren();

    const strokeMain = Math.max(2.2, Math.min(4.6, unit * 0.056));
    const strokeFlick = Math.max(1.3, strokeMain * 0.56);

    for (const w of [...d.words, ...(d.bonus || [])]) {
      const isBonus = !d.words.includes(w);
      const len = w.word.length;
      const x1 = (w.c + 0.5) * cellW;
      const y1 = (w.r + 0.5) * cellH;
      const x2 = (w.c + w.dr * 0 + w.dc * (len - 1) + 0.5) * cellW;
      const y2 = (w.r + w.dr * (len - 1) + 0.5) * cellH;

      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;

      // Expressive organic brush loop half-axes in local pixel coordinates
      const padX = unit * 0.56;
      const rx = dist / 2 + padX;
      const ry = unit * 0.44;
      const a = -rx;
      const b = rx;

      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', isBonus ? 'word-mark bonus-mark' : 'word-mark');
      if (isBonus) g.dataset.bonus = w.id; else g.dataset.word = w.id;
      g.setAttribute('transform', `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${angle.toFixed(2)})`);
      g.style.setProperty('--stroke-main', `${strokeMain.toFixed(2)}px`);
      g.style.setProperty('--stroke-flick', `${strokeFlick.toFixed(2)}px`);

      const pMain = document.createElementNS(SVG_NS, 'path');
      pMain.setAttribute('class', 'loop-main');
      const dMain = [
        `M ${(a + unit * 0.14).toFixed(1)} ${(-ry * 0.86).toFixed(1)}`,
        `C ${(a - unit * 0.10).toFixed(1)} ${(-ry * 0.54).toFixed(1)}`,
        `${(a - unit * 0.12).toFixed(1)} ${(ry * 0.52).toFixed(1)}`,
        `${(a + unit * 0.10).toFixed(1)} ${(ry * 0.90).toFixed(1)}`,
        `C ${(a + rx * 0.55).toFixed(1)} ${(ry * 1.18).toFixed(1)}`,
        `${(b - rx * 0.52).toFixed(1)} ${(ry * 0.96).toFixed(1)}`,
        `${(b - unit * 0.04).toFixed(1)} ${(ry * 0.80).toFixed(1)}`,
        `C ${(b + unit * 0.15).toFixed(1)} ${(ry * 0.42).toFixed(1)}`,
        `${(b + unit * 0.14).toFixed(1)} ${(-ry * 0.44).toFixed(1)}`,
        `${(b - unit * 0.06).toFixed(1)} ${(-ry * 0.82).toFixed(1)}`,
        `C ${(b - rx * 0.48).toFixed(1)} ${(-ry * 1.12).toFixed(1)}`,
        `${(a + rx * 0.52).toFixed(1)} ${(-ry * 1.04).toFixed(1)}`,
        `${(a + unit * 0.04).toFixed(1)} ${(-ry * 0.72).toFixed(1)}`
      ].join(' ');
      pMain.setAttribute('d', dMain);

      const pFlick = document.createElementNS(SVG_NS, 'path');
      pFlick.setAttribute('class', 'loop-flick');
      const dFlick = [
        `M ${(a + unit * 0.06).toFixed(1)} ${(-ry * 0.72).toFixed(1)}`,
        `Q ${(0).toFixed(1)} ${(-ry * 1.24).toFixed(1)}`,
        `${(b - unit * 0.18).toFixed(1)} ${(-ry * 0.88).toFixed(1)}`
      ].join(' ');
      pFlick.setAttribute('d', dFlick);

      g.append(pMain, pFlick);
      svg.append(g);

      // Set exact stroke dasharray for draw-on sweep
      const lenMain = pMain.getTotalLength();
      const lenFlick = pFlick.getTotalLength();
      pMain.style.strokeDasharray = `${lenMain.toFixed(1)}`;
      pMain.style.strokeDashoffset = `${lenMain.toFixed(1)}`;
      pFlick.style.strokeDasharray = `${lenFlick.toFixed(1)}`;
      pFlick.style.strokeDashoffset = `${lenFlick.toFixed(1)}`;

      // Interactive Hotspot Button aligned to exact word geometry
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isBonus ? 'hotspot hotspot--bonus' : 'hotspot';
      if (isBonus) {
        btn.dataset.bonus = w.id;
        btn.tabIndex = -1;
      } else {
        btn.dataset.word = w.id;
      }
      btn.setAttribute('aria-label', w.word);
      btn.style.left = `${cx.toFixed(1)}px`;
      btn.style.top = `${cy.toFixed(1)}px`;
      btn.style.width = `${(dist + unit * 1.04).toFixed(1)}px`;
      btn.style.height = `${(unit * 0.94).toFixed(1)}px`;
      btn.style.transform = `translate(-50%, -50%) rotate(${angle.toFixed(2)}deg)`;
      if (isBonus) wireBonusTrigger(btn, w); else wireWordTrigger(btn, w.id);
      hotspotsEl.append(btn);
    }

    syncWordStates();
  }

  function wireBonusTrigger(el, w) {
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') setHotBonus(w.id);
    });
    el.addEventListener('pointerleave', () => {
      if (hotBonusId === w.id) setHotBonus(null);
    });
    el.addEventListener('click', () => {
      const isNew = !foundBonus.has(w.id);
      foundBonus.add(w.id);
      syncWordStates();
      showNote(w.note, w.action ? { label: w.action, run: () => openChapter('work', el, w.target) } : null, isNew ? 7000 : 5000);
    });
  }

  function setHotBonus(id) {
    hotBonusId = id;
    if (id) clearProximity();
    syncWordStates();
  }

  function wireWordTrigger(el, id) {
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') {
        setHotWord(id);
      }
    });
    el.addEventListener('pointerleave', () => {
      if (hotWordId === id) setHotWord(null);
    });
    el.addEventListener('focus', () => setHotWord(id));
    el.addEventListener('blur', () => {
      if (hotWordId === id) setHotWord(null);
    });
    el.addEventListener('click', () => {
      openChapter(id, el);
    });
  }

  function setHotWord(id) {
    hotWordId = id;
    if (id) clearProximity();
    syncWordStates();
  }

  function syncWordStates() {
    const d = SITE_DATA[lang];
    const board = $('board');
    const activeWord = d.words.find((w) => w.id === hotWordId);
    const activeCells = activeWord ? new Set(activeWord.cells) : null;

    const foundCells = new Set();
    for (const w of d.words) {
      if (found.has(w.id) && w.cells) {
        w.cells.forEach((c) => foundCells.add(c));
      }
    }

    board.classList.toggle('has-hot', Boolean(activeWord));
    const activeBonus = (d.bonus || []).find((w) => w.id === hotBonusId);
    const bonusCells = activeBonus ? new Set(activeBonus.cells) : null;
    board.classList.toggle('has-bonus-hot', Boolean(activeBonus) && !activeWord);
    const foundBonusCells = new Set();
    (d.bonus || []).forEach((w) => { if (foundBonus.has(w.id)) w.cells.forEach((c) => foundBonusCells.add(c)); });

    letterEls.forEach((el, idx) => {
      el.classList.toggle('is-hot', Boolean(activeCells && activeCells.has(idx)));
      el.classList.toggle('is-found', foundCells.has(idx));
      el.classList.toggle('is-bonus-hot', Boolean(bonusCells && bonusCells.has(idx)));
      el.classList.toggle('is-bonus-found', foundBonusCells.has(idx));
    });

    document.querySelectorAll('.bonus-mark').forEach((el) => {
      el.classList.toggle('is-hot', el.dataset.bonus === hotBonusId);
      el.classList.toggle('is-found', foundBonus.has(el.dataset.bonus));
    });

    document.querySelectorAll('.word-mark:not(.bonus-mark), .dock-pill').forEach((el) => {
      const wid = el.dataset.word;
      el.classList.toggle('is-hot', wid === hotWordId);
      el.classList.toggle('is-found', found.has(wid));
    });

    $('counter').textContent = `${String(found.size).padStart(2, '0')} / ${String(d.words.length).padStart(2, '0')}`;
    const bc = $('bonusCounter');
    bc.hidden = foundBonus.size === 0;
    bc.textContent = foundBonus.size ? d.bonusCount(foundBonus.size) : '';
  }

  // --- Subtle Cursor-Proximity Field on Desktop ---
  function clearProximity() {
    for (let i = 0; i < letterEls.length; i++) {
      if (letterEls[i].style.getPropertyValue('--prox')) {
        letterEls[i].style.setProperty('--prox', '0');
      }
    }
  }

  function updateProximity() {
    pointerRaf = null;
    if (!lastPointer || hotWordId || hotBonusId || isReducedMotion() || !supportsHover() || activeSectionId) {
      clearProximity();
      return;
    }

    const board = $('board');
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = lastPointer.x - rect.left;
    const py = lastPointer.y - rect.top;
    const cellW = rect.width / COLS;
    const cellH = rect.height / ROWS;
    const radius = Math.min(cellW, cellH) * 2.15;

    for (let r = 0; r < ROWS; r++) {
      const cy = (r + 0.5) * cellH;
      const dy = py - cy;
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const el = letterEls[idx];
        // (v5 skipped word letters here, which quietly gave the answers away)
        const cx = (c + 0.5) * cellW;
        const dx = px - cx;
        const dist = Math.hypot(dx, dy);
        if (dist < radius) {
          const t = 1 - dist / radius;
          const eased = t * t;
          el.style.setProperty('--prox', eased.toFixed(3));
        } else {
          el.style.setProperty('--prox', '0');
        }
      }
    }
  }

  function initProximityListeners() {
    const board = $('board');
    board.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || isReducedMotion() || !supportsHover()) return;
      lastPointer = { x: e.clientX, y: e.clientY };
      if (!pointerRaf) {
        pointerRaf = requestAnimationFrame(updateProximity);
      }
    });

    board.addEventListener('pointerleave', () => {
      lastPointer = null;
      clearProximity();
    });
  }

  // --- Render Main Full-Bleed Poster Stage ---
  function renderStage() {
    const d = SITE_DATA[lang];
    document.documentElement.lang = lang;
    document.title = `${d.brand} — ${d.job}`;

    $('brand').textContent = fixTypography(d.brand);
    $('job').textContent = fixTypography(d.job);
    $('headline').innerHTML = d.headline;
    playDraft();
    $('chapterCloseLabel').textContent = fixTypography(d.close);
    $('finaleKicker').textContent = fixTypography(d.voice.finaleKicker);
    $('finaleTitle').textContent = fixTypography(d.voice.finaleTitle);
    $('finaleText').textContent = fixTypography(d.voice.finaleText);
    $('finaleCta').textContent = fixTypography(d.voice.finaleCta);
    $('finaleBack').textContent = fixTypography(d.voice.finaleBack);
    $('dock').setAttribute('aria-label', d.nav);
    $('chapterTabs').setAttribute('aria-label', d.nav);
    $('chapterBackLabel').textContent = d.brand;
    $('chapterClose').setAttribute('aria-label', d.close);
    $('lightbox').setAttribute('aria-label', UI_EXTRA[lang].lightboxLabel);
    $('lightboxClose').setAttribute('aria-label', d.close);
    $('lightboxPrev').setAttribute('aria-label', UI_EXTRA[lang].prevPhoto);
    $('lightboxNext').setAttribute('aria-label', UI_EXTRA[lang].nextPhoto);

    // Sync RU/EN buttons
    ['btnRu', 'btnRuChapter'].forEach((id) => $(id).setAttribute('aria-pressed', String(lang === 'ru')));
    ['btnEn', 'btnEnChapter'].forEach((id) => $(id).setAttribute('aria-pressed', String(lang === 'en')));

    // Build 12x11 letters
    const flatLetters = generateGrid(d);
    const lettersContainer = $('letters');
    lettersContainer.replaceChildren();
    letterEls = [];

    for (let i = 0; i < flatLetters.length; i++) {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = flatLetters[i];
      if (wordCellSet.has(i)) {
        span.classList.add('is-target');
      }
      const secretIdx = secretCells.indexOf(i);
      if (secretIdx !== -1) {
        span.classList.add('is-secret');
        span.style.setProperty('--secret-i', secretIdx);
      }
      lettersContainer.append(span);
      letterEls.push(span);
    }
    $('board').classList.toggle('is-finale', finaleShown && !$('finale').hidden);
    $('board').classList.toggle('is-solved', finaleShown);

    // Build Floating Recruiter Shortcut Dock
    const dock = $('dock');
    dock.replaceChildren();
    for (const w of d.words) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'dock-pill';
      pill.dataset.word = w.id;
      pill.textContent = w.word;
      wireWordTrigger(pill, w.id);
      dock.append(pill);
    }

    buildOverlayGeometry();

    if (activeSectionId) {
      renderChapterContent(activeSectionId);
    }
  }

  // --- Full-Viewport Editorial Chapter Spread ---
  function openChapter(sectionId, triggerEl, scrollToCase) {
    found.add(sectionId);
    hotWordId = null;
    hotBonusId = null;
    hideNote();
    syncWordStates();

    if (triggerEl && !activeSectionId) {
      lastTriggerEl = triggerEl;
    }

    activeSectionId = sectionId;
    renderChapterContent(sectionId);

    const chapter = $('chapter');
    chapter.dataset.tone = sectionId;
    if (chapter.hidden) {
      chapter.hidden = false;
      chapter.removeAttribute('inert');
      document.body.classList.add('is-locked');
      requestAnimationFrame(() => {
        chapter.classList.add('is-open');
      });
    }

    $('chapterScroll').scrollTop = 0;
    if (scrollToCase) {
      requestAnimationFrame(() => {
        const target = document.getElementById(`case-${scrollToCase}`);
        if (target) $('chapterScroll').scrollTop = target.offsetTop - 24;
      });
    }
    $('chapterClose').focus({ preventScroll: true });
  }

  function closeChapter() {
    if (!activeSectionId) return;
    const chapter = $('chapter');
    chapter.classList.remove('is-open');
    chapter.setAttribute('inert', '');
    document.body.classList.remove('is-locked');
    activeSectionId = null;

    const finish = () => {
      if (!activeSectionId) {
        chapter.hidden = true;
      }
    };

    if (isReducedMotion()) {
      finish();
    } else {
      window.setTimeout(finish, 360);
    }

    if (lastTriggerEl && document.contains(lastTriggerEl)) {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;

    // The wall talks back after each new find
    const d = SITE_DATA[lang];
    if (found.size === d.words.length && !finaleShown) {
      window.setTimeout(runFinale, isReducedMotion() ? 0 : 420);
    } else if (found.size > lastNotedCount && d.voice.found[found.size]) {
      window.setTimeout(() => showNote(d.voice.found[found.size]), isReducedMotion() ? 0 : 380);
    }
    lastNotedCount = found.size;
  }

  // --- Voice: margin notes, headline draft, finale ---
  function showNote(text, action, ms = 5200) {
    const note = $('marginNote');
    $('marginNoteText').textContent = fixTypography(text);
    const btn = $('marginNoteAction');
    if (action) {
      btn.hidden = false;
      btn.textContent = action.label;
      btn.onclick = () => { hideNote(); action.run(); };
    } else {
      btn.hidden = true;
      btn.onclick = null;
    }
    note.hidden = false;
    note.classList.remove('is-in');
    void note.offsetWidth;
    note.classList.add('is-in');
    window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(hideNote, ms);
  }

  function hideNote() {
    const note = $('marginNote');
    window.clearTimeout(noteTimer);
    if (note.hidden) return;
    note.classList.remove('is-in');
    window.setTimeout(() => { if (!note.classList.contains('is-in')) note.hidden = true; }, isReducedMotion() ? 0 : 260);
  }

  // «правильные» зачёркивается и уходит — остаётся дословная утверждённая фраза
  function playDraft() {
    const draft = document.querySelector('#headline .draft');
    if (!draft) return;
    if (draftPlayed || isReducedMotion()) {
      draft.remove();
      return;
    }
    draftPlayed = true;
    draft.style.setProperty('--draft-w', `${draft.scrollWidth}px`);
    window.setTimeout(() => draft.classList.add('is-struck'), 700);
    window.setTimeout(() => draft.classList.add('is-gone'), 1650);
    window.setTimeout(() => {
      draft.remove();
      const line = document.querySelector('#headline .opening-line');
      if (line) line.classList.add('is-edited');
    }, 2350);
  }

  function runFinale() {
    finaleShown = true;
    hideNote();
    const board = $('board');
    board.classList.add('is-finale', 'is-solved');
    const finale = $('finale');
    finale.hidden = false;
    hotWordId = null;
    hotBonusId = null;
    syncWordStates();
    requestAnimationFrame(() => {
      finale.classList.add('is-in');
      $('finaleCta').focus({ preventScroll: true });
    });
  }

  function closeFinale() {
    const finale = $('finale');
    finale.classList.remove('is-in');
    $('board').classList.remove('is-finale');
    window.setTimeout(() => { finale.hidden = true; }, isReducedMotion() ? 0 : 300);
  }

  function renderChapterContent(sectionId) {
    const d = SITE_DATA[lang];
    const sec = d.sections[sectionId];
    const wordIdx = d.words.findIndex((w) => w.id === sectionId);
    const wordObj = d.words[wordIdx];

    // Chapter tabs
    const tabsEl = $('chapterTabs');
    tabsEl.replaceChildren();
    for (const w of d.words) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'chapter-tab';
      tab.textContent = w.word;
      if (w.id === sectionId) {
        tab.setAttribute('aria-current', 'page');
      }
      tab.addEventListener('click', () => {
        if (w.id !== activeSectionId) {
          openChapter(w.id);
        }
      });
      tabsEl.append(tab);
    }

    const bodyEl = $('chapterBody');
    const kicker = `${String(wordIdx + 1).padStart(2, '0')} / ${String(d.words.length).padStart(2, '0')} — ${wordObj.word}`;

    if (sectionId === 'work') {
      bodyEl.innerHTML = buildWorkSpreadHTML(sec, kicker);
      wireWorkGalleryEvents(bodyEl, sec);
    } else if (sectionId === 'experience') {
      bodyEl.innerHTML = buildExperienceSpreadHTML(sec, kicker);
    } else if (sectionId === 'personality') {
      bodyEl.innerHTML = buildPersonalitySpreadHTML(sec, kicker);
    } else if (sectionId === 'contact') {
      bodyEl.innerHTML = buildContactSpreadHTML(sec, kicker);
      wireContactCopyEvents(bodyEl);
    }

    // Chapter Footer (Next section navigation)
    const nextWord = d.words[(wordIdx + 1) % d.words.length];
    const footEl = $('chapterFoot');
    footEl.innerHTML = `
      <span class="chapter-foot-note">${escapeTypo(d.drawerFooter)}</span>
      <button type="button" class="chapter-next-btn" id="chapterNextBtn">
        <span>${escapeTypo(d.next)}: ${escapeHTML(nextWord.word)}</span>
        <span aria-hidden="true">→</span>
      </button>
    `;
    $('chapterNextBtn').addEventListener('click', () => openChapter(nextWord.id));
  }

  function buildWorkSpreadHTML(sec, kicker) {
    const E = escapeHTML;
    const ET = escapeTypo;
    const labels = sec.labels;
    const zoomLabel = UI_EXTRA[lang].zoom;

    const casesHTML = sec.cases.map((c, idx) => {
      const photos = CASE_ASSETS[c.id] || [];
      const numStr = String(idx + 1).padStart(2, '0');

      const metricHTML = c.metric
        ? `<div class="case-metric">
             <span class="case-metric-val">${ET(c.metric)}</span>
             <span class="case-metric-label">${ET(c.metricLabel || '')}</span>
           </div>`
        : '';

      const galleryHTML = photos.length
        ? `<div class="case-gallery" data-count="${photos.length}" aria-label="${E(labels.gallery)}">
             ${photos.map((src, pIdx) => `
               <button type="button" class="case-photo" data-case="${E(c.id)}" data-photo-index="${pIdx}" aria-label="${E(c.name)} — ${E(labels.photo)} ${pIdx + 1}">
                 <img src="${E(src)}" alt="${E(c.name)} — ${E(labels.photo)} ${pIdx + 1}" loading="lazy">
                 <span class="case-photo-badge">${E(zoomLabel)} ↗</span>
               </button>
             `).join('')}
           </div>`
        : '';

      const resultBlock = c.result
        ? `<div class="detail-block">
             <span class="detail-label">${E(labels.result)}</span>
             <p class="detail-text">${ET(c.result)}</p>
           </div>`
        : '';

      // Poster line: the case's own sentence, set big, with a small trick tied to its idea
      let posterInner = ET(c.summary);
      if (c.strike) {
        const escapedStrike = E(c.strike).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const strikeRe = new RegExp(`([\\s\\u00A0])${escapedStrike}(?![\\s\\S]*[\\s\\u00A0]${escapedStrike})`);
        posterInner = posterInner.replace(strikeRe, `$1<s class="proof-strike">${E(c.strike)}</s>`);
      }
      const citiesHTML = c.cities
        ? `<ul class="tear-strip" aria-label="${E(c.metricLabel || '')}">
             ${c.cities.map((city, i) => `<li class="tear-tab" style="--i:${i}">${ET(city)}</li>`).join('')}
           </ul>`
        : '';
      const poster = `
        <div class="case-poster case-poster--${E(c.id)}">
          ${c.id === 'alice' ? '<span class="night-sky" aria-hidden="true"></span>' : ''}
          ${c.id === 'cdm' ? '<span class="cube" aria-hidden="true"><i></i><i></i></span>' : ''}
          <p class="case-summary">${posterInner}</p>
          ${citiesHTML}
        </div>`;

      const linkHTML = (c.id === 'spot26' || c.id === 'spot25') && c.link
        ? `<div class="case-link-wrap">
             <a class="case-link" href="${E(c.link.url)}" target="_blank" rel="noopener noreferrer">
               <span>${ET(c.link.label)}</span>
               <span aria-hidden="true">↗</span>
             </a>
           </div>`
        : '';

      return `
        <article class="case-spread${c.id === 'alice' ? ' is-night' : ''}" id="case-${E(c.id)}">
          <div class="case-head">
            <div>
              <div class="case-meta-row">
                <span class="case-num">${numStr}</span>
                <span class="case-pill">${ET(c.year)}</span>
                <span class="case-pill">${ET(c.type)}</span>
              </div>
              <h3 class="case-name">${ET(c.name)}</h3>
            </div>
            ${metricHTML}
          </div>

          ${poster}

          ${galleryHTML}

          <div class="case-details">
            <div class="detail-block">
              <span class="detail-label">${E(labels.role)}</span>
              <p class="detail-text">${ET(c.role)}</p>
            </div>
            <div class="detail-block">
              <span class="detail-label">${E(labels.task)}</span>
              <p class="detail-text">${ET(c.task)}</p>
            </div>
            <div class="detail-block">
              <span class="detail-label">${E(labels.idea)}</span>
              <p class="detail-text">${ET(c.idea)}</p>
            </div>
            ${resultBlock}
          </div>

          ${linkHTML}
        </article>
      `;
    }).join('');

    return `
      <header class="spread-hero">
        <div>
          <span class="spread-kicker">${E(kicker)}</span>
          <h2 class="spread-title" id="chapterTitle">${ET(sec.title)}</h2>
        </div>
        <span class="spread-count">${String(sec.cases.length).padStart(2, '0')}</span>
      </header>
      <p class="spread-lead">${ET(SITE_DATA[lang].voice.workLead)}</p>
      <div class="cases-stack">${casesHTML}</div>
    `;
  }

  function wireWorkGalleryEvents(container, sec) {
    container.querySelectorAll('.case-photo').forEach((btn) => {
      btn.addEventListener('click', () => {
        const caseId = btn.dataset.case;
        const idx = Number(btn.dataset.photoIndex) || 0;
        const c = sec.cases.find((item) => item.id === caseId);
        const photos = CASE_ASSETS[caseId] || [];
        if (photos.length) {
          openLightbox(photos, idx, c ? c.name : '', btn);
        }
      });
    });
  }

  function buildExperienceSpreadHTML(sec, kicker) {
    const E = escapeHTML;
    const ET = escapeTypo;
    const groupsHTML = sec.groups.map((group) => `
      <section class="exp-section">
        <h3 class="exp-heading">${ET(group.title)}</h3>
        <div class="swiss-table">
          ${group.rows.map(([period, org, role, desc]) => `
            <div class="swiss-row">
              <span class="swiss-period">${ET(period)}</span>
              <span class="swiss-org">${ET(org)}</span>
              <div class="swiss-info">
                ${role ? `<span class="swiss-role">${ET(role)}</span>` : ''}
                ${desc ? `<p class="swiss-desc">${ET(desc)}</p>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `).join('');

    const clientsHTML = `
      <section class="exp-section">
        <h3 class="exp-heading">${ET(sec.clientsLabel)}</h3>
        <div class="clients-wall">
          ${sec.clients.map((cl) => `<span class="client-chip">${ET(cl)}</span>`).join('')}
        </div>
      </section>
    `;

    return `
      <header class="spread-hero">
        <div>
          <span class="spread-kicker">${E(kicker)}</span>
          <h2 class="spread-title" id="chapterTitle">${ET(sec.title)}</h2>
        </div>
      </header>
      <p class="spread-lead">${ET(SITE_DATA[lang].voice.experienceLead)}</p>
      ${groupsHTML}
      ${clientsHTML}
    `;
  }

  function buildPersonalitySpreadHTML(sec, kicker) {
    const E = escapeHTML;
    const ET = escapeTypo;
    const v = SITE_DATA[lang].voice;
    const split = (val) => val.split(/,\s*/);
    const last = sec.interests.length - 1; // guilty pleasures → сноска

    const rowsHTML = sec.interests.map(([cat, val], idx) => {
      let valueHTML;
      if (idx === 0) {
        valueHTML = `<ol class="tracklist">${split(val).map((t, i) => `<li><span class="track-no">${String(i + 1).padStart(2, '0')}</span>${ET(t)}</li>`).join('')}</ol>`;
      } else if (idx === 1) {
        valueHTML = `<p class="persona-val persona-val--langs">${split(val).map((t) => `<span>${ET(t)}</span>`).join('')}</p>`;
      } else if (idx === 2) {
        valueHTML = `<p class="persona-val persona-val--poetry">${ET(val)}</p>`;
      } else if (idx === last) {
        valueHTML = `<p class="persona-val persona-val--muted">↓ ${ET(v.footnoteMark)}</p>`;
      } else {
        valueHTML = `<p class="persona-val">${ET(val)}</p>`;
      }
      return `
        <div class="persona-row">
          <span class="persona-cat">${ET(cat)}${idx === last ? '<sup>*</sup>' : ''}</span>
          ${valueHTML}
        </div>`;
    }).join('');

    const [footCat, footVal] = sec.interests[last];

    return `
      <header class="spread-hero">
        <div>
          <span class="spread-kicker">${E(kicker)}</span>
          <h2 class="spread-title" id="chapterTitle">${ET(sec.title)}</h2>
        </div>
      </header>
      <p class="persona-lead">${ET(sec.lead)}</p>
      <div class="persona-list">${rowsHTML}</div>
      <div class="persona-closing">${ET(sec.closing)}</div>
      <p class="persona-footnote"><sup>*</sup> ${ET(footCat)}: ${ET(footVal)}</p>
    `;
  }

  function buildContactSpreadHTML(sec, kicker) {
    const E = escapeHTML;
    const ET = escapeTypo;
    const copyLabel = UI_EXTRA[lang].copyEmail;

    const rowsHTML = sec.links.map(([label, value, href]) => {
      const isEmail = href.startsWith('mailto:');
      const targetAttr = isEmail ? '' : ' target="_blank" rel="noopener noreferrer"';
      const copyButton = isEmail
        ? `<button type="button" class="copy-btn" data-copy="${E(value)}" aria-live="polite">${ET(copyLabel)}</button>`
        : '';

      return `
        <div class="contact-row">
          <a class="contact-main-link" href="${E(href)}"${targetAttr}>
            <span class="contact-label">${ET(label)}</span>
            <span class="contact-value">${E(value)}</span>
          </a>
          <div class="contact-actions">
            ${copyButton}
            <a class="contact-arrow" href="${E(href)}"${targetAttr} aria-label="${E(label)}">↗</a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <header class="spread-hero">
        <div>
          <span class="spread-kicker">${E(kicker)}</span>
          <h2 class="spread-title" id="chapterTitle">${ET(sec.title)}</h2>
        </div>
      </header>
      <p class="spread-lead">${ET(SITE_DATA[lang].voice.contactLead)}</p>
      <div class="contact-list">${rowsHTML}</div>
    `;
  }

  function wireContactCopyEvents(container) {
    container.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.dataset.copy;
        let ok = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(email);
            ok = true;
          } catch (_) {
            ok = false;
          }
        }
        if (!ok) {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.append(ta);
          ta.select();
          try {
            document.execCommand('copy');
            ok = true;
          } catch (_) {
            ok = false;
          }
          ta.remove();
        }
        if (ok) {
          btn.classList.add('is-copied');
          btn.textContent = `${UI_EXTRA[lang].copied} ✓`;
          window.setTimeout(() => {
            btn.classList.remove('is-copied');
            btn.textContent = UI_EXTRA[lang].copyEmail;
          }, 2000);
        }
      });
    });
  }

  // --- Fullscreen Interactive Photo Lightbox ---
  function openLightbox(photos, index, title, triggerEl) {
    lightboxState = {
      open: true,
      photos,
      index,
      title,
      triggerEl
    };
    updateLightboxView();

    const lb = $('lightbox');
    lb.hidden = false;
    lb.removeAttribute('inert');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    $('lightboxClose').focus({ preventScroll: true });
  }

  function updateLightboxView() {
    const { photos, index, title } = lightboxState;
    const src = photos[index];
    const img = $('lightboxImg');
    img.src = src;
    img.alt = `${title} — ${index + 1} / ${photos.length}`;
    $('lightboxMeta').textContent = `${title} · ${String(index + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

    const multi = photos.length > 1;
    $('lightboxPrev').hidden = !multi;
    $('lightboxNext').hidden = !multi;
  }

  function stepLightbox(delta) {
    if (!lightboxState.open || lightboxState.photos.length <= 1) return;
    const len = lightboxState.photos.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    updateLightboxView();
  }

  function closeLightbox() {
    if (!lightboxState.open) return;
    lightboxState.open = false;
    const lb = $('lightbox');
    lb.classList.remove('is-open');
    lb.setAttribute('inert', '');

    const finish = () => {
      if (!lightboxState.open) {
        lb.hidden = true;
        $('lightboxImg').src = '';
      }
    };

    if (isReducedMotion()) {
      finish();
    } else {
      window.setTimeout(finish, 280);
    }

    if (lightboxState.triggerEl && document.contains(lightboxState.triggerEl)) {
      lightboxState.triggerEl.focus({ preventScroll: true });
    }
  }

  // --- Language Switcher ---
  function setLanguage(nextLang) {
    if (nextLang === lang || !SITE_DATA[nextLang]) return;
    lang = nextLang;
    hotWordId = null;
    hotBonusId = null;
    hideNote();
    renderStage();
  }

  // --- Bootstrap ---
  function init() {
    ['btnRu', 'btnRuChapter'].forEach((id) => {
      $(id).addEventListener('click', () => setLanguage('ru'));
    });
    ['btnEn', 'btnEnChapter'].forEach((id) => {
      $(id).addEventListener('click', () => setLanguage('en'));
    });

    $('chapterClose').addEventListener('click', closeChapter);
    $('chapterBack').addEventListener('click', closeChapter);
    $('finaleBack').addEventListener('click', closeFinale);

    try {
      console.log(`%c${SITE_DATA.ru.voice.console}\n%c${SITE_DATA.en.voice.console}`,
        'font: 600 14px/1.5 Unbounded, sans-serif; color: #8D2E48',
        'font: italic 13px/1.5 Lora, serif; color: #224F10');
    } catch (_) { /* no console, no problem */ }

    $('lightboxClose').addEventListener('click', closeLightbox);
    $('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    $('lightboxNext').addEventListener('click', () => stepLightbox(1));
    $('lightbox').addEventListener('click', (e) => {
      if (e.target === $('lightbox') || e.target.classList.contains('lightbox-figure')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (lightboxState.open) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepLightbox(1);
        }
        return;
      }

      if (activeSectionId && e.key === 'Escape') {
        e.preventDefault();
        closeChapter();
      } else if (!$('finale').hidden && e.key === 'Escape') {
        e.preventDefault();
        closeFinale();
      }
    });

    initProximityListeners();
    renderStage();

    // Keep SVG brush loops & hotspots pixel-accurate on any resize / orientation change
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        buildOverlayGeometry();
      });
      ro.observe($('board'));
    } else {
      window.addEventListener('resize', buildOverlayGeometry);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
