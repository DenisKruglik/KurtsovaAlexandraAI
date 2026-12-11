import { useState } from "react";

import { copy, type Lang } from "./copy";

// Short lead form. There is no backend mailbox on this site: the buttons open
// the visitor's mail app or Telegram with the message already written, addressed
// to the studio. Nothing is stored on the server.
export function LeadForm({
  service,
  lang,
  autoFocus = false,
}: {
  service: string;
  lang: Lang;
  autoFocus?: boolean;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [task, setTask] = useState("");
  const c = copy.lead;
  const ready = name.trim().length > 1 && contact.trim().length > 2;

  const body =
    lang === "ru"
      ? `Заявка с сайта: ${service}. Имя: ${name.trim()}. Контакт: ${contact.trim()}.${
          task.trim() ? ` Задача: ${task.trim()}.` : ""
        }`
      : `Website enquiry: ${service}. Name: ${name.trim()}. Contact: ${contact.trim()}.${
          task.trim() ? ` Task: ${task.trim()}.` : ""
        }`;

  const tgHref = `https://t.me/Sash55_5?text=${encodeURIComponent(body)}`;
  const mailHref = `mailto:sashak-70@mail.ru?subject=${encodeURIComponent(
    lang === "ru" ? `Заявка с сайта: ${service}` : `Website enquiry: ${service}`,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <section className="ak-lead" id="lead">
      <div className="ak-lead-head">
        <h2 className="ak-lead-title">{c.title[lang]}</h2>
        <p className="ak-lead-sub">{c.sub[lang]}</p>
        <p className="ak-lead-service">
          {lang === "ru" ? "Услуга" : "Service"}: {service}
        </p>
      </div>
      <div className="ak-lead-fields">
        <label className="ak-lead-field">
          <span>{c.name[lang]}</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={c.namePh[lang]}
            autoComplete="name"
            autoFocus={autoFocus}
          />
        </label>
        <label className="ak-lead-field">
          <span>{c.contact[lang]}</span>
          <input
            type="text"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder={c.contactPh[lang]}
            autoComplete="email"
          />
        </label>
        <label className="ak-lead-field ak-lead-field-wide">
          <span>{c.message[lang]}</span>
          <input
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder={c.messagePh[lang]}
          />
        </label>
      </div>
      <div className="ak-lead-actions">
        <a
          className="ak-lead-btn"
          href={ready ? mailHref : undefined}
          aria-disabled={!ready}
          data-ready={ready}
        >
          {c.mail[lang]}
        </a>
        <a
          className="ak-lead-btn ak-lead-btn-ghost"
          href={ready ? tgHref : undefined}
          target="_blank"
          rel="noreferrer"
          aria-disabled={!ready}
          data-ready={ready}
        >
          {c.tg[lang]}
        </a>
        <span className="ak-lead-note">{ready ? c.note[lang] : c.error[lang]}</span>
      </div>
    </section>
  );
}
