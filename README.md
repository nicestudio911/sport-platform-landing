## Play Together Landing

Едностраничен лендинг за приложението Play Together, което помага на хората да намират спортни партньори и събития наблизо. Изграден е с Next.js 14 (App Router) и Tailwind CSS и е готов за разгръщане във Vercel.

### Структура

- `app/` – App Router с глобален layout и основната страница.
- `public/mockup.png` – placeholder илюстрация за hero секцията.
- `tailwind.config.ts` и `postcss.config.mjs` – конфигурация за Tailwind CSS 3.

### Команди за разработка

```bash
npm install
npm run dev
```

Приложението ще бъде достъпно на `http://localhost:3000`.

### Команди за продукция

```bash
npm run build
npm start
```

### Деплой във Vercel

```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

Алтернативно можеш да свържеш репозиторито директно в [Vercel Dashboard](https://vercel.com/new).
