import Image from "next/image";

const features = [
  {
    title: "🏋️‍♂️ Партньори",
    description: "Намираш хора по спорт, ниво и локация.",
  },
  {
    title: "📅 Организация",
    description: "Планирай и следи събитията си с напомняния.",
  },
  {
    title: "⭐ Репутация",
    description: "Изграждай профил и история на участия.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-24 sm:px-8 lg:px-12">
        <header className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-600 ring-1 ring-inset ring-blue-100">
              Спортна общност наблизо
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Намирай хора за спорт наблизо
            </h1>
            <p className="text-lg text-slate-600 sm:text-xl">
              Организирай тренировки и спортни събития с хора на твоето ниво.
              Управлявай групи, получавай напомняния и следи прогреса си заедно
              с други спортни ентусиасти.
            </p>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-xl shadow-blue-100/50 backdrop-blur">
              <h2 className="text-xl font-semibold text-slate-900">
                Запиши се за ранни новини
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Въведи имейла си и стани част от първите, които ще пробват Sport
                Platform.
              </p>
              <form
                action="https://aleeas.us15.list-manage.com/subscribe/post?u=23b276a6ba5db40b9fa0e76ba&id=a2b1c17082&f_id=00e9c2e1f0"
                method="post"
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label htmlFor="email" className="sr-only">
                  Имейл адрес
                </label>
                <input
                  id="email"
                  name="EMAIL"
                  type="email"
                  required
                  placeholder="Твоят имейл"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-soft-lg transition hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-auto"
                >
                  Абонирай се
                </button>
              </form>
              <p className="mt-3 text-xs text-slate-400">
                Използваме Mailchimp. Можеш да се отпишеш по всяко време.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-10 -top-10 hidden h-56 w-56 rounded-full bg-blue-100 blur-3xl lg:block" />
            <div className="absolute -right-10 bottom-0 hidden h-44 w-44 rounded-full bg-blue-200 blur-3xl lg:block" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-blue-100">
              <Image
                src="/mockup.png"
                alt="Мобилно приложение Sport Platform"
                width={900}
                height={700}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </header>

        <section className="mt-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-lg font-semibold uppercase tracking-wide text-blue-600">
              Защо Sport Platform
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Създадена за активни хора, които търсят компания
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              От тенис до йога — намираш партньори, организираш тренировки и
              изграждаш доверие в общността.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-100 backdrop-blur transition hover:-translate-y-1 hover:shadow-blue-100/60"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-base text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>© 2025 Sport Platform. Всички права запазени.</p>
          <p className="text-slate-400">
            Създадено с Next.js и Tailwind CSS за бърз старт.
          </p>
        </div>
      </footer>
    </main>
  );
}
