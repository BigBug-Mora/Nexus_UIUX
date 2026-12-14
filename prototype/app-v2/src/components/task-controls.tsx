"use client";
import { useId, useRef, useState } from "react";
import { type Action, type State } from "@/demo/model";

export function ConfirmAction({ label, title, children, confirmLabel, onConfirm, className = "button secondary danger" }: {
  label: string; title: string; children: React.ReactNode; confirmLabel: string; onConfirm: () => void; className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return <>
    <button type="button" className={className} onClick={() => dialog.current?.showModal()}>{label}</button>
    <dialog ref={dialog} className="reset-dialog" aria-labelledby={id} aria-describedby={`${id}-description`}>
      <h2 id={id}>{title}</h2>
      <div id={`${id}-description`}>{children}</div>
      <button type="button" autoFocus className="button secondary" onClick={() => dialog.current?.close()}>Go back</button>
      <button type="button" className="button primary" onClick={() => { dialog.current?.close(); onConfirm(); }}>{confirmLabel}</button>
    </dialog>
  </>;
}

export function HandoffFeedback({ state, role, act }: { state: State; role: "Donor" | "Volunteer" | "Recipient"; act: (action: Action) => void }) {
  const [answer, setAnswer] = useState<"Yes" | "No" | "">("");
  const [comment, setComment] = useState("");
  if (state.feedback.includes(role)) return <p className="alert" role="status">Feedback recorded. Thank you.</p>;
  return <form className="handoff-feedback" onSubmit={e => { e.preventDefault(); if (answer) act({ type: "feedback", role, answer, comment }); }}>
    <fieldset><legend>Were the delivery details clear?</legend><div className="feedback-options">{(["Yes", "No"] as const).map(value => <label key={value}><input type="radio" name={`feedback-${role}`} value={value} checked={answer === value} onChange={() => setAnswer(value)} required />{value}</label>)}</div></fieldset>
    <label>Anything to add? <span className="optional">Optional</span><textarea rows={2} maxLength={500} value={comment} onChange={e => setComment(e.target.value)} /></label>
    <button className="button secondary" disabled={!answer}>Send feedback</button>
  </form>;
}
