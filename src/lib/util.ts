import carsData from '../data/cars.json';

export type Car = {
  slug: string; name: string; brand: string; model: string;
  price: number; oldPrice: number | null; lease: number | null;
  year?: number; mileage?: number; engine?: number; fuel?: string; gearbox?: string; drive?: string;
  body?: string; origin?: string; city?: string; vin?: string;
  img: string; thumb: string; gallery: string[];
  equipment: [string, string][]; options: [string, string][];
};

export const cars = carsData as Car[];

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Внутрішнє посилання з урахуванням base path (для превʼю на GitHub Pages). */
export const u = (path: string) => (path.startsWith('/') ? BASE + path : path);

export const money = (n: number) => '$' + n.toLocaleString('uk-UA').replace(/\s/g, ' ');
export const num = (n: number) => n.toLocaleString('uk-UA').replace(/\s/g, ' ');
export const km = (n?: number) => (n == null ? '' : n >= 1000 ? `${Math.round(n / 1000)} тис. км` : `${n} км`);

export const originLabel: Record<string, string> = { 'Європа': 'з Європи', 'США': 'з США', 'Україна': 'Україна' };
export const originDot: Record<string, string> = { 'Європа': 'dot--eu', 'США': 'dot--us', 'Україна': 'dot--ua' };

export const carTitle = (c: Car) => `${c.name}${c.year ? ', ' + c.year : ''}`;
export const carSpecLine = (c: Car) =>
  [c.year && `${c.year} р.`, c.mileage != null && km(c.mileage), c.fuel, c.engine && `${c.engine} л`, c.gearbox].filter(Boolean).join(' · ');

export const initials = (name: string) => name.trim().charAt(0).toUpperCase();

export const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
};
