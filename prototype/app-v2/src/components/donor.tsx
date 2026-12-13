"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, ShieldCheck } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals, matches, time } from "@/demo/model";
import { ButtonLink, Empty, Progress, Status } from "./ui";
export function NewOffer() {
  const { state: s, act } = useDemo();
  const router = useRouter();
  const [quantity, setQuantity] = useState(12),
    [ingredients, setIngredients] = useState(s.ingredients),
    [sealed, setSealed] = useState(false),
    [error, setError] = useState("");
  if (s.status !== "draft")
    return (
      <section className="card narrow-content">
        <h2>You already have an offer this evening.</h2>
        <p>
          This demo handles one donor, one volunteer and one recipient per run.
        </p>
        <ButtonLink href="/donor/offers">View my offer</ButtonLink>
      </section>
    );
  return (
    <form
      className="card form-card"
      onSubmit={(e) => {
        e.preventDefault();
        if (
          !Number.isInteger(quantity) ||
          quantity < 1 ||
          quantity > 40 ||
          !ingredients.trim() ||
          !sealed
        ) {
          setError(
            "Add ingredients, choose 1–40 whole packs and confirm seals and labels.",
          );
          return;
        }
        act({ type: "offer", quantity, ingredients, sealed });
        router.push("/donor/offers");
      }}
    >
      <h2>What are you sharing?</h2>
      <p>The recipient reviews the food and actual amount before accepting.</p>
      <label>
        Food category
        <input value="Sealed bakery packs" readOnly />
      </label>
      <label>
        Quantity offered · packs
        <input
          type="number"
          value={quantity}
          min="1"
          max="40"
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
        />
      </label>
      <label>
        Ingredients & allergens
        <textarea
          value={ingredients}
          rows={3}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
      </label>
      <div className="info-box">
        <Clock size={20} />
        <div>
          <strong>Ready between 17:35–17:55</strong>
          <small>Pettah neighbourhood bakery · front counter</small>
        </div>
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={sealed}
          onChange={(e) => setSealed(e.target.checked)}
        />
        The packs are sealed, labelled and suitable for this handoff.
      </label>
      {error && (
        <p className="alert error" role="alert">
          {error}
        </p>
      )}
      <button className="button primary">
        Publish offer <ArrowRight size={18} />
      </button>
      <p className="care-note">
        <ShieldCheck size={16} /> The donor and volunteer check pickup; the
        recipient confirms receipt.
      </p>
    </form>
  );
}
export function Offers() {
  const { state: s, act } = useDemo();
  const [checked, setChecked] = useState(false);
  const n = totals(s),
    match = matches(s)[0];
  if (s.status === "draft")
    return (
      <section className="card narrow-content">
        <Empty title="Your first shared evening starts here.">
          List sealed packs to suggest a direct recipient handoff.
        </Empty>
        <ButtonLink href="/donor/new">Share surplus</ButtonLink>
      </section>
    );
  return (
    <div className="detail-grid">
      <section className="card">
        <div className="card-heading">
          <h2>Sealed bakery packs</h2>
          <Status state={s} />
        </div>
        <div className="offer-quantity">
          <strong>{s.quantity}</strong>
          <div>
            packs offered
            <small>
              {n.reserved} reserved · {n.remaining} outside this run
            </small>
          </div>
        </div>
        <div
          className={
            s.status === "closed" || s.status === "rejected"
              ? "alert error"
              : "alert"
          }
          role="status"
        >
          {s.status === "available"
            ? "A recipient can now review the suggested quantity. No food is reserved yet."
            : s.status === "reserved"
              ? `${s.request.confirmed} packs reserved after recipient acceptance. Waiting for a volunteer.`
              : s.status === "assigned"
                ? `${match.name} accepted. Check ${s.request.confirmed} packs together at ${time(match.pickup)}.`
                : s.status === "ready"
                  ? "Your pickup check is recorded. The volunteer can confirm collection."
                  : s.status === "transit" || s.status === "arrived"
                    ? `${s.picked} packs collected. Recipient receipt is still unconfirmed.`
                    : s.status === "received"
                      ? `${s.received} packs confirmed received by the recipient.`
                      : s.issue}
        </div>
        <h3>Ingredients & allergens</h3>
        <p>{s.ingredients}</p>
        {s.status === "assigned" && (
          <>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
              />
              I checked the seals, labels and agreed {s.request.confirmed}-pack
              quantity with the volunteer.
            </label>
            <button
              className="button primary"
              disabled={!checked}
              onClick={() => act({ type: "handover" })}
            >
              Confirm pickup handover <Check size={18} />
            </button>
          </>
        )}
        {s.status === "received" && (
          <button
            className="button secondary"
            disabled={s.feedback.includes("Donor")}
            onClick={() => act({ type: "feedback", role: "Donor" })}
          >
            {s.feedback.includes("Donor")
              ? "Feedback recorded"
              : "Confirm handoff details were clear"}
          </button>
        )}
        <p className="fine-print">
          Only the agreed quantity is carried on this run. Remaining packs are
          not automatically assigned elsewhere.
        </p>
        <ButtonLink href="/donor/impact" secondary>
          View my contribution
        </ButtonLink>
      </section>
      <section className="card">
        <h2>Follow the direct handoff</h2>
        <Progress state={s} />
        <p className="fine-print">
          Recipient details are private. No home address is requested.
        </p>
      </section>
    </div>
  );
}
