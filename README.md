# Estem Dental Clinic — Website Redesign (Brandbook v3)

Официальный редизайн сайта стоматологической клиники **Estem** (ТОО «DAMU DENTAL», г. Астана, пр. Ракымжан Кошкарбаев, 2).

## Ключевые особенности
- **100% соответствие 42-страничному брендбуку Estem (BrandForma):**
  - Фирменная палитра: `#172535` (Deep Navy), `#A9D2D3` (Tiffany), `#F3ECE6` (Warm Cream), `#FFFFFF` (White).
  - Гарнитура `TT Hoves` (`Medium 500` + `Regular 400`), оптимизированный подмножеством WOFF2 (`78.8 КБ` вместо `981 КБ` OTF, поддержка кириллицы, казахского алфавита и `₸`).
  - Фирменный знак-клевер с искрой, архитектурный паттерн из литеры `m`, слоган «Цель — идеал» и 4 ценности бренда.
- **Интерактивная главная страница (`index.html` + `kz/index.html`):**
  - Полноэкранный редакционный `100svh` Hero с адаптивной плавающей шапкой, живым статусом работы и точками входа в кейсы и видеоотзыв.
  - 7 интерактивных табов процедур с открытым прайсом.
  - Перетаскиваемый слайдер «До ↔ После» + галерея из 10 реальных клинических кейсов с фильтрацией и Lightbox `<dialog>`.
  - Все 8 реальных врачей клиники Estem + реальные фото команды и интерьеров.
  - 5-шаговый квиз, фасады видеоотзывов Kinescope (zero eager iframe bloat), ленивая карта, валидация форм и доступность (WCAG AA).
- **Готово к деплою на Vercel и статический хостинг (Plesk / nginx):**
  - Без сборщика (zero build step), чистый HTML5 / CSS3 / Vanilla ES6+.
  - Настроены `vercel.json` (security headers + immutable caching), `manifest.json`, `robots.txt`, `sitemap.xml`, `404.html`, `privacy-policy.html`, `public-offer.html`.

## Деплой на Vercel
Подключите этот репозиторий в [Vercel](https://vercel.com/new) (Framework Preset: **Other**, Build Command: пусто, Output Directory: `.`).
