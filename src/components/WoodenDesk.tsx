"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { contactEmail, experiences, projects } from "@/data/portfolio";

type ModalKind = "experience" | "projects" | "contact";

const objects: { kind: ModalKind; label: string; src: string; width: number; height: number }[] = [
  { kind: "experience", label: "Open experience", src: "/images/portfolio_print_stack.png", width: 600, height: 470 },
  { kind: "projects", label: "Open projects", src: "/images/portfolio_tablet_placeholder.png", width: 620, height: 450 },
  { kind: "contact", label: "Open contact form", src: "/images/portfolio_contact_envelope.png", width: 520, height: 380 },
];

export default function WoodenDesk() {
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const [mounted, setMounted] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!activeModal) return;
    const scrollY = window.scrollY;
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveModal(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      Object.assign(body.style, previous);
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [activeModal]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contactEmail) {
      setFeedback("This form is not connected yet. Please add a contact email in src/data/portfolio.ts.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const subject = String(form.get("subject"));
    const body = `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFeedback("Your email app should open with this message ready to send.");
  }

  const modal = activeModal && mounted ? createPortal(
    <div className="portfolio-modal__overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveModal(null); }}>
      <section className={`portfolio-modal portfolio-modal--${activeModal}`} role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title">
        <button className="portfolio-modal__close" type="button" onClick={() => setActiveModal(null)} aria-label="Close dialog">×</button>
        {activeModal === "experience" && <>
          <p className="portfolio-modal__eyebrow">A few chapters so far</p>
          <h2 id="portfolio-modal-title">My Experience</h2>
          <div className="experience-list">{experiences.map((item) => <article className="experience-card" key={item.organization}>
            <span className="experience-card__mark" aria-hidden="true">✦</span><div><h3>{item.organization}</h3><p className="experience-card__role">{item.role}{item.period && ` · ${item.period}`}</p>{item.description && <p>{item.description}</p>}</div>
          </article>)}</div>
        </>}
        {activeModal === "projects" && <>
          <p className="portfolio-modal__eyebrow">Ideas made tangible</p><h2 id="portfolio-modal-title">My Projects</h2>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.name}><span aria-hidden="true">▱</span><h3>{project.name}</h3><p>{project.description}</p>{project.technologies.length > 0 && <small>{project.technologies.join(" · ")}</small>}</article>)}</div>
        </>}
        {activeModal === "contact" && <>
          <p className="portfolio-modal__eyebrow">A note from my desk</p><h2 id="portfolio-modal-title">Let&apos;s Work Together</h2>
          <form className="contact-form" onSubmit={sendMessage}>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Subject<input name="subject" required /></label>
            <label>Message<textarea name="message" rows={4} required /></label>
            <button className="contact-form__submit" type="submit">Send Message</button>
            <p className="contact-form__feedback" aria-live="polite">{feedback || (!contactEmail ? "Sending is not set up yet. Add your email address in src/data/portfolio.ts." : "Your email app will open to send your message.")}</p>
          </form>
        </>}
      </section>
    </div>, document.body) : null;

  return <>
    <div className="desk-objects" aria-label="Explore the portfolio">
      {objects.map((object) => <button className={`desk-object desk-object--${object.kind}`} type="button" key={object.kind} aria-label={object.label} onClick={() => { setFeedback(""); setActiveModal(object.kind); }}>
        <Image src={object.src} alt="" width={object.width} height={object.height} priority />
      </button>)}
    </div>
    {modal}
  </>;
}
