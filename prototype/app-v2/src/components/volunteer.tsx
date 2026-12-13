"use client";
import { useRef, useState } from "react";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { matches, time } from "@/demo/model";
import {
  ButtonLink,
  CareNote,
  Empty,
  RouteArt,
  RunSummary,
  Status,
} from "./ui";
export function Runs() {
  const { state: s, act } = useDemo();
  const dialog = useRef<HTMLDialogElement>(null);
  const [checking, setChecking] = useState(false),
    [reason, setReason] = useState("Food or packaging is unsuitable");
  const candidates = matches(s),
    match = candidates[0];
  if (["draft", "available"].includes(s.status))
    return (
      <section className="card narrow-content">
        <Empty title="No accepted recipient match yet.">
          A donor must publish food and the recipient must accept the actual
          quantity before you can take this run.
        </Empty>
        <ButtonLink href="/volunteer">Back to my home</ButtonLink>
      </section>
    );
  return (
    <div className="detail-grid">
      <section className="card route-card">
        <RouteArt />
        <div className="route-content">
          <div className="card-heading">
            <h2>Donor → recipient</h2>
            <Status state={s} />
          </div>
          <RunSummary state={s} />
          <details>
            <summary>Why this match?</summary>
            <p>
              {match.eligible
                ? "This pickup fits your carrying capacity and both handoff windows."
                : "This pickup cannot be completed within the current requirements."}{" "}
              Matches also consider the recipient’s food preferences and ingredient details.
            </p>
            {candidates.map((c) => (
              <div className="candidate" key={c.name}>
                <strong>
                  {c.name} · {c.eligible ? "Eligible" : "Unavailable"}
                </strong>
                <small>
                  {c.vehicle} · {c.load} packs · arrival {time(c.arrival)}
                </small>
                <p>
                  {c.eligible
                    ? `${c.buffer} minutes before the recipient’s cutoff. Recipient acceptance does not guarantee a completed delivery.`
                    : c.reasons.join(". ")}
                </p>
              </div>
            ))}
          </details>
          {["assigned", "ready", "transit", "arrived"].includes(s.status) && (
            <details>
              <summary>Private handoff directions</summary>
              <p>
                Collect at the Pettah bakery front counter. Deliver to the
                library forecourt in Maradana, beside the noticeboard.
              </p>
            </details>
          )}
          {s.status === "reserved" && (
            <button
              className="button primary"
              disabled={!match.eligible}
              onClick={() => act({ type: "accept" })}
            >
              Accept pickup <ArrowRight size={18} />
            </button>
          )}
          {s.status === "assigned" && (
            <p className="alert">
              Run accepted. Ask the donor to confirm the {s.request.confirmed}
              -pack pickup check in their My offers page before you collect.
            </p>
          )}
          {s.status === "ready" && (
            <>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={checking}
                  onChange={(e) => setChecking(e.target.checked)}
                />
                The agreed quantity, seals and labels match the donor’s
                handover.
              </label>
              <button
                className="button primary"
                disabled={!checking}
                onClick={() => act({ type: "pickup" })}
              >
                Confirm pickup <Check size={18} />
              </button>
            </>
          )}
          {s.status === "transit" && (
            <>
              <p className="alert">
                {s.picked} packs on the way. Arrival estimate{" "}
                {time(match.arrival)}. Receipt and points remain unconfirmed.
              </p>
              <button
                className="button primary"
                onClick={() => act({ type: "arrive" })}
              >
                I’ve reached the handoff point <Check size={18} />
              </button>
            </>
          )}
          {s.status === "arrived" && (
            <p className="alert" role="status">
              Arrival recorded. The recipient must check the packs and confirm
              the actual amount received. Your arrival alone earns no completion
              points.
            </p>
          )}
          {s.status === "received" && (
            <>
              <p className="alert">
                Recipient confirmed {s.received} packs received. Thank you for
                completing the direct handoff.
              </p>
              <ButtonLink href="/volunteer/impact">See your impact</ButtonLink>
              <button
                className="button text"
                disabled={s.feedback.includes("Volunteer")}
                onClick={() => act({ type: "feedback", role: "Volunteer" })}
              >
                {s.feedback.includes("Volunteer")
                  ? "Feedback recorded"
                  : "Confirm handoff details were clear"}
              </button>
            </>
          )}
          {["assigned", "ready"].includes(s.status) && (
            <button
              className="button text danger"
              onClick={() => dialog.current?.showModal()}
            >
              Cancel pickup · no penalty
            </button>
          )}
          {["closed", "rejected"].includes(s.status) && (
            <p className="alert error" role="status">
              {s.issue} No recipient receipt or success credit was recorded.
            </p>
          )}
          <CareNote />
        </div>
      </section>
      <section className="card trip-card">
        <span className="eyebrow">CARE COMES FIRST</span>
        <h2>Stop if something isn’t right.</h2>
        <div className="info-box">
          <ShieldCheck />
          <p>
            Food suitability and the recipient’s choice come before completing a
            run.
          </p>
        </div>
        {["assigned", "ready", "transit", "arrived"].includes(s.status) ? (
          <>
            <label>
              Report a problem
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              >
                <option>Food or packaging is unsuitable</option>
                <option>
                  Recipient could not be reached at the agreed point
                </option>
                <option>Delivery cannot be completed safely</option>
              </select>
            </label>
            <button
              className="button secondary danger"
              onClick={() => act({ type: "issue", reason })}
            >
              Stop and report this handoff
            </button>
            <p className="fine-print">
              Stopping records an incomplete delivery. Collected packs are not
              recorded as received.
            </p>
          </>
        ) : (
          <p>
            No speed or volume bonuses. Decline a suggested run simply by
            returning home.
          </p>
        )}
        <ButtonLink href="/volunteer" secondary>
          Back to my home
        </ButtonLink>
      </section>
      <dialog ref={dialog} className="reset-dialog">
        <h2>Cancel this pickup?</h2>
        <p>
          Cancelling will release the reserved food. No replacement is available
          before pickup closes. The recipient will see that delivery is unavailable.
        </p>
        <button
          autoFocus
          className="button primary"
          onClick={() => {
            act({ type: "cancel" });
            dialog.current?.close();
          }}
        >
          Confirm cancellation
        </button>
        <button
          className="button secondary"
          onClick={() => dialog.current?.close()}
        >
          Keep my pickup
        </button>
      </dialog>
    </div>
  );
}
