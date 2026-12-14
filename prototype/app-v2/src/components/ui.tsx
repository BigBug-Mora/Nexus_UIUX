import Link from "next/link";
import {
  ArrowRight,
  Check,
  Heart,
  MapPin,
  Package,
  Route,
  ShieldCheck,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { type State, time, matches, currentListing, handoffPoint } from "@/demo/model";
export const packCount = (quantity: number) => `${quantity} ${quantity === 1 ? "pack" : "packs"}`;
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Food Relay welcome">
      <span>
        <Wheat size={25} />
      </span>
      <b>
        Food Relay<small>GOOD FOOD. SHARED.</small>
      </b>
    </Link>
  );
}
export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      className={secondary ? "button secondary" : "button primary"}
      href={href}
    >
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}
export function Empty({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="empty">
      <Package size={30} />
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
export function Metric({
  value,
  label,
  icon: Icon = Package,
}: {
  value: number;
  label: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="metric">
      <Icon size={18} />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
export const statusNames = {
  available: "Available food", pending_donor: "Waiting for donor confirmation", reserved: "Finding a volunteer", assigned: "Volunteer assigned", ready: "Pickup checked", transit: "Food collected", arrived: "Arrived", received: "Receipt confirmed", closed: "Delivery cancelled", rejected: "Delivery stopped",
};
export function deliveryStatusLabel(state: Pick<State, "status" | "events">) {
  if (state.status === "closed") {
    if (state.events.some(e => e.text.startsWith("Donor confirmation expired"))) return "Request expired";
    if (state.events.some(e => e.text.startsWith("Donor declined"))) return "Request declined";
  }
  return statusNames[state.status];
}
export function Status({ state }: { state: State }) { return <Tag>{deliveryStatusLabel(state)}</Tag>; }
export function Progress({ state }: { state: State }) {
  const steps = ["Waiting for donor confirmation", "Finding a volunteer", "Volunteer assigned", "Pickup checked", "Food collected", "Arrived", "Receipt confirmed"];
  const index = {available:-1,pending_donor:0,reserved:1,assigned:2,ready:3,transit:4,arrived:5,received:6,closed:-1,rejected:-1}[state.status];
  return <ol className="timeline">{steps.map((label,i)=><li key={label} className={i<=index ? "done" : ""} aria-current={i===index ? "step" : undefined}><span>{i<index ? <Check size={14} /> : i+1}</span><div><strong>{label}</strong><small>{["Packs held until the donor confirms.", "Food ready. Waiting for a volunteer.", "Volunteer accepted. Arrival estimate available.", "Donor checked the food.", "Volunteer collected your food.", "Check your food before confirming.", "Received quantity recorded."][i]}</small></div></li>)}</ol>;
}
export function Mission({
  href,
  done,
  role,
}: {
  href: string;
  done: boolean;
  role: string;
}) {
  return (
    <Link href={href} className="mission">
      <div className="mission-icon">
        <Heart size={23} />
      </div>
      <div>
        <span className="eyebrow">YOUR EVENING MISSION</span>
        <h3>
          {role === "donor"
            ? "Share one batch with care"
            : "Complete one direct handoff"}
        </h3>
        <p>
          {done
            ? "1 of 1 complete · see your recognition"
            : "0 of 1 complete · recipient receipt counts"}
        </p>
      </div>
      <ArrowRight size={19} />
    </Link>
  );
}
export function RunSummary({ state }: { state: State }) {
  const food = currentListing(state), match = matches(state)[0], point = handoffPoint(state);
  if (!food || !match) return null;
  const privateDetails = ["assigned", "ready", "transit", "arrived"].includes(state.status);
  return <>
    <div className="run-head"><div><h3>{food.name}</h3><p>{packCount(state.request.quantity)} · {food.contents}</p></div></div>
    <div className="stop"><MapPin size={18} aria-hidden="true" /><div><strong>{food.donor} · {food.area}</strong><small>{privateDetails ? food.pickupPoint + " · " : ""}Pickup {time(food.pickupStart)}–{time(food.pickupEnd)}</small></div><b>{time(match.pickup)}<small>Est.</small></b></div>
    <div className="stop"><MapPin size={18} aria-hidden="true" /><div><strong>Delivery · {point.name}{point.area ? ", " + point.area : ""}</strong><small>{point.directions}{point.directions ? " · " : ""}Estimated arrival {time(match.arrival)}</small></div><b>{time(match.arrival)}<small>ETA</small></b></div>
  </>;
}
export function CareNote() {
  return (
    <p className="care-note">
      <ShieldCheck size={17} /> Safe refusals always come without a penalty.
    </p>
  );
}
export function RouteArt() {
  return (
    <div className="route-art">
      <svg
        viewBox="0 0 600 230"
        role="img"
        aria-label="Illustrative delivery route; follow the text directions"
      >
        <rect width="600" height="230" fill="#e6ecde" />
        <path d="M0 0h140q90 110-50 180H0" fill="#c6dcd6" />
        <path d="M340 0h100v95H340M180 155h110v75H180" fill="#d1dfb7" />
        {[90, 210, 330, 450, 550].map((x) => (
          <path
            key={x}
            d={`M${x} 0l20 230`}
            stroke="#fdf9f3"
            strokeWidth="12"
          />
        ))}
        {[65, 140, 205].map((y) => (
          <path
            key={y}
            d={`M0 ${y}L600 ${y - 35}`}
            stroke="#fdf9f3"
            strokeWidth="12"
          />
        ))}
        <path
          d="M135 135l135-10 5 60 95-10-5-85 135-10"
          fill="none"
          stroke="white"
          strokeWidth="13"
        />
        <path
          d="M135 135l135-10 5 60 95-10-5-85 135-10"
          fill="none"
          stroke="#174d45"
          strokeWidth="6"
        />
        <circle
          cx="135"
          cy="135"
          r="11"
          fill="#282f24"
          stroke="white"
          strokeWidth="4"
        />
        <rect
          x="490"
          y="70"
          width="20"
          height="20"
          rx="5"
          fill="#995634"
          stroke="white"
          strokeWidth="4"
        />
      </svg>
      <Tag>
        <Route size={13} /> Illustrative route
      </Tag>
    </div>
  );
}
