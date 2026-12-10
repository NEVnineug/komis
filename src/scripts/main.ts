// Клієнтська логіка сайту: навігація, модальне вікно, форми заявок, анімації появи.
type Dict = Record<string, string>;
declare global { interface Window { dataLayer?: unknown[]; __KOMIS__: { endpoint: string; email: string } } }

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
document.documentElement.classList.remove('no-js');

/* ---------- header ---------- */
const hdr = $('[data-hdr]');
const mbar = $('[data-mbar]');
const onScroll = () => {
  const y = window.scrollY;
  hdr?.classList.toggle('is-scrolled', y > 8);
  mbar?.classList.toggle('is-on', y > 420);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* dropdowns: hover on desktop, click/keyboard everywhere */
const dds = $$('[data-dd]');
const closeAll = (except?: Element) => dds.forEach((d) => { if (d !== except) { d.classList.remove('is-open'); $('button', d)?.setAttribute('aria-expanded', 'false'); } });
dds.forEach((dd) => {
  const btn = $('button', dd)!;
  let t: number | undefined;
  const open = () => { closeAll(dd); dd.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
  const close = () => { dd.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => (dd.classList.contains('is-open') ? close() : open()));
  dd.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) { clearTimeout(t); open(); } });
  dd.addEventListener('mouseleave', () => { if (matchMedia('(hover:hover)').matches) t = window.setTimeout(close, 160); });
  dd.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Escape') { close(); btn.focus(); } });
  dd.addEventListener('focusout', (e) => { if (!dd.contains((e as FocusEvent).relatedTarget as Node)) close(); });
});
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('[data-dd]')) closeAll(); });

/* ---------- overlays (drawer + modal) ---------- */
let lastFocus: HTMLElement | null = null;
const lock = (on: boolean) => { document.documentElement.style.overflow = on ? 'hidden' : ''; };
function openOverlay(el: HTMLElement) {
  lastFocus = document.activeElement as HTMLElement;
  el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); lock(true);
  setTimeout(() => ($('input:not([type=hidden]), button', el) as HTMLElement | null)?.focus(), 60);
}
function closeOverlay(el: HTMLElement) {
  el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); lock(false);
  lastFocus?.focus();
}
const drawer = $('[data-drawer]');
$$('[data-drawer-open]').forEach((b) => b.addEventListener('click', () => { drawer && openOverlay(drawer); b.setAttribute('aria-expanded', 'true'); }));
$$('[data-drawer-close]').forEach((b) => b.addEventListener('click', () => { drawer && closeOverlay(drawer); $('[data-drawer-open]')?.setAttribute('aria-expanded', 'false'); }));

const modal = $('[data-modal]');
function resetForm(scope: ParentNode) {
  $$('form[data-lead-form]', scope).forEach((f) => { f.classList.remove('is-sent'); (f as HTMLFormElement).reset(); (f.nextElementSibling as HTMLElement)?.classList.remove('is-on'); });
}
document.addEventListener('click', (e) => {
  const trg = (e.target as Element).closest<HTMLElement>('[data-lead]');
  if (!trg || !modal) return;
  e.preventDefault();
  const d = trg.dataset;
  resetForm(modal);
  $('[data-modal-title]', modal)!.textContent = d.leadTitle || 'Замовити дзвінок';
  $('[data-modal-sub]', modal)!.textContent = d.leadSub || 'Залиште номер — менеджер передзвонить і відповість на всі питання.';
  const carBox = $('[data-modal-car]', modal)!;
  if (d.leadCar || d.leadMeta) {
    carBox.hidden = false;
    const img = $('[data-modal-car-img]', modal) as HTMLImageElement;
    img.hidden = !d.leadImg;
    if (d.leadImg) img.src = d.leadImg; else img.removeAttribute('src');
    $('[data-modal-car-name]', modal)!.textContent = d.leadCar || '';
    $('[data-modal-car-meta]', modal)!.textContent = d.leadMeta || '';
  } else carBox.hidden = true;
  const f = $('form[data-lead-form]', modal) as HTMLFormElement;
  (f.elements.namedItem('form') as HTMLInputElement).value = d.leadForm || 'Модальне вікно';
  let carInput = f.elements.namedItem('car') as HTMLInputElement | null;
  if (!carInput) { carInput = document.createElement('input'); carInput.type = 'hidden'; carInput.name = 'car'; f.append(carInput); }
  carInput.value = d.leadCar || '';
  let det = f.elements.namedItem('details') as HTMLInputElement | null;
  if (!det) { det = document.createElement('input'); det.type = 'hidden'; det.name = 'details'; f.append(det); }
  det.value = d.leadMeta || '';
  const btn = $('button[type=submit]', f)!;
  btn.firstChild!.textContent = d.leadBtn || 'Надіслати заявку';
  openOverlay(modal);
});
$$('[data-modal-close]').forEach((b) => b.addEventListener('click', () => modal && closeOverlay(modal)));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modal?.classList.contains('is-open')) closeOverlay(modal);
  if (drawer?.classList.contains('is-open')) closeOverlay(drawer);
});

/* ---------- attribution (UTM, gclid, fbclid) ---------- */
const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
const qs = new URLSearchParams(location.search);
try {
  const saved: Dict = JSON.parse(sessionStorage.getItem('komis_attr') || '{}');
  ATTR_KEYS.forEach((k) => { const v = qs.get(k); if (v) saved[k] = v; });
  if (!saved.referrer && document.referrer && !document.referrer.includes(location.host)) saved.referrer = document.referrer;
  sessionStorage.setItem('komis_attr', JSON.stringify(saved));
} catch { /* storage недоступний */ }
const attribution = (): Dict => { try { return JSON.parse(sessionStorage.getItem('komis_attr') || '{}'); } catch { return {}; } };

/* ---------- phone mask ---------- */
const digits = (v: string) => v.replace(/\D/g, '');
function formatPhone(v: string) {
  let d = digits(v);
  if (d.startsWith('0')) d = '38' + d;
  else if (d.startsWith('80')) d = '3' + d;
  else if (d && !d.startsWith('380')) d = '380' + d.replace(/^3?8?0?/, '');
  d = d.slice(0, 12);
  const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
  return p.length ? '+' + p.join(' ') : '';
}
document.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.matches?.('input[type=tel]')) {
    el.value = formatPhone(el.value);
    if (digits(el.value).length === 12) { el.removeAttribute('aria-invalid'); el.parentElement?.querySelector('[data-err]')?.setAttribute('hidden', ''); }
  }
});
document.addEventListener('focusin', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.matches?.('input[type=tel]') && !el.value) el.value = '+380 ';
});
document.addEventListener('focusout', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.matches?.('input[type=tel]') && digits(el.value).length <= 3) el.value = '';
});

/* ---------- lead submit ---------- */
async function sendLead(data: Dict) {
  const { endpoint, email } = window.__KOMIS__;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'generate_lead', form_name: data.form });
  if (endpoint) {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return;
  }
  // Резерв, доки не налаштовано endpoint: відкриваємо лист із заявкою, щоб вона не загубилась.
  const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:${email}?subject=${encodeURIComponent('Заявка з сайту: ' + data.form)}&body=${encodeURIComponent(body)}`;
}

document.addEventListener('submit', async (e) => {
  const form = e.target as HTMLFormElement;
  if (!form.matches('[data-lead-form]')) return;
  e.preventDefault();
  const phone = form.elements.namedItem('phone') as HTMLInputElement;
  if (digits(phone.value).length !== 12) {
    phone.setAttribute('aria-invalid', 'true');
    phone.parentElement?.querySelector('[data-err]')?.removeAttribute('hidden');
    phone.focus();
    return;
  }
  const fd = new FormData(form);
  const data: Dict = {};
  fd.forEach((v, k) => { data[k] = String(v); });
  // контекст сторінки (калькулятор, авто тощо)
  const ctx = form.closest<HTMLElement>('[data-lead-context]')?.dataset.leadContext;
  if (ctx) data.context = ctx;
  Object.assign(data, attribution(), { page: location.href, page_title: document.title, sent_at: new Date().toLocaleString('uk-UA') });
  const btn = form.querySelector('button[type=submit]') as HTMLButtonElement;
  btn.disabled = true;
  try {
    await sendLead(data);
    form.classList.add('is-sent');
    const ok = form.nextElementSibling as HTMLElement | null;
    ok?.classList.add('is-on');
    if (!window.__KOMIS__.endpoint) {
      const p = ok?.querySelector('p');
      if (p) p.textContent = 'Ми відкрили лист із вашою заявкою — надішліть його, і менеджер зв’яжеться з вами. Або просто зателефонуйте нам.';
    }
  } catch {
    btn.disabled = false;
    alertBox(form, 'Не вдалося надіслати заявку. Подзвоніть нам або спробуйте ще раз.');
    return;
  }
  btn.disabled = false;
});
function alertBox(form: HTMLElement, msg: string) {
  let el = form.querySelector('.form-alert') as HTMLElement | null;
  if (!el) { el = document.createElement('p'); el.className = 'form-alert field-err'; el.setAttribute('role', 'alert'); form.append(el); }
  el.textContent = msg;
}

/* ---------- reveal on scroll ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io!.unobserve(en.target); } });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
$$('[data-reveal]').forEach((el, i) => {
  if (!io) { el.classList.add('is-in'); return; }
  const delay = el.dataset.reveal ? Number(el.dataset.reveal) : 0;
  if (delay) el.style.transitionDelay = delay + 'ms';
  io.observe(el);
  void i;
});

/* ---------- lite YouTube ---------- */
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-yt]');
  if (!b) return;
  const id = b.dataset.yt;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  f.allowFullscreen = true;
  f.title = b.getAttribute('aria-label') || 'Відео';
  b.replaceChildren(f);
  b.removeAttribute('data-yt');
});

/* ---------- horizontal tracks (prev/next) ---------- */
$$('[data-track-nav]').forEach((nav) => {
  const track = document.getElementById(nav.dataset.trackNav!);
  if (!track) return;
  const step = () => (track.firstElementChild as HTMLElement)?.offsetWidth + 18 || 320;
  $('[data-prev]', nav)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('[data-next]', nav)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
});

/* ---------- lazy map embeds ---------- */
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-map]');
  if (!b) return;
  const f = document.createElement('iframe');
  f.src = b.dataset.map!; f.loading = 'lazy'; f.title = b.dataset.title || 'Мапа'; f.referrerPolicy = 'no-referrer-when-downgrade';
  b.parentElement!.append(f);
  b.remove();
});

export {};
