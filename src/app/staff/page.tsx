import Image from "next/image";
import Link from "next/link";
import { StaffDesk } from "@/components/StaffDesk";
import "./staff.css";
import "./reflections/reflections.css";

export const metadata = { title: "Staff access", robots: { index: false, follow: false } };

export default function StaffPage() {
  return (
    <main className="staff-page">
      <header className="site-header staff-header">
        <Link className="brand-lockup" href="/" aria-label="Empower with Hafsat — Reflection Room">
          <Image src="/brand/empower-with-hafsat.jpg" alt="Empower with Hafsat" width={60} height={60} priority className="brand-logo" />
          <span className="brand-wording">
            <span className="brand-name">Empower with Hafsat</span>
            <span className="brand-caption">From girlhood to greatness</span>
          </span>
        </Link>
        <nav className="staff-header-links"><Link className="quiet-link" href="/staff/reflections">Reflection review ↗</Link><Link className="quiet-link" href="/">Return to Reflection Room ↗</Link></nav>
      </header>
      <section className="staff-container"><StaffDesk /></section>
      <footer className="site-footer">
        <Link className="footer-brand" href="/">
          <Image src="/brand/empower-with-hafsat.jpg" alt="" width={40} height={40} />
          <span className="footer-brand-copy"><strong>Empower with Hafsat</strong><small>From girlhood to greatness</small></span>
        </Link>
        <p>Restricted event operations</p>
        <Link href="/staff/reflections">Reflection review</Link>
      </footer>
    </main>
  );
}
