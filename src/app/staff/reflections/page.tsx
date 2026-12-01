import Image from "next/image";
import Link from "next/link";
import { ReflectionReview } from "@/components/ReflectionReview";
import "../staff.css";
import "./reflections.css";

export const metadata = { title: "Reflection review", robots: { index: false, follow: false } };

export default function StaffReflectionsPage() {
  return <main className="staff-page"><header className="site-header staff-header"><Link className="brand-lockup" href="/" aria-label="Empower with Hafsat — Reflection Room"><Image src="/brand/empower-with-hafsat.jpg" alt="Empower with Hafsat" width={60} height={60} className="brand-logo" /><span className="brand-wording"><span className="brand-name">Empower with Hafsat</span><span className="brand-caption">From girlhood to greatness</span></span></Link><Link className="quiet-link" href="/staff">Guest operations ↗</Link></header><section className="staff-container"><ReflectionReview /></section><footer className="site-footer"><Link href="/">Return to Reflection Room</Link><p>Restricted reflection review</p><Link href="/staff">Guest operations</Link></footer></main>;
}
