"use client";
import { Check, Heart, ShieldCheck, Users, Wheat } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals } from "@/demo/model";
import { type Role } from "@/demo/accounts";
import { Metric } from "./ui";
export function Impact({ role }: { role: Role }) {
  const { state: s } = useDemo();
  const n = s.listings.reduce((sum, l) => { const t = totals(s, l.id); return { handoffs: sum.handoffs + t.handoffs, delivered: sum.delivered + t.delivered }; }, { handoffs: 0, delivered: 0 });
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
              <span style={{ width: Math.min(n.handoffs, 1) * 100 + "%" }} />
            </div>
            <small>{Math.min(n.handoffs, 1)} of 1 confirmed handoff</small>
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
          value={s.listings.reduce((sum, l) => sum + l.quantity, 0)}
          label="Packs offered"
        />
        <Metric value={n.delivered} label="Packs received" icon={Check} />
        <Metric value={n.handoffs} label="Confirmed handoffs" icon={Users} />
      </div>

      {role !== "recipient" && (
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
                Complete a confirmed handoff to earn this badge and 20 points.
              </p>
            </div>
            {!!n.handoffs && <Check size={21} />}
          </div>
          <p className="fine-print">
            Safe refusals never reduce your points.
          </p>
        </section>
      )}
      {role === "recipient" && (
        <section className="support-card">
          <Heart size={30} />
          <div>
            <h3>Everyone belongs at the table.</h3>
            <p>
              Choose the food and quantity that work for you. Your choice and
              privacy come first.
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
      <ol className="activity-list">
        {[...s.deliveries.flatMap(d => d.events.map(e => ({ ...e, text: `${d.id}: ${e.text}` })))].sort((a, b) => b.time.localeCompare(a.time)).map((event, i) => (
          <li key={i}>
            <time>{event.time}</time>
            <p>
              {event.text
                .replace(" · fictional scenario", "")
                .replace("Fictional matching inputs updated", "Delivery preferences updated")
                .replace(". No receipt or success credit; follow-up is unresolved in this demo", ". No receipt recorded")}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
