"use client";
import Link from "next/link";
import {
  ArrowRight,
  HandHeart,
  Heart,
  Package,
  ShieldCheck,
  Wheat,
} from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals } from "@/demo/model";
import { type Role } from "@/demo/accounts";
import {
  ButtonLink,
  CareNote,
  Metric,
  Mission,
  RunSummary,
  Status,
  Tag,
} from "./ui";
export function Dashboard({ role }: { role: Role }) {
  const { state: s } = useDemo();
  const n = totals(s),
    r = s.request;
  if (role === "donor")
    return (
      <div className="dashboard-grid">
        <section className="feature-card">
          <div>
            <span className="eyebrow">DONOR → VOLUNTEER → RECIPIENT</span>
            <h2>
              A little surplus.
              <br />
              One direct connection.
            </h2>
            <p>
              Share labelled bakery packs with a recipient through a volunteer.
            </p>
            <ButtonLink
              href={s.status === "draft" ? "/donor/new" : "/donor/offers"}
            >
              {s.status === "draft"
                ? "Share surplus"
                : s.status === "assigned"
                  ? "Check the pickup"
                  : "View my offer"}
            </ButtonLink>
          </div>
          <span className="feature-illustration">
            <Wheat size={58} />
          </span>
        </section>
        <div className="metric-grid">
          <Metric value={s.received} label="Packs received" />
          <Metric
            value={n.handoffs}
            label="Confirmed handoffs"
            icon={HandHeart}
          />
        </div>
        {s.status !== "draft" ? (
          <section className="card">
            <div className="card-heading">
              <h2>Your active offer</h2>
              <Status state={s} />
            </div>
            <div className="run-head">
              <span className="food-icon">
                <Wheat />
              </span>
              <div>
                <h3>Sealed bakery packs</h3>
                <p>
                  {s.quantity} offered · {n.reserved} reserved · {n.remaining}{" "}
                  outside this run
                </p>
              </div>
            </div>
            <Link href="/donor/offers" className="row-link">
              Follow this handoff <ArrowRight size={17} />
            </Link>
          </section>
        ) : (
          <section className="card how-card">
            <span className="eyebrow">THREE PEOPLE. ONE SIMPLE RELAY.</span>
            <h2>You share. A neighbour receives.</h2>
            <div>
              <span>1</span>
              <p>A recipient reviews and accepts a suitable quantity.</p>
            </div>
            <div>
              <span>2</span>
              <p>A volunteer accepts a feasible direct delivery.</p>
            </div>
            <div>
              <span>3</span>
              <p>You check pickup; the recipient confirms receipt.</p>
            </div>
          </section>
        )}
        <Mission role={role} done={!!n.handoffs} href="/donor/impact" />
        <CareNote />
      </div>
    );
  if (role === "volunteer")
    return (
      <div className="dashboard-grid">
        <section className="feature-card teal">
          <div>
            <span className="eyebrow">ONE DONOR. ONE RECIPIENT. ONE RUN.</span>
            <h2>
              Make a direct
              <br />
              connection.
            </h2>
            <p>Check the agreed quantity, both windows and the handoff area.</p>
            <Tag>
              <ShieldCheck size={13} /> Care over speed, always
            </Tag>
          </div>
          <span className="feature-illustration">
            <HandHeart size={58} />
          </span>
        </section>
        <section className="card">
          <div className="card-heading">
            <h2>Tonight’s pickup</h2>
            <Status state={s} />
          </div>
          {["draft", "available"].includes(s.status) ? (
            <>
              <div className="empty-inline">
                <Package size={28} />
                <h3>
                  {s.status === "draft"
                    ? "No offer ready just yet."
                    : "Waiting for the recipient’s choice."}
                </h3>
                <p>
                  {s.status === "draft"
                    ? "A donor needs to list sealed packs first."
                    : "The recipient must accept the actual amount before a volunteer can take the run."}
                </p>
              </div>
              <Link className="row-link" href="/demo">
                Review the full demo story <ArrowRight size={17} />
              </Link>
            </>
          ) : (
            <>
              <RunSummary state={s} />
              <ButtonLink href="/volunteer/runs">
                {s.status === "reserved"
                  ? "Review suggested pickup"
                  : "View pickup details"}
              </ButtonLink>
            </>
          )}
        </section>
        <Mission role={role} done={!!n.handoffs} href="/volunteer/impact" />
        <div className="metric-grid">
          <Metric
            value={n.handoffs}
            label="Confirmed handoffs"
            icon={HandHeart}
          />
          <Metric value={n.handoffs * 20} label="Care points" icon={Heart} />
        </div>
        <CareNote />
      </div>
    );
  return (
    <div className="dashboard-grid">
      <section className="feature-card teal">
        <div>
          <span className="eyebrow">YOUR PRIVATE DIRECT HANDOFF</span>
          <h2>
            {s.status === "received"
              ? `${s.received} packs received. Thank you.`
              : r.confirmed
                ? `${r.confirmed} packs, reserved for you.`
                : "Food that works for you."}
          </h2>
          <p>
            {r.confirmed
              ? "Follow your volunteer’s update. Completion stays unconfirmed until you acknowledge receipt."
              : "Review the food and quantity before accepting a match. You choose whether it works for your household."}
          </p>
          <ButtonLink
            href={
              s.status === "draft"
                ? "/recipient/request"
                : "/recipient/delivery"
            }
          >
            {s.status === "draft" ? "View my request" : "View my delivery"}
          </ButtonLink>
        </div>
        <span className="feature-illustration">
          <HandHeart size={54} />
        </span>
      </section>
      <section className="card">
        <div className="card-heading">
          <h2>Your request at a glance</h2>
          <Tag>Private · FR-041</Tag>
        </div>
        <div className="request-overview">
          <strong>
            {r.quantity}
            <small>PACKS REQUESTED</small>
          </strong>
          <span className="request-state">
            <span />
            {s.status === "received"
              ? "Receipt confirmed"
              : r.confirmed
                ? `${r.confirmed} reserved`
                : s.status === "available"
                  ? "Suggestion ready to review"
                  : "No delivery confirmed"}
          </span>
        </div>
        <p>
          {s.status === "closed" || s.status === "rejected"
            ? s.issue
            : !r.confirmed
              ? "A request is not a delivery promise. Wait for a feasible run and the volunteer’s arrival update."
              : "Your agreed point is public and fictional. Your home address is never requested."}
        </p>
        <Link href="/recipient/delivery" className="row-link">
          See my delivery update <ArrowRight size={17} />
        </Link>
      </section>
      <section className="support-card">
        <Heart size={27} />
        <div>
          <h3>Your choice stays yours.</h3>
          <p>
            Accept only a suitable amount. Decline or report a problem without a
            score penalty.
          </p>
        </div>
      </section>
      <Link href="/recipient/impact" className="row-link standalone">
        See the community’s shared impact <ArrowRight size={17} />
      </Link>
    </div>
  );
}
