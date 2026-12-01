import Image from "next/image";
import Link from "next/link";
import { ReflectionForm } from "@/components/ReflectionForm";

export const metadata = {
  title: "The Reflection Room",
  description: "Her experience. Her growth. Her voice. Reflect on From Girlhood to Greatness — Second Edition.",
};

const gallery = "https://shooterphotography76.pixieset.com/empowerwithhafsa/";

export default function HomePage() {
  return (
    <main className="reflection-site">
      <header className="reflection-header">
        <Link href="/" className="brand-lockup" aria-label="Empower with Hafsat">
          <Image src="/brand/empower-with-hafsat.jpg" alt="Empower with Hafsat" width={60} height={60} priority className="brand-logo" />
          <span className="brand-wording"><span className="brand-name">Empower with Hafsat</span><span className="brand-caption">From girlhood to greatness</span></span>
        </Link>
        <nav><a href="#memories">Event memories</a><a className="reflection-nav-cta" href="#reflect">Share your reflection ↗</a></nav>
      </header>
      <section className="reflection-hero">
        <div className="reflection-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SECOND EDITION <span className="eyebrow-dot">/</span> KADUNA</p>
          <h1>The gathering has ended.<br /><em>Your journey hasn’t.</em></h1>
          <p className="reflection-theme">Accepting My Greatness — From Becoming Her to Believing in Her.</p>
          <p className="reflection-intro">The room may have emptied, but what you felt, questioned and discovered can keep growing. Take a few quiet minutes to reflect on what the day meant to you.</p>
          <div className="reflection-hero-actions"><a className="button button-primary" href="#reflect">Enter the Reflection Room <span>↘</span></a><a className="reflection-text-link" href={gallery} target="_blank" rel="noreferrer">Revisit the memories ↗</a></div>
          <p className="reflection-meta">29 NOVEMBER 2026 <span>·</span> YAKUBU HUB, KADUNA</p>
        </div>
        <aside className="reflection-hero-art" aria-label="Reflection Room editorial artwork">
          <span className="reflection-art-index">A MOMENT TO KEEP · 02</span>
          <div className="reflection-art-orbit" aria-hidden="true"><span>her</span></div>
          <p>Her experience.<br /><em>Her growth.</em><br />Her voice.</p>
          <span className="reflection-art-foot">FROM GIRLHOOD TO GREATNESS</span>
        </aside>
      </section>
      <section className="reflection-quote-band"><p>“Greatness is not a finish line.<br /><em>It is something you learn to accept.</em>”</p><span>A thought to carry beyond the gathering</span></section>
      <section className="reflection-memory" id="memories">
        <div><p className="eyebrow">The day, remembered</p><h2>Some moments deserve<br /><em>another look.</em></h2><p>Return to the photographs, find your favourite moments and revisit the people and conversations that made the afternoon what it was.</p><a className="reflection-text-link" href={gallery} target="_blank" rel="noreferrer">Open the event gallery ↗</a></div>
        <a className="reflection-gallery-panel" href={gallery} target="_blank" rel="noreferrer" aria-label="Open Empower with Hafsat event photography gallery"><span>EMPOWER WITH HAFSAT · SECOND EDITION</span><strong>The memories<br /><em>are still here.</em></strong><small>VIEW PHOTOGRAPHS ↗</small></a>
      </section>
      <section className="reflection-form-section" id="reflect">
        <div className="reflection-form-aside"><p className="eyebrow">A little time for yourself</p><h2>Make space for<br /><em>what comes next.</em></h2><p>This is not an examination and there are no perfect answers. Share what feels true. Skip what you do not wish to share.</p><div className="reflection-aside-rule" /><span>HER EXPERIENCE · HER GROWTH · HER VOICE</span></div>
        <ReflectionForm />
      </section>
      <section className="reflection-followup-invite"><div><p className="eyebrow">One month from now</p><h2>Return to the promise<br /><em>you made to yourself.</em></h2><p>From 29 December, revisit your intention and reflect on what has changed, what challenged you and what you need next.</p></div><Link className="button button-outline" href="/30-day">Your 30-day reflection <span>↗</span></Link></section>\n      <section className="reflection-closing"><p className="eyebrow">Beyond one afternoon</p><h2>Becoming her is a journey.<br /><em>Keep choosing yourself.</em></h2><p>Thank you for being part of From Girlhood to Greatness.</p><Image src="/brand/empower-with-hafsat.jpg" alt="Empower with Hafsat" width={76} height={76} /></section>
      <footer className="reflection-footer"><span>Empower with Hafsat · From Girlhood to Greatness</span><span>In partnership with Baytal Rihaa</span><span>Registration and documentation systems partner: ISEYC</span><Link href="/30-day">30-day reflection</Link><Link href="/staff">Staff access</Link></footer>
    </main>
  );
}
