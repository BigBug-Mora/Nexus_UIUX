"use client";
import { Check, Heart, ShieldCheck, Sprout, Trophy, Users } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals } from "@/demo/model";
import { achievementOwner, type Role } from "@/demo/accounts";
import { personalAchievements } from "@/demo/achievements";
import { ButtonLink, Metric } from "./ui";

const milestones = [
  { target: 1, name: "First ripple", description: "Your first confirmed handoff.", icon: Sprout },
  { target: 5, name: "Helping hand", description: "Five moments of care, followed through.", icon: Heart },
  { target: 10, name: "Steady support", description: "Ten confirmed handoffs. A difference that adds up.", icon: ShieldCheck },
];

export function Impact({ role }: { role: Role }) {
  const { state: s, account } = useDemo();
  // Keep the recipient's existing food summary free of achievement mechanics.
  if (role === "recipient") {
    const n = s.listings.reduce((sum, l) => { const t = totals(s, l.id); return { handoffs: sum.handoffs + t.handoffs, delivered: sum.delivered + t.delivered }; }, { handoffs: 0, delivered: 0 });
    return <div className="dashboard-grid"><div className="metric-grid three">
      <Metric value={s.listings.reduce((sum, l) => sum + l.quantity, 0)} label="Packs offered" />
      <Metric value={n.delivered} label="Packs received" icon={Check} />
      <Metric value={n.handoffs} label="Confirmed handoffs" icon={Users} />
    </div><section className="support-card"><Heart size={30}/><div><h3>Everyone belongs at the table.</h3><p>Choose the food and quantity that work for you. Your choice and privacy come first.</p></div></section></div>;
  }
  const n = personalAchievements(s, role, account ? achievementOwner(account) : "");
  const next = milestones.find(m => n.handoffs < m.target) || { target: Math.max(25, Math.floor(n.handoffs / 25 + 1) * 25), name: "Care champion" };
  const remaining = next.target - n.handoffs;
  const level = n.handoffs >= 25 ? "Care champion" : [...milestones].reverse().find(m => n.handoffs >= m.target)?.name || "A new beginning";
  return <div className="dashboard-grid achievements-page">
    <section className="achievement-story">
      <span className="eyebrow">YOUR CARE, IN ACTION · ALL TIME</span>
      <Heart size={30} aria-hidden="true" />
      <h2>{n.packs ? <>You helped {n.packs} food {n.packs === 1 ? "pack" : "packs"} reach someone’s table.</> : "Your first act of care starts here."}</h2>
      <p>{n.packs ? role === "donor" ? "Food you shared became food someone received. That’s a difference worth celebrating." : "You gave your time to bring food the rest of the way. Every confirmed handoff matters." : role === "donor" ? "Share food. When someone confirms receiving it, your story of impact begins." : "Give a little time to a delivery. Your achievements begin when the food is received."}</p>
      {!!n.areas.length && <span className="achievement-place">Food shared from {n.areas.join(" and ")}, received with your help.</span>}
    </section>
    <div className="metric-grid three">
      <Metric value={n.handoffs * 20} label="Your care points" icon={Heart}/>
      <Metric value={n.packs} label={role === "donor" ? "Your packs received" : "Packs you helped deliver"} icon={Check}/>
      <Metric value={n.handoffs} label="Your confirmed handoffs" icon={Users}/>
    </div>
    <section className="card achievement-next">
      <div className="card-heading"><h2>Your next milestone</h2><Trophy size={22} aria-hidden="true"/></div>
      <span className="tag">{level}</span>
      <h3>{next.name}</h3>
      <p>{remaining === 1 ? "One more confirmed handoff" : remaining + " more confirmed handoffs"} to earn this achievement.</p>
      <progress value={n.handoffs} max={next.target} aria-label={next.name + " achievement progress"}/>
      <small>{n.handoffs} of {next.target} confirmed handoffs</small>
      <ButtonLink href={role === "donor" ? "/donor" : "/volunteer"}>{role === "donor" ? "View your offers" : "Find a delivery"}</ButtonLink>
    </section>
    <section className="card achievement-collection">
      <div className="card-heading"><h2>Your badges</h2><ShieldCheck size={22} aria-hidden="true"/></div>
      {milestones.map(({ target, name, description, icon: Icon }) => <div key={name} className={n.handoffs >= target ? "badge earned" : "badge"}>
        <span><Icon size={28} aria-hidden="true"/></span><div><h3>{name}</h3><p>{n.handoffs >= target ? "Earned · " + description : Math.min(n.handoffs, target) + " of " + target + " confirmed handoffs"}</p></div>{n.handoffs >= target && <Check size={20} aria-label="Earned"/>}
      </div>)}
      <p className="fine-print">20 points per recipient-confirmed handoff. Only food actually received counts. Safe refusals and cancellations never take points away.</p>
    </section>
  </div>;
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
