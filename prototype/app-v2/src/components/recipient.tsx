"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, HandHeart, MapPin } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { matches, suggested, time } from "@/demo/model";
import { ButtonLink, Tag } from "./ui";
export function HouseholdRequest() {
  const { state: s, act } = useDemo();
  const router = useRouter();
  const [quantity, setQuantity] = useState(s.request.quantity),
    [suitable, setSuitable] = useState(s.request.acceptsBakery),
    [error, setError] = useState("");
  return (
    <section className="card form-card">
      <div className="card-heading">
        <h2>What works for your household?</h2>
        <HandHeart size={24} />
      </div>
      <p>
        Request 1–10 packs. We suggest the smaller of your request and the
        donor’s offered quantity. You decide whether to accept; a partial match
        is never automatic.
      </p>
      {["draft", "available"].includes(s.status) ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
              setError("Choose a whole number from 1 to 10.");
              return;
            }
            act({ type: "updateRequest", quantity, acceptsBakery: suitable });
            router.push("/recipient/delivery");
          }}
        >
          <label>
            Packs requested
            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
            />
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={suitable}
              onChange={(e) => setSuitable(e.target.checked)}
            />
            Sealed bakery packs are suitable to suggest for this request. I’ll
            still review ingredient details before accepting.
          </label>
          <div className="info-box">
            <MapPin size={21} />
            <div>
              <strong>Agreed public handoff area · Maradana</strong>
              <small>
                Fictional library forecourt · 17:50–{time(s.cutoff)}. No home
                address is requested.
              </small>
            </div>
          </div>
          {error && (
            <p className="alert error" role="alert">
              {error}
            </p>
          )}
          <button className="button primary">
            Save my request <ArrowRight size={18} />
          </button>
          <p className="fine-print">
            FR-041 is the one recipient request in this demo. A trusted person
            can help complete the same form.
          </p>
        </form>
      ) : (
        <>
          <p className="alert">
            This request is already reserved or closed. Review its current
            delivery update.
          </p>
          <ButtonLink href="/recipient/delivery">
            View delivery update
          </ButtonLink>
        </>
      )}
    </section>
  );
}
export function Delivery() {
  const { state: s, act } = useDemo();
  const r = s.request,
    match = matches(s)[0];
  const [reviewed, setReviewed] = useState(false),
    [checked, setChecked] = useState(false),
    [quantity, setQuantity] = useState(
      s.picked || s.request.confirmed || suggested(s),
    ),
    [help, setHelp] = useState(false);
  return (
    <div className="narrow-content">
      <section className="collection-card">
        <span className="eyebrow">YOUR PRIVATE DIRECT HANDOFF · FR-041</span>
        <h2>
          {s.status === "received"
            ? `${s.received} packs received`
            : ["closed", "rejected"].includes(s.status)
              ? "Delivery not available"
            : r.confirmed
              ? `${r.confirmed} of ${r.quantity} packs reserved`
              : s.status === "available"
                ? `${suggested(s)} of ${r.quantity} packs suggested`
                : "Waiting for a suitable offer"}
        </h2>
        <p>
          {s.status === "received"
            ? "Receipt recorded. Thank you for closing the loop."
            : s.status === "arrived"
              ? "Your volunteer has arrived. Check the packs and confirm what you receive."
            : s.status === "transit"
              ? "The volunteer is on the way. Your receipt is still unconfirmed."
            : ["closed", "rejected"].includes(s.status)
              ? "This run is closed. Review the update below before making any travel plans."
            : s.status === "available"
              ? "Review the actual amount and ingredients. Only accept if it works for you."
              : r.confirmed
                ? "A volunteer carries only your agreed quantity. Please wait for the arrival update."
                : "No delivery is confirmed. Please do not travel yet."}
        </p>
        <Tag>
          {s.status === "received"
            ? "Receipt confirmed"
            : r.status === "accepted"
              ? "Quantity accepted"
              : r.status}
        </Tag>
      </section>
      <section className="card">
        {["closed", "rejected"].includes(s.status) ? (
          <p className="alert error" role="status">
            {s.issue} Food unavailable for this run. Please do not travel. No
            receipt is confirmed.
          </p>
        ) : s.status === "draft" ? (
          <>
            <h2>Your request is saved.</h2>
            <p>
              {r.quantity} packs requested. A donor must publish a suitable
              offer before there can be a match.
            </p>
          </>
        ) : (
          <>
            <h2>
              {s.status === "received"
                ? "Your handoff is complete."
                : s.status === "available"
                  ? "Does this suggestion work for you?"
                  : "Your direct delivery"}
            </h2>
            <h3>Ingredients & suitability</h3>
            <p>{s.ingredients}</p>
            <div className="info-box">
              <MapPin size={21} />
              <div>
                <strong>Your agreed public point</strong>
                <small>
                  Fictional library forecourt, Maradana · beside the noticeboard
                  · 17:50–{time(s.cutoff)}
                </small>
              </div>
            </div>
            {s.status === "available" && (
              <>
                <p>
                  {suggested(s)} packs suggested from {s.quantity} offered.{" "}
                  {suggested(s) < r.quantity
                    ? "This is less than requested. You can accept or decline without a penalty."
                    : "Only your requested amount is reserved; remaining food stays with the donor."}
                </p>
                {!match.eligible && (
                  <p className="alert error">
                    No feasible delivery. {match.reasons.join(". ")} Do not
                    travel.
                  </p>
                )}
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={reviewed}
                    onChange={(e) => setReviewed(e.target.checked)}
                  />
                  I reviewed the ingredients and actual quantity, and this
                  suggestion works for me.
                </label>
                <button
                  className="button primary"
                  disabled={!reviewed || !match.eligible}
                  onClick={() => act({ type: "respond", accept: true })}
                >
                  Accept suggested quantity <Check size={18} />
                </button>
                <button
                  className="button text"
                  onClick={() => act({ type: "respond", accept: false })}
                >
                  Decline suggestion
                </button>
              </>
            )}
            {s.status === "reserved" && (
              <p className="alert">
                Your quantity is reserved. No volunteer has accepted yet. This
                is not an arrival promise; please wait.
              </p>
            )}
            {["assigned", "ready"].includes(s.status) && (
              <p className="alert">
                {match.name} accepted the run. Estimated arrival{" "}
                {time(match.arrival)}. The donor and volunteer still need to
                check pickup.
              </p>
            )}
            {s.status === "transit" && (
              <p className="alert">
                {s.picked} packs are on the way. Estimated arrival{" "}
                {time(match.arrival)}; this is a simulated estimate. Wait for
                the arrival update.
              </p>
            )}
            {s.status === "arrived" && (
              <>
                <p className="alert">
                  The volunteer has reached your agreed public point. Check the
                  labels, seals and actual quantity before confirming receipt.
                </p>
                <label>
                  Quantity actually received · packs
                  <input
                    type="number"
                    min="1"
                    max={s.picked}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                  />
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                  />
                  I received and checked this quantity; it is suitable to
                  accept.
                </label>
                <button
                  className="button primary"
                  disabled={
                    !checked ||
                    !Number.isInteger(quantity) ||
                    quantity < 1 ||
                    quantity > s.picked
                  }
                  onClick={() => act({ type: "receive", quantity })}
                >
                  Confirm food received <Check size={18} />
                </button>
                <button
                  className="button text danger"
                  onClick={() =>
                    act({
                      type: "issue",
                      reason: "Recipient could not accept the delivered food",
                    })
                  }
                >
                  Food is unsuitable · stop handoff
                </button>
              </>
            )}
            {s.status === "received" && (
              <>
                <p className="alert">
                  {s.received} packs recorded as received, once.{" "}
                  {s.received < s.picked
                    ? `${s.picked - s.received} pack(s) remain unconfirmed and excluded from impact. Follow-up is unresolved in this demo.`
                    : ""}
                </p>
                <button
                  className="button secondary"
                  disabled={s.feedback.includes("Recipient")}
                  onClick={() => act({ type: "feedback", role: "Recipient" })}
                >
                  {s.feedback.includes("Recipient")
                    ? "Feedback recorded"
                    : "Confirm handoff details were clear"}
                </button>
              </>
            )}
            {["reserved", "assigned", "ready"].includes(s.status) && (
              <button
                className="button text"
                onClick={() => act({ type: "respond", accept: false })}
              >
                Decline before pickup
              </button>
            )}
            <small className="muted">
              Last update {s.events.at(-1)?.time} · simulated evening
            </small>
          </>
        )}
        <button
          className="button text"
          onClick={() => setHelp(!help)}
          aria-expanded={help}
        >
          Need help with the handoff?
        </button>
        {help && (
          <p className="alert">
            Ask a trusted person to help review the details. After assignment,
            use the agreed public handoff information. This demo sends no calls
            or messages; do not enter a real home address.
          </p>
        )}
      </section>
    </div>
  );
}
