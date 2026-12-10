// Нова інформаційна архітектура: меню згруповане за наміром клієнта
// (купити / пригнати / продати / фінансувати / супутні послуги), а не за внутрішньою логікою компанії.

export type NavLink = { href: string; label: string; desc?: string; icon?: string };
export type NavGroup = { label: string; href?: string; items?: NavLink[]; feature?: { title: string; text: string; href: string; cta: string } };

export const nav: NavGroup[] = [
  { label: 'Авто в наявності', href: '/catalog/' },
  {
    label: 'Пригін авто',
    items: [
      { href: '/from-eu/', label: 'Авто з Європи', desc: 'Підбір, перевірка, доставка, розмитнення', icon: 'Euro' },
      { href: '/from-usa/', label: 'Авто з США', desc: 'Copart, IAAI, Manheim — під ключ', icon: 'DollarSign' },
      { href: '/electrocars/', label: 'Електромобілі', desc: 'Пригін електрокарів з Європи', icon: 'Zap' },
      { href: '/customs/', label: 'Розмитнення та брокер', desc: 'Розрахунок мита, акцизу, ПДВ', icon: 'FileCheck2' },
    ],
    feature: { title: 'Скільки коштуватиме авто під ключ?', text: 'Порахуйте онлайн: ціна, доставка, розмитнення.', href: '/from-eu/#calc', cta: 'Калькулятор' },
  },
  {
    label: 'Продати авто',
    items: [
      { href: '/buyback/', label: 'Викуп авто та Trade-In', desc: 'До 90% ринкової вартості, гроші в день звернення', icon: 'HandCoins' },
      { href: '/buybackeurope/', label: 'Викуп авто в Європі', desc: 'Авто на українських номерах у країнах ЄС', icon: 'Globe' },
      { href: '/commission/', label: 'Комісійний майданчик', desc: 'Продамо ваше авто за вас', icon: 'Store' },
    ],
  },
  {
    label: 'Кредит і лізинг',
    items: [
      { href: '/credit/', label: 'Кредит на авто', desc: 'Від 19% річних, до 5 років, без КАСКО', icon: 'Landmark' },
      { href: '/leasing/', label: 'Лізинг на авто', desc: 'Без довідки про доходи, від 25% внеску', icon: 'CalendarClock' },
    ],
  },
  {
    label: 'Послуги',
    items: [
      { href: '/transportation-from-europe/', label: 'Перевезення з Європи', desc: 'Автовози, страхування, трекінг', icon: 'Truck' },
      { href: '/evacuation/', label: 'Евакуація авто до Європи', desc: 'З України в будь-яку країну ЄС', icon: 'Route' },
      { href: '/transportation/', label: 'Перевезення по Україні', desc: 'Евакуатор і лавета між містами', icon: 'MapPinned' },
      { href: '/dogovir-kupivli-prodazhu-khmelnytskyi/', label: 'Договір купівлі-продажу', desc: 'Хмельницький — оформлення за 20 хв', icon: 'FileSignature' },
      { href: '/dogovir-kupivli-prodazhu-vinnicja/', label: 'Договір купівлі-продажу', desc: 'Вінниця — довідка-рахунок', icon: 'FileSignature' },
      { href: '/insurance/', label: 'Автострахування', desc: 'ОСАЦВ, КАСКО, Зелена карта', icon: 'ShieldCheck' },
      { href: '/bardahl/', label: 'Мастила Bardahl', desc: 'Офіційний дистриб’ютор', icon: 'Droplet' },
    ],
  },
  {
    label: 'Про нас',
    items: [
      { href: '/about/', label: 'Про компанію', desc: 'Нагороди, публікації в ЗМІ', icon: 'Award' },
      { href: '/reviews/', label: 'Відгуки клієнтів', desc: 'Відео та історії покупців', icon: 'MessageSquareQuote' },
      { href: '/contacts/', label: 'Контакти', desc: 'Хмельницький і Вінниця', icon: 'MapPin' },
    ],
  },
];

export const footerCols: { title: string; links: NavLink[] }[] = [
  {
    title: 'Купити',
    links: [
      { href: '/catalog/', label: 'Авто в наявності' },
      { href: '/sales/', label: 'Продаж вживаних авто' },
      { href: '/from-eu/', label: 'Авто з Європи' },
      { href: '/from-usa/', label: 'Авто з США' },
      { href: '/electrocars/', label: 'Електромобілі' },
    ],
  },
  {
    title: 'Продати й фінансувати',
    links: [
      { href: '/buyback/', label: 'Викуп авто / Trade-In' },
      { href: '/buybackeurope/', label: 'Викуп авто в Європі' },
      { href: '/commission/', label: 'Комісійний майданчик' },
      { href: '/credit/', label: 'Кредит на авто' },
      { href: '/leasing/', label: 'Лізинг на авто' },
    ],
  },
  {
    title: 'Послуги',
    links: [
      { href: '/customs/', label: 'Розмитнення та брокер' },
      { href: '/transportation-from-europe/', label: 'Перевезення з Європи' },
      { href: '/evacuation/', label: 'Евакуація до Європи' },
      { href: '/transportation/', label: 'Перевезення по Україні' },
      { href: '/dogovir-kupivli-prodazhu-khmelnytskyi/', label: 'Договір купівлі-продажу' },
      { href: '/insurance/', label: 'Страхування' },
      { href: '/bardahl/', label: 'Мастила Bardahl' },
    ],
  },
];
