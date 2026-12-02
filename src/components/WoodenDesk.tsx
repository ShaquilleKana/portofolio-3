"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { contactEmail, projects } from "@/data/portfolio";
import { experiences } from "@/data/experiences";

type ModalKind = "experience" | "projects" | "contact";
const subscribeToNothing = () => () => {};

const objects: { kind: ModalKind; label: string; src: string; width: number; height: number }[] = [
  { kind: "experience", label: "Open experience", src: "/images/portfolio_print_stack.png", width: 600, height: 470 },
  { kind: "projects", label: "Open projects", src: "/images/portfolio_tablet_placeholder.png", width: 620, height: 450 },
  { kind: "contact", label: "Open contact form", src: "/images/portfolio_contact_envelope.png", width: 520, height: 380 },
];

export default function WoodenDesk() {
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const mounted = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const [feedback, setFeedback] = useState("");
  const [experienceIndex, setExperienceIndex] = useState(0);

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

  function moveExperience(direction: number) {
    setExperienceIndex((index) => (index + direction + experiences.length) % experiences.length);
  }

  const modal = activeModal && mounted ? createPortal(
    <div className={`portfolio-modal__overlay${activeModal === "experience" ? " portfolio-modal__overlay--experience" : ""}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveModal(null); }}>
      <section className={`portfolio-modal portfolio-modal--${activeModal}`} role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title">
        <button className="portfolio-modal__close" type="button" onClick={() => setActiveModal(null)} aria-label="Close dialog">×</button>
        {activeModal === "experience" && <div className="experience-scrapbook" key={experiences[experienceIndex].id}>
          <p className="experience-scrapbook__eyebrow">A few chapters so far</p>
          <div className="experience-scrapbook__stage">
            {experiences[experienceIndex].photos.map((photo, index) => <figure className="experience-photo" key={`${photo.image}-${index}`} style={{ left: `${photo.position.x}%`, top: `${photo.position.y}%`, width: `${photo.width}%`, transform: `rotate(${photo.rotation}deg)` }}>
              <Image src={photo.image} alt={`${experiences[experienceIndex].organization} experience photo ${index + 1}`} width={photo.imageWidth} height={photo.imageHeight} priority />
            </figure>)}
            <article className="experience-note" aria-live="polite">
              <Image className="experience-note__paper" src="/images/Experience/Stickynote.png" alt="" width={385} height={325} priority />
              <div className="experience-note__content">
                <p className="experience-note__label">Experience</p>
                <h2 id="portfolio-modal-title">{experiences[experienceIndex].organization}</h2>
                <p className="experience-note__position">{experiences[experienceIndex].position}</p>
                <p className="experience-note__period">{experiences[experienceIndex].period}</p>
                <p className="experience-note__description">{experiences[experienceIndex].description}</p>
              </div>
            </article>
            <button className="experience-arrow experience-arrow--previous" type="button" onClick={() => moveExperience(-1)} aria-label="Previous experience">‹</button>
            <button className="experience-arrow experience-arrow--next" type="button" onClick={() => moveExperience(1)} aria-label="Next experience">›</button>
            <p className="experience-counter" aria-live="polite">{String(experienceIndex + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")}</p>
          </div>
        </div>}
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
