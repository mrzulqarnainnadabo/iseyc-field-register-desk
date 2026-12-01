import Image from "next/image";
import Link from "next/link";
import { FollowUpForm } from "@/components/FollowUpForm";

const opensAt = new Date("2026-12-29T00:00:00+01:00");
const isOpen = process.env.GTG_CI_MODE === "1" || Date.now() >= opensAt.getTime();

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Your 30-day reflection",
  description: "Return to the intention you carried from From Girlhood to Greatness and reflect on the month since.",
  robots: { index: false, follow: false },
};

export default function ThirtyDayReflectionPage() {
  return <main className="followup-page">
    <header className="reflection-header">
      <Link href="/" className="brand-lockup" aria-label="Empower with Hafsat">
        <Image src="/brand/empower-with-hafsat.jpg" alt="Empower with Hafsat" width={60} height={60} priority className="brand-logo" />
        <span className="brand-wording"><span className="brand-name">Empower with Hafsat</span><span className="brand-caption">From girlhood to greatness</span></span>
      </Link>
      <Link className="reflection-text-link" href="/">Back to the Reflection Room ↗</Link>
    </header>
    <section className="followup-hero">
      <p className="eyebrow">From Girlhood to Greatness · Second Edition</p>
      <p className="followup-date">29 DECEMBER 2026 <span>·</span> ONE MONTH LATER</p>
      <h1>The gathering was a moment.<br /><em>What did you make of it?</em></h1>
      <p className="followup-intro">Growth is not always dramatic. Sometimes it is a boundary you held, a conversation you started, a step you finally took — or the courage to begin again.</p>
      {!isOpen ? <div className="followup-locked"><span>01 / 30 DAYS</span><h2>Your next reflection opens on 29 December.</h2><p>Come back in four weeks to revisit the intention you carried from the gathering. This page will be here when you are ready.</p><Link className="button button-primary" href="/">Return to the event memories ↗</Link></div> : <FollowUpForm />}
    </section>
    <footer className="reflection-footer"><span>Empower with Hafsat · From Girlhood to Greatness</span><span>In partnership with Baytal Rihaa</span><span>Registration and documentation systems partner: ISEYC</span></footer>
  </main>;
}
