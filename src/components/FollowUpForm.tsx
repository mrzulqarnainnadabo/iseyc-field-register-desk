"use client";

import Link from "next/link";
import { useState } from "react";

type Answers = { reflection: string; actionUpdate: string; obstacles: string; supportNeeded: string };
const initial: Answers = { reflection: "", actionUpdate: "", obstacles: "", supportNeeded: "" };

export function FollowUpForm() {
  const [answers, setAnswers] = useState<Answers>(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "success">("idle");
  const [error, setError] = useState("");
  const [submissionId] = useState(() => "GTG30-" + (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Date.now().toString(36)).toUpperCase());
  function update(key: keyof Answers, value: string) { setAnswers((current) => ({ ...current, [key]: value })); }
  async function submit() {
    if (!Object.values(answers).some((value) => value.trim())) {
      setError("Share at least one part of your 30-day reflection.");
      return;
    }
    setError("");
    setStatus("saving");
    try {
      const response = await fetch("/api/feedback/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, clientSubmissionId: submissionId }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Your reflection could not be saved. Please try again.");
      setStatus("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your reflection could not be saved. Please try again.");
      setStatus("idle");
    }
  }
  if (status === "success") return <section className="followup-success" role="status" aria-live="polite"><span>✓</span><p className="eyebrow">A month of becoming</p><h2>Your next chapter is still yours to write.</h2><p>Thank you for returning to your intention. Your anonymous reflection has been added to the event learning record.</p><Link className="button button-primary" href="/">Return to the Reflection Room ↗</Link></section>;
  return (
    <section className="followup-form" aria-labelledby="followup-title">
      <div className="followup-form-heading"><p className="eyebrow">A private moment with yourself</p><h2 id="followup-title">What has changed <em>since then?</em></h2><p>You left the gathering with a thought, a discovery or a promise to yourself. Take a moment to see what has happened since.</p></div>
      <label className="followup-field"><span>Looking back, what has this past month taught you?</span><textarea rows={4} maxLength={1600} value={answers.reflection} onChange={(e) => update("reflection", e.target.value)} placeholder="Over the past month, I have realised…" /><small>{answers.reflection.length}/1600</small></label>
      <label className="followup-field"><span>What action did you take — or begin to take?</span><textarea rows={4} maxLength={1200} value={answers.actionUpdate} onChange={(e) => update("actionUpdate", e.target.value)} placeholder="One step I took was…" /><small>{answers.actionUpdate.length}/1200</small></label>
      <label className="followup-field"><span>What challenged you or got in the way?</span><textarea rows={3} maxLength={1200} value={answers.obstacles} onChange={(e) => update("obstacles", e.target.value)} placeholder="Something I found difficult…" /><small>{answers.obstacles.length}/1200</small></label>
      <label className="followup-field"><span>What support, knowledge or connection would help now?</span><textarea rows={3} maxLength={1200} value={answers.supportNeeded} onChange={(e) => update("supportNeeded", e.target.value)} placeholder="What would help me move forward…" /><small>{answers.supportNeeded.length}/1200</small></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="followup-submit"><button type="button" className="button button-primary" onClick={submit} disabled={status === "saving"}>{status === "saving" ? "Saving your reflection…" : "Share my 30-day reflection"} <span>↗</span></button><p>Anonymous by design. No name, phone number or contact details are requested. Share only what you are comfortable recording.</p></div>
    </section>
  );
}
