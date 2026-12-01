"use client";

import { useMemo, useState } from "react";
import { WHAT_LANDED, WHAT_NEXT } from "@/lib/gtg-config";

type Answers = {
  biggestTakeaway: string; personalDiscovery: string; nextAction: string; rating: number;
  whatLanded: string[]; whatLandedNote: string; whatNext: string[]; whatNextNote: string;
  suggestions: string; futureTopics: string; testimonial: string;
  testimonialConsent: boolean; followUpConsent: boolean;
};
const initial: Answers = {
  biggestTakeaway: "", personalDiscovery: "", nextAction: "", rating: 0, whatLanded: [],
  whatLandedNote: "", whatNext: [], whatNextNote: "", suggestions: "", futureTopics: "",
  testimonial: "", testimonialConsent: false, followUpConsent: false,
};
const steps = [
  { label: "The takeaway", title: "What are you carrying with you?", note: "A thought, a lesson, a moment or a new perspective. Share what has stayed with you." },
  { label: "The discovery", title: "What did you discover about yourself?", note: "Perhaps a strength you had overlooked, a belief you want to challenge, or something you now see differently." },
  { label: "The next step", title: "What is one thing you want to do differently?", note: "Make it as small or as ambitious as it needs to be. This is your commitment to yourself." },
  { label: "The experience", title: "How did the gathering feel for you?", note: "Your honest view helps the team understand what resonated and what could be better." },
  { label: "The next gathering", title: "What should we improve or explore next?", note: "Be candid. Constructive criticism is welcome, and future topics can begin with your suggestion." },
  { label: "Your words", title: "Would you like to leave a few words?", note: "A testimonial is completely optional. It will only be shared publicly if you explicitly give permission." },
];
function toggle(items: string[], value: string) { return items.includes(value) ? items.filter((v) => v !== value) : [...items, value]; }

export function ReflectionForm() {
  const [answers, setAnswers] = useState<Answers>(initial);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "saving" | "success">("idle");
  const [error, setError] = useState("");
  const [reference] = useState(() => "GTG-" + (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Date.now().toString(36)).toUpperCase());
  const progress = useMemo(() => Math.round(((step + 1) / steps.length) * 100), [step]);
  function set<K extends keyof Answers>(key: K, value: Answers[K]) { setAnswers((current) => ({ ...current, [key]: value })); }
  function next() {
    if (step === 3 && answers.rating === 0) { setError("Choose a rating before continuing."); return; }
    setError(""); setStep((current) => Math.min(current + 1, steps.length - 1));
  }
  async function submit() {
    if (answers.testimonialConsent && !answers.testimonial.trim()) { setError("Add your testimonial before giving permission to share it."); return; }
    setStatus("saving"); setError("");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, clientSubmissionId: reference }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Your reflection could not be saved.");
      setStatus("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your reflection could not be saved. Please try again.");
      setStatus("idle");
    }
  }
  if (status === "success") return (
    <section className="reflection-success" role="status" aria-live="polite">
      <span className="reflection-success-mark">✓</span>
      <p className="eyebrow">Your reflection is with us</p>
      <h3>Thank you for making the moment matter.</h3>
      <p>Your words will help shape what comes next. Keep the promise you made to yourself, even if you begin with one small step.</p>
      <a className="reflection-text-link" href="https://shooterphotography76.pixieset.com/empowerwithhafsa/" target="_blank" rel="noreferrer">Return to the event memories ↗</a>
    </section>
  );
  const current = steps[step] ?? steps[0]!;
  return (
    <section className="reflection-flow" aria-labelledby="reflection-question">
      <div className="reflection-progress-head"><span>YOUR REFLECTION</span><span>{String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span></div>
      <div className="reflection-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: progress + "%" }} /></div>
      <p className="reflection-step-label">{current.label}</p>
      <h3 id="reflection-question">{current.title}</h3>
      <p className="reflection-step-note">{current.note}</p>
      <div className="reflection-answer">
        {step === 0 && <label className="reflection-field"><span>Your biggest takeaway</span><textarea autoFocus rows={5} maxLength={1200} value={answers.biggestTakeaway} onChange={(e) => set("biggestTakeaway", e.target.value)} placeholder="The thing I keep thinking about is…" /><small>{answers.biggestTakeaway.length}/1200</small></label>}
        {step === 1 && <label className="reflection-field"><span>Something you realised about yourself</span><textarea autoFocus rows={5} maxLength={1200} value={answers.personalDiscovery} onChange={(e) => set("personalDiscovery", e.target.value)} placeholder="I discovered that…" /><small>{answers.personalDiscovery.length}/1200</small></label>}
        {step === 2 && <label className="reflection-field"><span>Your next step</span><textarea autoFocus rows={5} maxLength={1200} value={answers.nextAction} onChange={(e) => set("nextAction", e.target.value)} placeholder="One thing I will begin doing is…" /><small>{answers.nextAction.length}/1200</small></label>}
        {step === 3 && <>
          <fieldset className="reflection-choice-set"><legend>Overall, how would you rate the gathering?</legend><div className="reflection-ratings">{[1,2,3,4,5].map((n) => <button key={n} type="button" aria-pressed={answers.rating === n} className={answers.rating === n ? "is-selected" : ""} onClick={() => set("rating", n)}>{n}</button>)}</div><div className="reflection-rating-captions"><span>Needs work</span><span>Excellent</span></div></fieldset>
          <fieldset className="reflection-choice-set"><legend>What stayed with you? <small>Select any that apply</small></legend><div className="reflection-pills">{WHAT_LANDED.map((v) => <label key={v} className={answers.whatLanded.includes(v) ? "is-selected" : ""}><input type="checkbox" checked={answers.whatLanded.includes(v)} onChange={() => set("whatLanded", toggle(answers.whatLanded, v))} />{v}</label>)}</div></fieldset>
          <label className="reflection-field"><span>Tell us a little more <small>Optional</small></span><textarea rows={3} maxLength={500} value={answers.whatLandedNote} onChange={(e) => set("whatLandedNote", e.target.value)} /></label>
        </>}
        {step === 4 && <>
          <label className="reflection-field"><span>What could have been better?</span><textarea rows={3} maxLength={1200} value={answers.suggestions} onChange={(e) => set("suggestions", e.target.value)} placeholder="One thing I would improve…" /></label>
          <fieldset className="reflection-choice-set"><legend>What would you like to see next?</legend><div className="reflection-pills">{WHAT_NEXT.map((v) => <label key={v} className={answers.whatNext.includes(v) ? "is-selected" : ""}><input type="checkbox" checked={answers.whatNext.includes(v)} onChange={() => set("whatNext", toggle(answers.whatNext, v))} />{v}</label>)}</div></fieldset>
          <label className="reflection-field"><span>Suggest a topic or conversation <small>Optional</small></span><textarea rows={3} maxLength={800} value={answers.futureTopics} onChange={(e) => set("futureTopics", e.target.value)} placeholder="I would love a future session about…" /></label>
        </>}
        {step === 5 && <>
          <label className="reflection-field"><span>Your testimonial <small>Optional</small></span><textarea rows={4} maxLength={1200} value={answers.testimonial} onChange={(e) => set("testimonial", e.target.value)} placeholder="This gathering meant…" /></label>
          <label className="reflection-consent"><input type="checkbox" checked={answers.testimonialConsent} onChange={(e) => set("testimonialConsent", e.target.checked)} /><span><strong>I give permission</strong> for Empower with Hafsat to share this testimonial publicly. I understand it may be shared without my name.</span></label>
          <label className="reflection-consent"><input type="checkbox" checked={answers.followUpConsent} onChange={(e) => set("followUpConsent", e.target.checked)} /><span>I would like a 30-day reflection prompt to be made available. <small>This form is anonymous, so we cannot contact you. You can return to this site in 30 days.</small></span></label>
        </>}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="reflection-controls">
        <button type="button" className="reflection-back" onClick={() => { setError(""); setStep((v) => Math.max(0, v - 1)); }} disabled={step === 0 || status === "saving"}>← Back</button>
        {step < steps.length - 1
          ? <button type="button" className="button button-primary" onClick={next}>Continue <span>→</span></button>
          : <button type="button" className="button button-primary" onClick={submit} disabled={status === "saving"}>{status === "saving" ? "Saving reflection…" : "Send my reflection"} <span>↗</span></button>}
      </div>
      <p className="reflection-privacy">Your reflection is anonymous. Please do not include your name, phone number or details that identify another person. About 3–4 minutes.</p>
    </section>
  );
}
