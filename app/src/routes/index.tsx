import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { caseCopy } from "../components/site/cases";
import { brands, clientsCopy, testimonials } from "../components/site/blocks";
import { useLang } from "../components/site/lang";
import { LeadForm } from "../components/site/lead-form";
import { sitePath } from "../lib/site-path";
import {
  allFrames,
  archive,
  contactLinks,
  copy,
  films,
  selectedWork,
  type Work,
} from "../components/site/copy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#f1f0eb" },
      {
        name: "description",
        content: copy.meta.description.ru,
      },
    ],
    links: [
      { rel: "icon", href: sitePath("/assets/head/favicon.ico"), sizes: "any" },
      { rel: "icon", type: "image/png", href: sitePath("/assets/head/favicon-32.png"), sizes: "32x32" },
      { rel: "apple-touch-icon", href: sitePath("/assets/head/apple-touch-icon.png") },
      { rel: "manifest", href: sitePath("/site.webmanifest") },
    ],
  }),
  component: Index,
});

const ArrowUpRight = () => (
  <svg className="ak-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5M12 4V11" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const ArrowDown = () => (
  <svg className="ak-arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 3V13M8 13L4 9M8 13L12 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const Plus = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 3V13M3 8H13" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

// Real client quotes are not in yet. Flip to true to bring the block back.
const SHOW_TESTIMONIALS = true;

function Index() {
  const { lang, setLang } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [leadIndex, setLeadIndex] = useState<number | null>(null);

  const c = copy;
  const pick = (value: { en: string; ru: string }) => value[lang];

  const openFrame = useCallback((frame: Work) => {
    const index = allFrames.findIndex((item) => item.key === frame.key);
    setOpenIndex(index >= 0 ? index : null);
  }, []);

  const step = useCallback((direction: number) => {
    setOpenIndex((current) => {
      if (current === null) return null;
      const next = (current + direction + allFrames.length) % allFrames.length;
      return next;
    });
  }, []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("ak-locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("ak-locked");
    };
  }, [openIndex, step]);



  const open = openIndex === null ? null : allFrames[openIndex];

  return (
    <div className="ak-page" id="top">
      <header className="ak-nav">
        <div className="ak-wrap ak-nav-in">
          <a className="ak-mark" href="#top">
            Alexandra Kurtsova
          </a>
          <nav className="ak-nav-links" aria-label="Sections">
            <a className="ak-nav-link" href="#work">
              {pick(c.nav.work)}
            </a>
            <a className="ak-nav-link" href="#services">
              {pick(c.nav.services)}
            </a>
            <a className="ak-nav-link" href="#about">
              {pick(c.nav.about)}
            </a>
            <a className="ak-nav-link" href="#contact">
              {pick(c.nav.contact)}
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
            <a className="ak-nav-cta" href="#contact">
              {pick(c.nav.start)}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="ak-hero">
          <div className="ak-wrap ak-hero-grid">
            <div className="ak-hero-col">
              <div className="ak-eyebrow ak-rise">{pick(c.hero.eyebrow)}</div>
              <div className="ak-hero-copy">
                <h1 className={`ak-h1 ak-rise ak-rise-2${lang === "ru" ? " is-ru" : ""}`}>
                  {pick(c.hero.title)}
                </h1>
                <p className="ak-hero-sub ak-rise ak-rise-3">{pick(c.hero.sub)}</p>
              </div>
              <div className="ak-hero-cta ak-rise ak-rise-4">
                <a className="ak-cta-block" href="#contact">
                  {pick(c.hero.primary)}
                  <span className="ak-arrow">
                    <ArrowUpRight />
                  </span>
                </a>
                <a className="ak-link-quiet" href="#work">
                  {pick(c.hero.secondary)}
                  <ArrowDown />
                </a>
              </div>
            </div>
            <figure className="ak-portrait ak-rise ak-rise-3">
              <div className="ak-portrait-frame">
                <img
                  src={sitePath("/assets/portrait.jpg")}
                  alt="Alexandra Kurtsova in a studio, self portrait"
                  width={1084}
                  height={1451}
                  loading="eager"
                />
              </div>
              <figcaption>
                <span>{pick(c.hero.caption)}</span>
                <span>{pick(c.hero.captionRight)}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="ak-caps">
          <div className="ak-wrap ak-caps-in">
            {c.capabilities.items.map((item) => (
              <span key={item.en}>{pick(item)}</span>
            ))}
          </div>
        </div>

        <section className="ak-sec" id="film">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.films.title)}</h2>
              <span className="ak-sec-meta">{pick(c.films.meta)}</span>
            </div>
            <div className="ak-films">
              {films.map((film) => (
                <figure className="ak-film" key={film.key}>
                  <button
                    type="button"
                    className="ak-frame-btn ak-film-btn"
                    onClick={() => openFrame(film)}
                    aria-label={`${pick(caseCopy.openLabel)}: ${pick(film.title)}`}
                  >
                    <img
                      src={film.poster}
                      alt={`${pick(film.title)}, ${pick(film.niche)}`}
                      loading="lazy"
                    />
                    <span className="ak-play">
                      <Plus />
                      {pick(film.niche)}
                    </span>
                  </button>
                  <figcaption className="ak-film-cap">
                    <span>{pick(film.title)}</span>
                    <span>{film.year}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-sec" id="work">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.work.title)}</h2>
              <span className="ak-sec-meta">{pick(c.work.meta)}</span>
            </div>
            <div className="ak-work-grid">
              {selectedWork.map((frame, i) => (
                <figure className="ak-work" key={frame.key}>
                  <Link
                    to="/work/$slug"
                    params={{ slug: frame.key }}
                    className="ak-frame-btn"
                    aria-label={`${pick(caseCopy.openLabel)}: ${pick(frame.title)}`}
                  >
                    <img
                      src={frame.src}
                      alt={`${pick(frame.title)}, ${pick(frame.niche)}`}
                      style={{ aspectRatio: frame.ratio }}
                      loading={i < 2 ? "eager" : "lazy"}
                    />
                  </Link>
                  <figcaption className="ak-work-cap">
                    <span className="ak-work-idx">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="ak-work-name">{pick(frame.title)}</span>
                      <span className="ak-work-niche" style={{ display: "block" }}>
                        {pick(frame.niche)}
                      </span>
                    </span>
                    <span className="ak-work-year">{frame.year}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-statement">
          <div className="ak-wrap ak-statement-in">
            <h2>
              {pick(c.statement.line1)}
              <span>{pick(c.statement.line2)}</span>
            </h2>
            <p>{pick(c.statement.body)}</p>
          </div>
        </section>

        <section className="ak-sec" id="services">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.services.title)}</h2>
              <span className="ak-sec-meta">05</span>
            </div>
            <div className="ak-rows">
              {c.services.items.map((item, i) => (
                <div className="ak-row" key={item.n}>
                  <span className="ak-row-n">{item.n}</span>
                  <Link
                    className="ak-row-title-link"
                    to="/work/$slug"
                    params={{ slug: item.to }}
                  >
                    <h3 className="ak-row-title">{pick(item.title)}</h3>
                    <span className="ak-row-arrow">
                      <ArrowUpRight />
                    </span>
                  </Link>
                  <p className="ak-row-desc">{pick(item.desc)}</p>
                  <button
                    type="button"
                    className="ak-row-cta"
                    onClick={() => setLeadIndex(leadIndex === i ? null : i)}
                    aria-expanded={leadIndex === i}
                  >
                    {pick(c.services.ask)}
                  </button>
                </div>
              ))}
            </div>

            {leadIndex !== null ? (
              <LeadForm
                service={`${pick(c.services.items[leadIndex].title)} / Alexandra Kurtsova`}
                lang={lang}
                autoFocus
              />
            ) : null}
          </div>
        </section>

        <section className="ak-sec" id="audience">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.audience.title)}</h2>
              <span className="ak-sec-meta">{pick(c.audience.meta)}</span>
            </div>
            <div className="ak-audience">
              {c.audience.items.map((item) => (
                <div className="ak-audience-item" key={item.k.en}>
                  <div className="ak-audience-k">{pick(item.k)}</div>
                  <p>{pick(item.v)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-sec">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.archive.title)}</h2>
            </div>
            <div className="ak-rail">
              {archive.map((frame) => (
                <figure
                  className="ak-rail-item"
                  key={frame.key}
                  data-kind={frame.kind ?? "image"}
                >
                  <button
                    type="button"
                    className="ak-frame-btn"
                    onClick={() => openFrame(frame)}
                    aria-label={`${pick(c.work.open)}: ${pick(frame.title)}`}
                  >
                    <img
                      src={frame.src}
                      alt={`${pick(frame.title)}, ${pick(frame.niche)}`}
                      style={frame.kind === "video" ? undefined : { aspectRatio: "auto" }}
                      loading="lazy"
                    />
                    {frame.kind === "video" ? (
                      <span className="ak-play">
                        <Plus />
                        {pick(frame.niche)}
                      </span>
                    ) : null}
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {SHOW_TESTIMONIALS ? (
          <section className="ak-sec" id="clients">
            <div className="ak-wrap">
              <div className="ak-sec-head">
                <h2 className="ak-sec-title">{pick(clientsCopy.title)}</h2>
                <span className="ak-sec-meta">{pick(clientsCopy.meta)}</span>
              </div>
              <div className="ak-clients">
                {testimonials.map((item) => (
                  <figure className="ak-quote-lead" key={item.author.en + item.role.en}>
                    <span className="ak-quote-mark" aria-hidden="true">
                      &ldquo;
                    </span>
                    <blockquote>{pick(item.quote)}</blockquote>
                    <figcaption>
                      <span className="ak-quote-author">{pick(item.author)}</span>
                      <span className="ak-quote-role">{pick(item.role)}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="ak-logos">
                {brands.map((brand) => (
                  <div className="ak-logo" key={brand.name} data-brand={brand.mark}>
                    <img
                      src={brand.src}
                      alt={brand.name}
                      className={brand.mark === "cafe-sign" ? "ak-cafe-logo" : "ak-via-logo"}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="ak-sec" id="about">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.about.title)}</h2>
              <span className="ak-sec-meta">Minsk</span>
            </div>
            <div className="ak-letter">
              <p className="ak-lead">{pick(c.about.lead)}</p>
              <p>{pick(c.about.p1)}</p>
              <p>{pick(c.about.p2)}</p>
            </div>
            <div className="ak-facts">
              {c.about.facts.map((fact) => (
                <div key={fact.k.en}>
                  <div className="ak-fact-k">{pick(fact.k)}</div>
                  <div className="ak-fact-v">{pick(fact.v)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-sec">
          <div className="ak-wrap">
            <div className="ak-sec-head">
              <h2 className="ak-sec-title">{pick(c.process.title)}</h2>
              <span className="ak-sec-meta">4 steps</span>
            </div>
            <div className="ak-steps">
              {c.process.steps.map((item) => (
                <div className="ak-step" key={item.n}>
                  <div className="ak-step-n">{item.n}</div>
                  <h3 className="ak-step-title">{pick(item.title)}</h3>
                  <p className="ak-step-text">{pick(item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ak-contact" id="contact">
          <div className="ak-wrap">
            <div className="ak-contact-head">
              <div>
                <h2>{pick(c.contact.title)}</h2>
                <a
                  className="ak-contact-cta"
                  href={contactLinks.telegram}
                  target="_blank"
                  rel="noreferrer"
                >
                  {pick(c.contact.cta)}
                  <span className="ak-arrow">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
              <figure className="ak-qr">
                <div className="ak-qr-frame">
                  <img
                    src={sitePath("/media/contact-qr.svg")}
                    alt="QR code for kurtsova.higgsfield.app"
                    width={168}
                    height={168}
                    loading="lazy"
                  />
                </div>
                <figcaption>{pick(c.contact.qr)}</figcaption>
              </figure>
            </div>
            <div className="ak-contact-grid">
              <div className="ak-contact-item">
                <span className="ak-mono">{pick(c.contact.tgLabel)}</span>
                <a
                  className="ak-contact-value"
                  href={contactLinks.telegram}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contactLinks.telegramLabel}
                </a>
              </div>
              <div className="ak-contact-item">
                <span className="ak-mono">{pick(c.contact.igLabel)}</span>
                <a
                  className="ak-contact-value"
                  href={contactLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contactLinks.instagramLabel}
                </a>
              </div>
              <div className="ak-contact-item">
                <span className="ak-mono">{pick(c.contact.emailLabel)}</span>
                <a className="ak-contact-value" href={contactLinks.email}>
                  {contactLinks.emailLabel}
                </a>
              </div>
            </div>
            <p className="ak-contact-note">{pick(c.contact.note)}</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="ak-wrap ak-foot">
          <div className="ak-foot-col">
            <span>Alexandra Kurtsova, {pick(c.footer.rights)}</span>
            <span className="ak-foot-year">{new Date().getFullYear()}</span>
          </div>
          <div className="ak-foot-col ak-foot-contact">
            <span className="ak-foot-label">{pick(c.contact.tgLabel)}</span>
            <a href={contactLinks.telegram} target="_blank" rel="noreferrer">
              {contactLinks.telegramLabel}
            </a>
            <span className="ak-foot-label">{pick(c.contact.igLabel)}</span>
            <a href={contactLinks.instagram} target="_blank" rel="noreferrer">
              {contactLinks.instagramLabel}
            </a>
            <span className="ak-foot-label">{pick(c.contact.emailLabel)}</span>
            <a href={contactLinks.email}>{contactLinks.emailLabel}</a>
          </div>
          <div className="ak-foot-right">
            <figure className="ak-qr ak-qr-mini">
              <div className="ak-qr-frame">
                <img
                  src={sitePath("/media/contact-qr.svg")}
                  alt="QR code for kurtsova.higgsfield.app"
                  width={64}
                  height={64}
                  loading="lazy"
                />
              </div>
              <figcaption>{pick(c.footer.qr)}</figcaption>
            </figure>
            <Link className="ak-foot-top" to="/cases">
              {pick(c.footer.allCases)}
            </Link>
            <Link className="ak-foot-top" to="/brand">
              {pick(c.footer.brand)}
            </Link>
            <a className="ak-foot-top" href="#top">
              {pick(c.footer.top)}
            </a>
          </div>
        </div>
      </footer>


      {open ? (
        <div className="ak-lb" role="dialog" aria-modal="true" aria-label={pick(open.title)}>
          <div className="ak-lb-bar">
            <span>
              {pick(open.title)} / {pick(open.niche)}, {open.year}
            </span>
            <button type="button" onClick={() => setOpenIndex(null)}>
              {pick(c.lightbox.close)}
            </button>
          </div>
          <div className="ak-lb-stage">
            {open.kind === "video" ? (
              <video
                src={open.videoSrc ?? sitePath("/assets/film/coffee-brand.mp4")}
                poster={open.poster}
                controls
                preload="metadata"
                playsInline
              />
            ) : (
              <img src={open.src} alt={`${pick(open.title)}, ${pick(open.niche)}`} />
            )}
          </div>
          <div className="ak-lb-nav">
            <button type="button" onClick={() => step(-1)}>
              {pick(c.lightbox.prev)}
            </button>
            <span>
              {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(allFrames.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => step(1)}>
              {pick(c.lightbox.next)}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
