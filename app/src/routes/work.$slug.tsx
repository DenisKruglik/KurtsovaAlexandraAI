import { createFileRoute, Link } from "@tanstack/react-router";
import { caseCopy, cases, nextCase } from "../components/site/cases";
import { contactLinks, moreWork, selectedWork, type Work } from "../components/site/copy";
import { LeadForm } from "../components/site/lead-form";
import { useLang } from "../components/site/lang";
import { sitePath } from "../lib/site-path";

const allWork: Work[] = [...selectedWork, ...moreWork];

export const Route = createFileRoute("/work/$slug")({
  head: ({ params }) => {
    const item = cases[params.slug];
    const work = allWork.find((frame) => frame.key === params.slug);
    const title = work ? `${work.title.en} | Alexandra Kurtsova` : "Case | Alexandra Kurtsova";
    const description = item
      ? item.lead.en
      : "Editorial campaign stills, product sets and content systems for creative industries and B2B teams.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CasePage,
});

const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5M12 4V11" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

function CasePage() {
  const { slug } = Route.useParams();
  const { lang, setLang } = useLang();
  const item = cases[slug];
  const work = allWork.find((frame) => frame.key === slug);
  const pick = (value: { en: string; ru: string }) => value[lang];

  if (!item || !work) {
    return (
      <div className="ak-page">
        <div className="ak-wrap ak-case-missing">
          <h1>{pick(caseCopy.notFound)}</h1>
          <Link to="/">{pick(caseCopy.notFoundCta)}</Link>
        </div>
      </div>
    );
  }

  const following = nextCase(slug);

  return (
    <div className="ak-page">
      <header className="ak-nav">
        <div className="ak-wrap ak-nav-in">
          <Link className="ak-mark" to="/">
            Alexandra Kurtsova
          </Link>
          <nav className="ak-nav-links" aria-label="Sections">
            <Link className="ak-nav-link" to="/">
              {pick(caseCopy.backLabel)}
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
        <article className="ak-case">
          <div className="ak-wrap">
            <div className="ak-case-top">
              <span>
                {pick(caseCopy.kicker)} / {pick(item.kicker)}
              </span>
              <span>{item.year}</span>
            </div>
            <h1 className="ak-case-title">{pick(work.title)}</h1>
            <p className="ak-case-lead">{pick(item.lead)}</p>

            <figure className="ak-case-hero">
              <img
                src={work.src}
                alt={`${pick(work.title)}, ${pick(work.niche)}`}
                width={1400}
                height={1000}
                loading="eager"
              />
            </figure>

            {item.gallery && item.gallery.length > 0 ? (
              <div className="ak-case-gallery">
                {item.gallery.map((shot) => (
                  <figure className="ak-case-shot" key={shot.src}>
                    <img src={shot.src} alt={pick(shot.caption)} loading="lazy" />
                    <figcaption>{pick(shot.caption)}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}

            <div className="ak-case-body">
              <div>
                <div className="ak-case-label">{pick(caseCopy.briefLabel)}</div>
                <p className="ak-case-text">{pick(item.brief)}</p>
              </div>
              <div className="ak-case-facts">
                <div className="ak-case-fact">
                  <span>{pick({ en: "Sector", ru: "Категория" })}</span>
                  <span>{pick(work.niche)}</span>
                </div>
                {item.facts.map((fact) => (
                  <div className="ak-case-fact" key={fact.k.en}>
                    <span>{pick(fact.k)}</span>
                    <span>{pick(fact.v)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ak-case-steps">
              <div className="ak-case-label">{pick(caseCopy.processLabel)}</div>
              {item.steps.map((step) => (
                <div className="ak-case-step" key={step.label.en}>
                  <div className="ak-case-step-label">{pick(step.label)}</div>
                  <p className="ak-case-step-text">{pick(step.text)}</p>
                </div>
              ))}
            </div>

            <div className="ak-case-result">
              <div>
                <div className="ak-case-label">{pick(caseCopy.resultLabel)}</div>
                <p>{pick(item.result)}</p>
              </div>
              <div>
                <div className="ak-case-label">{pick(caseCopy.deliveredLabel)}</div>
                <ul className="ak-case-delivered">
                  {item.delivered.map((line) => (
                    <li key={line.en}>{pick(line)}</li>
                  ))}
                </ul>
              </div>
            </div>

            {item.links && item.links.length > 0 ? (
              <div className="ak-case-links">
                {item.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {pick(link.label)}
                  </a>
                ))}
              </div>
            ) : null}

            <LeadForm service={`${pick(work.title)} / ${pick(work.niche)}`} lang={lang} />

            <div className="ak-case-next">
              <span className="ak-case-next-label">{pick(caseCopy.nextLabel)}</span>
              <Link className="ak-case-next-link" to="/work/$slug" params={{ slug: following.slug }}>
                {following.slug === slug
                  ? pick(caseCopy.backLabel)
                  : pick(allWork.find((frame) => frame.key === following.slug)?.title ?? {
                      en: "Work",
                      ru: "Работы",
                    })}
                <Arrow size={22} />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <footer>
        <div className="ak-wrap ak-foot">
          <div className="ak-foot-col">
            <span>Alexandra Kurtsova</span>
            <Link className="ak-foot-top" to="/">
              {pick(caseCopy.backLabel)}
            </Link>
          </div>
          <div className="ak-foot-col ak-foot-contact">
            <a href={contactLinks.telegram} target="_blank" rel="noreferrer">
              {contactLinks.telegramLabel}
            </a>
            <a href={contactLinks.instagram} target="_blank" rel="noreferrer">
              {contactLinks.instagramLabel}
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
