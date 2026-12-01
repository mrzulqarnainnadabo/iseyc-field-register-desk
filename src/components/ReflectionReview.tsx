"use client";

import { useEffect, useMemo, useState } from "react";

type Reflection = {
  id: string; createdAt: string; rating: number | null; whatLanded: string[]; whatLandedNote: string;
  whatNext: string[]; whatNextNote: string; biggestTakeaway: string; personalDiscovery: string;
  nextAction: string; suggestions: string; futureTopics: string; testimonial: string;
  testimonialConsent: boolean; followUpConsent: boolean;
  followUpReflection: string; followUpActionUpdate: string; followUpObstacles: string; followUpSupportNeeded: string; followUpSubmissionId: string;
};
function csv(value: string | number | boolean) { const raw = String(value ?? ""); const safe = /^[\s]*[=+@-]/.test(raw) ? "'" + raw : raw; return '"' + safe.replace(/"/g, '""') + '"'; }

export function ReflectionReview() {
  const [items, setItems] = useState<Reflection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  async function load() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/staff/feedback", { cache: "no-store" });
      if (response.status === 401) throw new Error("Your staff session has expired. Return to staff access and sign in again.");
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Could not load reflections.");
      setItems(result.reflections || []);
    } catch (e) { setError(e instanceof Error ? e.message : "Reflections could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const initialReflections = items.filter((x) => !x.followUpSubmissionId);
  const average = useMemo(() => initialReflections.filter((x) => x.rating !== null).reduce((sum, x, _, a) => sum + (x.rating || 0) / a.length, 0), [initialReflections]);
  const testimonials = items.filter((x) => x.testimonial.trim() && x.testimonialConsent);
  const followUps = items.filter((x) => x.followUpSubmissionId);
  function exportCsv() {
    const headings = ["Submitted","Rating","What stayed","Biggest takeaway","Personal discovery","Next action","What landed note","What next","What next note","Suggestions","Future topics","Testimonial","Testimonial consent","30-day reflection interest","30-day follow-up submitted","30-day reflection","30-day action update","30-day obstacles","30-day support needed"];
    const rows = items.map((x) => [x.createdAt,x.rating ?? "",x.whatLanded.join("; "),x.biggestTakeaway,x.personalDiscovery,x.nextAction,x.whatLandedNote,x.whatNext.join("; "),x.whatNextNote,x.suggestions,x.futureTopics,x.testimonial,x.testimonialConsent,x.followUpConsent,Boolean(x.followUpSubmissionId),x.followUpReflection,x.followUpActionUpdate,x.followUpObstacles,x.followUpSupportNeeded]);
    const blob = new Blob(["\uFEFF" + [headings,...rows].map((r) => r.map(csv).join(",")).join("\r\n")], { type:"text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href=url; a.download="gtg-reflections-"+new Date().toISOString().slice(0,10)+".csv"; a.click(); URL.revokeObjectURL(url);
  }
  if (loading) return <div className="reflection-review-state">Loading anonymous reflections…</div>;
  if (error) return <div className="reflection-review-state"><p role="alert">{error}</p><button className="button button-outline" onClick={() => void load()}>Try again</button></div>;
  return (
    <div className="reflection-review">
      <div className="reflection-review-head"><div><p className="eyebrow">Empower with Hafsat · Restricted</p><h1>Attendee reflections</h1><p>Anonymous responses from the Reflection Room. Public sharing permission is tracked separately.</p></div><div className="reflection-review-actions"><button className="button button-outline" onClick={() => void load()}>↻ Refresh</button><button className="button button-primary" onClick={exportCsv} disabled={!items.length}>Export CSV ↗</button></div></div>
      <div className="reflection-review-metrics"><article><span>REFLECTIONS</span><strong>{initialReflections.length}</strong></article><article><span>AVERAGE RATING</span><strong>{items.length && average ? average.toFixed(1) + "/5" : "—"}</strong></article><article><span>APPROVED TESTIMONIALS</span><strong>{testimonials.length}</strong></article><article><span>30-DAY INTEREST</span><strong>{items.filter((x) => x.followUpConsent).length}</strong></article><article><span>30-DAY RETURNS</span><strong>{followUps.length}</strong></article></div>
      {items.length === 0 ? <div className="reflection-review-empty"><h2>No reflections yet.</h2><p>New anonymous submissions will appear here after they are saved.</p></div> :
        <div className="reflection-review-list">{items.map((x,index) => <article className="reflection-review-item" key={x.id}>
          <button className="reflection-review-toggle" onClick={() => setExpanded(expanded === x.id ? null : x.id)} aria-expanded={expanded === x.id}>
            <span><small>{x.followUpSubmissionId ? "30-DAY RETURN" : "REFLECTION"} {String(items.length-index).padStart(3,"0")} · {new Date(x.createdAt).toLocaleDateString()}</small><strong>{x.rating ? "Rated "+x.rating+" / 5" : "No rating"} <i>·</i> {x.whatLanded.length ? x.whatLanded.slice(0,2).join(", ") : "Written reflection"}</strong></span><span>{expanded === x.id ? "−" : "+"}</span>
          </button>
          {expanded === x.id && <div className="reflection-review-detail">
            {x.biggestTakeaway && <section><h3>Biggest takeaway</h3><p>{x.biggestTakeaway}</p></section>}
            {x.personalDiscovery && <section><h3>Personal discovery</h3><p>{x.personalDiscovery}</p></section>}
            {x.nextAction && <section><h3>Next action</h3><p>{x.nextAction}</p></section>}
            {x.whatLandedNote && <section><h3>What stayed with her</h3><p>{x.whatLandedNote}</p></section>}
            {x.whatNext.length > 0 && <section><h3>What she wants next</h3><p>{x.whatNext.join(" · ")}</p></section>}
            {x.whatNextNote && <section><h3>Further thoughts</h3><p>{x.whatNextNote}</p></section>}
            {x.suggestions && <section><h3>Suggestions</h3><p>{x.suggestions}</p></section>}
            {x.futureTopics && <section><h3>Future topics</h3><p>{x.futureTopics}</p></section>}
            {x.followUpReflection && <section><h3>30-day reflection</h3><p>{x.followUpReflection}</p></section>}
            {x.followUpActionUpdate && <section><h3>30-day action update</h3><p>{x.followUpActionUpdate}</p></section>}
            {x.followUpObstacles && <section><h3>30-day obstacles</h3><p>{x.followUpObstacles}</p></section>}
            {x.followUpSupportNeeded && <section><h3>30-day support needed</h3><p>{x.followUpSupportNeeded}</p></section>}
            {x.testimonial && <section><h3>Testimonial <span className={x.testimonialConsent ? "consent-approved" : "consent-private"}>{x.testimonialConsent ? "Approved for public sharing" : "Private — not approved for public sharing"}</span></h3><p>{x.testimonial}</p></section>}
            <p className="reflection-review-footnote">30-day reflection interest: {x.followUpConsent ? "Yes" : "No"} · Anonymous submission; no contact details collected.</p>
          </div>}
        </article>)}</div>}
      <p className="reflection-review-note">These are self-reported reflections, not verified outcomes. Do not publish testimonials unless the individual consent flag is true. CSV export contains anonymous reflection content.</p>
    </div>
  );
}
