"use client";
import Link from "next/link";
import { Check, LockKeyhole, Trophy } from "lucide-react";
import { achievementOwner } from "@/demo/accounts";
import { personalAchievements } from "@/demo/achievements";
import { badgeProgress, pointsPerHandoff, roleBadges, type BadgeRole } from "@/demo/badges";
import { useDemo } from "@/demo/provider";
import { Impact } from "./impact";
import { badgeIcons } from "./badge-symbols";

export function LevelBadge({ role }: { role: BadgeRole }) {
  const { state, account } = useDemo();
  const { handoffs } = personalAchievements(state, role, account ? achievementOwner(account) : "");
  const { current } = badgeProgress(role, handoffs);
  const index = current ? roleBadges[role].indexOf(current) : 0;
  const Icon = badgeIcons[role][index];
  const name = current?.name || "Getting started";
  return <Link href={`/${role}/badges`} className="level-badge" aria-label={`${name} · View all ${role} badges`} title={`${name} · View badges`}>
    <Icon size={21} aria-hidden="true"/><span>{name}</span>
  </Link>;
}

export function Badges({ role }: { role: BadgeRole }) {
  const { state, account } = useDemo();
  const { handoffs } = personalAchievements(state, role, account ? achievementOwner(account) : "");
  const { current, next, points } = badgeProgress(role, handoffs);
  return <div className="badges-page">
    <section className="card badge-level-summary" aria-labelledby="current-level-heading">
      <span className="eyebrow">YOUR {role.toUpperCase()} LEVEL</span>
      <div className="card-heading"><h2 id="current-level-heading">{current?.name || "Getting started"}</h2><Trophy size={26} aria-hidden="true"/></div>
      <p><strong>{points} care points</strong> · {handoffs} confirmed {handoffs === 1 ? "handoff" : "handoffs"}</p>
      {next ? <>
        <p><strong>Next: {next.name}</strong> at {next.target * pointsPerHandoff} points.</p>
        <progress value={points} max={next.target * pointsPerHandoff} aria-label={`Progress to ${next.name}`}/>
        <p>{next.target * pointsPerHandoff - points} points to go · {next.target - handoffs} more confirmed {next.target - handoffs === 1 ? "handoff" : "handoffs"}</p>
      </> : <p>You’ve earned every {role} badge. Every handoff you complete continues to add to your personal impact.</p>}
      <p className="fine-print">Earn {pointsPerHandoff} points when a recipient confirms receiving food {role === "donor" ? "you shared" : "you delivered"}. Safe refusals and cancellations never take points away.</p>
    </section>
    <section aria-labelledby="all-badges-heading">
      <h2 id="all-badges-heading">All {role} badges</h2>
      <ol className="badge-catalogue">
        {roleBadges[role].map((badge, index) => {
          const Icon = badgeIcons[role][index];
          const earned = handoffs >= badge.target;
          const isCurrent = current === badge;
          return <li className={`card badge-detail${earned ? " earned" : ""}`} key={badge.name}>
            <div className="badge-detail-icon"><Icon size={30} aria-hidden="true"/></div>
            <div className="badge-detail-copy">
              <span className="badge-detail-status">{earned ? <Check size={16} aria-hidden="true"/> : <LockKeyhole size={16} aria-hidden="true"/>}{isCurrent ? "Current level · Earned" : earned ? "Earned" : "Locked"}</span>
              <h3>{badge.name}</h3><p>{badge.description}</p>
              <strong>{badge.target * pointsPerHandoff} points · {badge.target} confirmed {badge.target === 1 ? "handoff" : "handoffs"}</strong>
              {!earned && <small>{badge.target * pointsPerHandoff - points} more points to unlock</small>}
            </div>
          </li>;
        })}
      </ol>
    </section>
    <section className="badge-impact" aria-labelledby="badge-impact-heading">
      <h2 id="badge-impact-heading">Your personal impact</h2>
      <Impact role={role}/>
    </section>
  </div>;
}
