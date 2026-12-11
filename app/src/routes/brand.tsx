import { createFileRoute, Link } from "@tanstack/react-router";

import { useLang } from "../components/site/lang";
import { sitePath } from "../lib/site-path";

export const Route = createFileRoute("/brand")({
  head: () => ({
    meta: [
      { title: "Brand assets | Alexandra Kurtsova" },
      {
        name: "description",
        content:
          "Logo files for the brands in this portfolio: vector and PNG, with short usage rules.",
      },
    ],
  }),
  component: BrandPage,
});

const rules = [
  {
    k: { en: "01 Clear space", ru: "01 Охранное поле" },
    v: {
      en: "Keep a margin equal to the height of the V mark on every side. Nothing enters it: no text, no photos, no other marks.",
      ru: "Оставляйте вокруг поля, равное высоте знака V. Внутрь ничего не заходит: ни текст, ни фото, ни другие знаки.",
    },
  },
  {
    k: { en: "02 Minimum size", ru: "02 Минимальный размер" },
    v: {
      en: "120 px wide on screen, 24 mm in print. Below that the car outline and the thin letters fill in.",
      ru: "120 px по ширине на экране, 24 мм в печати. Ниже контур машины и тонкие буквы слипаются.",
    },
  },
  {
    k: { en: "03 Background", ru: "03 Фон" },
    v: {
      en: "Dark grounds only: navy #0D2B45, black or a dark photo with a scrim. The white Rental disappears on light backgrounds.",
      ru: "Только тёмный фон: тёмно-синий #0D2B45, чёрный или затемнённое фото. Белое Rental исчезает на светлом.",
    },
  },
  {
    k: { en: "04 Colour", ru: "04 Цвет" },
    v: {
      en: "Keep the original pair: teal #4FD3D8 for the car outline and VIA, white for Rental. No recolouring, no gradients, no shadows.",
      ru: "Сохраняйте исходную пару: бирюза #4FD3D8 для контура машины и VIA, белый для Rental. Без перекраски, градиентов и теней.",
    },
  },
  {
    k: { en: "05 Proportions", ru: "05 Пропорции" },
    v: {
      en: "Scale proportionally. Do not stretch, rotate, re-space the words or separate the car outline from the wordmark.",
      ru: "Масштабируйте пропорционально. Не растягивайте, не поворачивайте, не меняйте трекинг и не отрывайте контур машины от надписи.",
    },
  },
  {
    k: { en: "06 What to send to print", ru: "06 Что отдавать в печать" },
    v: {
      en: "The PNG is 739 by 300 and suits web and slides. For large format, ask the brand owner for the vector file.",
      ru: "PNG 739 на 300 подходит для веба и презентаций. Для крупного формата запросите у владельца бренда векторный файл.",
    },
  },
];

function BrandPage() {
  const { lang, setLang } = useLang();
  const pick = (value: { en: string; ru: string }) => value[lang];

  return (
    <div className="ak-page">
      <header className="ak-nav">
        <div className="ak-wrap ak-nav-in">
          <Link className="ak-mark" to="/">
            Alexandra Kurtsova
          </Link>
          <nav className="ak-nav-links" aria-label="Sections">
            <Link className="ak-nav-link" to="/">
              {lang === "en" ? "All work" : "Все работы"}
            </Link>
            <a className="ak-nav-link" href={`${sitePath("/")}#contact`}>
              {lang === "en" ? "Contact" : "Контакты"}
            </a>
          </nav>
          <div className="ak-nav-right">
            <div className="ak-lang" role="group" aria-label="Language">
              <button type="button" data-on={lang === "en"} onClick={() => setLang("en")}>
                EN
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" data-on={lang === "ru"} onClick={() => setLang("ru")}>
                RU
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="ak-sec">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h1 className="ak-sec-title">
                {lang === "en" ? "Brand assets" : "Бренд-материалы"}
              </h1>
              <span className="ak-sec-meta">{lang === "en" ? "PNG" : "PNG"}</span>
            </div>
            <p className="ak-brand-lead">
              {lang === "en"
                ? "Logo files for VIA Rental, the lorry brand from the livery case. One file, the original artwork, free to download with the rules below."
                : "Файлы логотипа VIA Rental, бренда тягачей из кейса с ливреей. Один файл, исходная графика, скачивается свободно, правила ниже."}
            </p>

            <div className="ak-brand-grid">
              <article className="ak-brand-card">
                <div className="ak-brand-previews">
                  <div className="ak-brand-plate" data-tone="dark">
                    <img src={sitePath("/brand/via-rental.png")} alt="VIA Rental" loading="lazy" />
                  </div>
                </div>
                <div className="ak-brand-body">
                  <h2 className="ak-brand-title">VIA Rental</h2>
                  <p className="ak-brand-note">
                    {lang === "en"
                      ? "Truck livery mark as supplied: teal car outline, teal VIA, white Rental. Use on dark grounds only."
                      : "Знак ливреи тягача в исходном виде: бирюзовый контур машины, бирюзовое VIA, белое Rental. Только на тёмном фоне."}
                  </p>
                  <div className="ak-brand-links">
                    <a href={sitePath("/brand/via-rental.png")} download>
                      PNG
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <div className="ak-brand-cta">
              <a className="ak-brand-zip" href={sitePath("/brand/via-rental.png")} download>
                {lang === "en" ? "Download the logo" : "Скачать логотип"}
              </a>
              <span className="ak-brand-note">
                {lang === "en" ? "1 file, 72 KB" : "1 файл, 72 КБ"}
              </span>
            </div>
          </div>
        </section>

        <section className="ak-sec">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">
                {lang === "en" ? "How to use it" : "Как использовать"}
              </h2>
              <span className="ak-sec-meta">
                {lang === "en" ? "6 rules" : "6 правил"}
              </span>
            </div>
            <div className="ak-brand-rules">
              {rules.map((rule) => (
                <div className="ak-brand-rule" key={rule.k.en}>
                  <div className="ak-brand-rule-k">{pick(rule.k)}</div>
                  <p>{pick(rule.v)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="ak-wrap ak-foot">
          <div className="ak-foot-col">
            <span>Alexandra Kurtsova</span>
            <Link className="ak-foot-top" to="/">
              {lang === "en" ? "All work" : "Все работы"}
            </Link>
          </div>
          <div className="ak-foot-col ak-foot-contact">
            <span className="ak-foot-label">
              {lang === "en" ? "Ask about files" : "Вопрос по файлам"}
            </span>
            <a href="mailto:sashak-70@mail.ru">sashak-70@mail.ru</a>
          </div>
          <div className="ak-foot-right">
            <a className="ak-foot-top" href={`${sitePath("/")}#contact`}>
              {lang === "en" ? "Start a project" : "Обсудить проект"}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
