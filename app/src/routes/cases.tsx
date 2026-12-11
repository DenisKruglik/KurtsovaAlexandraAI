import { createFileRoute, Link } from "@tanstack/react-router";

import type { Bilingual, Work } from "../components/site/copy";
import { moreWork, selectedWork } from "../components/site/copy";
import { useLang } from "../components/site/lang";
import { sitePath } from "../lib/site-path";

export const Route = createFileRoute("/cases")({
  head: () => ({
    meta: [
      { title: "All cases | Alexandra Kurtsova" },
      {
        name: "description",
        content:
          "Every case by direction: AI content, automation and chatbots, avatars, vibe coding, presentations, full-cycle brand work.",
      },
    ],
  }),
  component: CasesPage,
});

const allWork: Work[] = [...selectedWork, ...moreWork];

// Per-case framing for the 1:1 thumbnails: people are anchored high so faces
// stay inside, screenshots keep their top, products stay centred.
const thumbPosition: Record<string, string> = {
  "paper-couture": "center 18%",
  "satin-motion": "center 16%",
  "pearl-skin": "center 34%",
  "street-walk": "center 20%",
  "armchair-card": "center 42%",
  "truck-branding": "center 46%",
  "portfolio-site": "center 38%",
  "secretary-bot": "center 16%",
  "health-bot": "center 28%",
  "avatar-video": "center 32%",
  "coin-gown": "center 18%",
  "perfume-noir": "center 48%",
  "atelier-banner": "center 42%",
  "gamma-deck": "center 38%",
};


const groups: { id: string; title: Bilingual; keys: string[] }[] = [
  {
    id: "content",
    title: { en: "AI content", ru: "AI-контент" },
    keys: [
      "paper-couture",
      "satin-motion",
      "pearl-skin",
      "street-walk",
      "armchair-card",
      "coin-gown",
      "perfume-noir",
      "atelier-banner",
    ],
  },
  {
    id: "automation",
    title: { en: "Automation and chatbots", ru: "Автоматизация и чат-боты" },
    keys: ["secretary-bot", "health-bot"],
  },
  {
    id: "avatars",
    title: { en: "AI avatars", ru: "AI-аватары" },
    keys: ["avatar-video"],
  },
  {
    id: "vibe",
    title: { en: "Vibe coding", ru: "Вайб-кодинг" },
    keys: ["portfolio-site"],
  },
  {
    id: "presentations",
    title: { en: "Presentations", ru: "Презентации" },
    keys: ["gamma-deck"],
  },
  {
    id: "full-cycle",
    title: { en: "Full-cycle brand work", ru: "Комплексная работа с брендом" },
    keys: ["truck-branding"],
  },
];

function CasesPage() {
  const { lang, setLang } = useLang();
  const pick = (value: Bilingual) => value[lang];
  const byKey = new Map(allWork.map((work) => [work.key, work]));

  return (
    <div className="ak-page">
      <header className="ak-nav">
        <div className="ak-wrap ak-nav-in">
          <Link className="ak-mark" to="/">
            Alexandra Kurtsova
          </Link>
          <nav className="ak-nav-links" aria-label="Sections">
            <Link className="ak-nav-link" to="/">
              {lang === "en" ? "Home" : "Главная"}
            </Link>
            <a className="ak-nav-link" href={`${sitePath("/")}#services`}>
              {lang === "en" ? "Services" : "Услуги"}
            </a>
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
              <h1 className="ak-sec-title">{lang === "en" ? "All cases" : "Все кейсы"}</h1>
              <span className="ak-sec-meta">
                {lang === "en" ? "14 projects" : "14 проектов"}
              </span>
            </div>
            <p className="ak-brand-lead">
              {lang === "en"
                ? "Every project grouped by direction. The strongest eight sit on the home page, the rest live here so nothing is lost."
                : "Все проекты по направлениям. Восемь самых сильных стоят на главной, остальные живут здесь, чтобы ничего не пропало."}
            </p>

            <div className="ak-cases">
              {groups.map((group) => (
                <section className="ak-cases-group" key={group.id}>
                  <h2 className="ak-cases-group-title">{pick(group.title)}</h2>
                  <div className="ak-cases-list">
                    {group.keys.map((key) => {
                      const work = byKey.get(key);
                      if (!work) return null;
                      return (
                        <Link
                          className="ak-cases-row"
                          key={key}
                          to="/work/$slug"
                          params={{ slug: key }}
                        >
                          <span className="ak-cases-thumb">
                            <img
                              src={work.src}
                              alt=""
                              loading="lazy"
                              style={{ objectPosition: thumbPosition[key] ?? "center" }}
                            />
                          </span>
                          <span className="ak-cases-text">
                            <span className="ak-cases-name">{pick(work.title)}</span>
                            <span className="ak-cases-niche">{pick(work.niche)}</span>
                          </span>
                          <span className="ak-cases-year">{work.year}</span>
                        </Link>
                      );
                    })}
                  </div>
                </section>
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
              {lang === "en" ? "Home" : "Главная"}
            </Link>
          </div>
          <div className="ak-foot-col ak-foot-contact">
            <a href="mailto:sashak-70@mail.ru">sashak-70@mail.ru</a>
            <a href="https://t.me/Sash55_5" target="_blank" rel="noreferrer">
              @Sash55_5
            </a>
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
