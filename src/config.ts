// Єдине джерело контактних даних компанії. Усі дані взяті з чинного сайту komis.com.ua.

export const tel = (display: string) => 'tel:+38' + display.replace(/\D/g, '');

export const company = {
  name: 'Komis Auto',
  legal: 'ТОВ «Komis Auto»',
  email: 'komisauto.khm@gmail.com',
  phone: '077 074 7779',
  years: '10 років',
  stats: [
    { value: '10', unit: 'років', label: 'досвіду роботи' },
    { value: '3000+', unit: '', label: 'проданих авто' },
    { value: '5000+', unit: '', label: 'задоволених клієнтів' },
  ],
};

export const phones = {
  main: '077 074 7779',
  usa: '098 384 5993',
  sales: '096 074 7779',
  transport: '096 222 7071',
  creditKhm: '067 388 4866',
  creditVin: '067 325 1082',
  contractKhm: '067 388 4772',
  contractVin: '067 345 4420',
};

export const hours = [
  { days: 'Пн–Сб', time: '9:00–19:00' },
  { days: 'Нд', time: '9:00–17:00' },
];

export const branches = [
  {
    id: 'khm',
    city: 'Хмельницький',
    address: 'Вінницьке шосе, 23',
    note: 'територія Автовокзалу №1',
    postal: '29000, Хмельницька обл.',
    phones: ['077 074 7779'],
    geo: { lat: 49.432097, lng: 27.025952 },
    mapUrl: 'https://maps.google.com/maps?ll=49.432097,27.025952&z=17&t=m&hl=uk&cid=5732010714881113584',
    routeUrl: 'https://www.google.com/maps/dir/?api=1&destination=49.432097,27.025952',
    embed: 'https://maps.google.com/maps?q=49.432097,27.025952&z=16&hl=uk&output=embed',
  },
  {
    id: 'vin',
    city: 'Вінниця',
    address: 'Барське шосе, 32',
    note: 'новий автосалон (з жовтня 2025)',
    postal: '21000, Вінницька обл.',
    phones: ['067 356 9009', '098 759 7476'],
    geo: { lat: 49.2361149, lng: 28.4023126 },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Komis+Auto+%D0%92%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8F+%D0%91%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B5+%D1%88%D0%BE%D1%81%D0%B5+32',
    routeUrl: 'https://www.google.com/maps/dir/?api=1&destination=49.2361149,28.4023126',
    embed: 'https://maps.google.com/maps?q=49.2361149,28.4023126&z=16&hl=uk&output=embed',
  },
];

export const messengers = {
  viber: 'viber://chat?number=%2B380960747779',
  telegram: 'https://t.me/Taras_Komis',
  whatsapp: 'https://wa.me/380960747779',
  telegramChannel: 'https://t.me/komis_auto',
};

export const socials = [
  { name: 'Instagram', url: 'https://instagram.com/komis.auto.km', icon: 'Instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/KomisAutoKhm', icon: 'Facebook' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCl6KBSE7oYij8ETcfWU4dPg', icon: 'Youtube' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@komis_auto', icon: 'Music2' },
  { name: 'Telegram', url: 'https://t.me/komis_auto', icon: 'Send' },
];

// Куди надсилати заявки. Задайте PUBLIC_LEAD_ENDPOINT (URL, що приймає POST JSON:
// вебхук CRM, Telegram-бот, Google Apps Script, FormSubmit тощо). Поки не задано —
// форма відкриває поштовий клієнт із заповненим листом на company.email, щоб заявка не загубилась.
export const lead = {
  endpoint: import.meta.env.PUBLIC_LEAD_ENDPOINT || '',
  gtmId: import.meta.env.PUBLIC_GTM_ID || '',
};
