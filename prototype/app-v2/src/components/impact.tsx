"use client";
import { Check, Heart, ShieldCheck, Users, Wheat } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals } from "@/demo/model";
import { type Role } from "@/demo/accounts";
import { Metric } from "./ui";
export function Impact({ role }: { role: Role }) {
  const { state: s } = useDemo();
  const n = totals(s);
  return (
    <div className="dashboard-grid">
      {role !== "recipient" && (
        <section className="feature-card impact-feature">
          <div>
            <span className="eyebrow">TONIGHT’S MISSION</span>
            <h2>
              Close the loop.
              <br />
              Keep the care going.
            </h2>
            <p>
              One recipient-confirmed handoff. Care and follow-through count,
              never speed or load.
            </p>
            <div className="progress-track">
              <span style={{ width: n.handoffs * 100 + "%" }} />
            </div>
            <small>{n.handoffs} of 1 confirmed handoff</small>
          </div>
          <div className="quantity-ticket">
            <Heart size={24} />
            <strong>{n.handoffs * 20}</strong>
            <span>CARE POINTS</span>
          </div>
        </section>
      )}
      <div className="metric-grid three">
        <Metric
          value={s.status === "draft" ? 0 : s.quantity}
          label="Packs offered"
        />
        <Metric value={s.received} label="Packs received" icon={Check} />
        <Metric value={n.handoffs} label="Confirmed handoffs" icon={Users} />
      </div>
      <p className="fine-print">
        These are fictional scenario counts, not real-world impact. Offered
        packs and recipient-confirmed packs are deliberately separate. No meal
        or carbon conversions.
      </p>
      {role !== "recipient" && (
        <>
          <section className="card">
            <div className="card-heading">
              <h2>A little recognition</h2>
              <ShieldCheck size={21} />
            </div>
            <div className={n.handoffs ? "badge earned" : "badge"}>
              <span>
                <Wheat size={35} />
              </span>
              <div>
                <h3>Care in motion{n.handoffs ? " · earned" : ""}</h3>
                <p>
                  One positive recipient-confirmed receipt earns this badge and
                  20 care points, once per run.
                </p>
              </div>
              {!!n.handoffs && <Check size={21} />}
            </div>
            <p className="fine-print">
              Cancelling, rejecting or stopping for safety never creates false
              credit and never earns a penalty.
            </p>
          </section>

        </>
      )}
      {role === "recipient" && (
        <section className="support-card">
          <Heart size={30} />
          <div>
            <h3>Everyone belongs at the table.</h3>
            <p>
              There are no recipient rankings, hardship scores or rewards for
              taking more food. Your choice and privacy come first.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
export function Activity() {
  const { state: s } = useDemo();
  return (
    <section className="card narrow-content">
      <h2>The evening, as it happened</h2>
      <p className="muted">Fictional actions and fixed simulated timestamps.</p>
      <ol className="activity-list">
        {[...s.events].reverse().map((event, i) => (
          <li key={i}>
            <time>{event.time}</time>
            <p>{event.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
