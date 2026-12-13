import { ArrowDown, Clock3, MapPin, Package } from "lucide-react";
import { currentListing, handoffPoint, matches, time, type State } from "@/demo/model";

export function VolunteerMap({ state }: { state: State }) {
  const food = currentListing(state), point = handoffPoint(state), fit = matches(state)[0];
  if (!food || !fit) return null;
  const preview = state.status === "reserved";
  const handoff = ["transit", "arrived"].includes(state.status);
  const arrived = state.status === "arrived";
  return <section className="volunteer-map" aria-label="Delivery route overview">
    <div className="volunteer-map-canvas">
      <div className="map-heading"><span className="map-kicker">{preview ? "DELIVERY PREVIEW" : "YOUR DELIVERY"}</span><span className="map-estimate"><Clock3 size={14} aria-hidden="true" />{fit.arrival - fit.pickup} min trip · est.</span></div>
      <svg className="volunteer-map-drawing" viewBox="0 0 640 350" role="img" aria-label={`Illustrative route from ${food.area} pickup to ${point.area} public handoff. Not a geographic map.`}>
        <rect width="640" height="350" fill="#e9ebe5" />
        <path d="M0 0H85C140 65 40 130 86 210S170 290 135 350H0Z" fill="#bfd7d2" />
        <path d="M447 0H552V83H447ZM190 258H275V350H190ZM466 206H575V302H466Z" fill="#d3dfc6" />
        <g fill="none" stroke="#d6d9d1" strokeWidth="30">
          <path d="M127 -20L181 370M279 -20L333 370M430 -20L484 370M579 -20L633 370" />
          <path d="M70 95L660 34M48 207L660 146M100 323L660 263" />
        </g>
        <g fill="none" stroke="#fffdf7" strokeWidth="23">
          <path d="M127 -20L181 370M279 -20L333 370M430 -20L484 370M579 -20L633 370" />
          <path d="M70 95L660 34M48 207L660 146M100 323L660 263" />
        </g>
        <g fill="#dce0d7" stroke="#e9ebe5" strokeWidth="5">
          <rect x="204" y="102" width="58" height="55" rx="6" transform="rotate(-6 204 102)" />
          <rect x="351" y="90" width="56" height="57" rx="6" transform="rotate(-6 351 90)" />
          <rect x="370" y="208" width="56" height="62" rx="6" transform="rotate(-6 370 208)" />
          <rect x="218" y="214" width="57" height="46" rx="6" transform="rotate(-6 218 214)" />
        </g>
        <path d="M161 203L307 189L323 300L473 284L456 171L542 162" fill="none" stroke="#fffdf7" strokeWidth="14" strokeLinejoin="round" />
        <path d="M161 203L307 189L323 300L473 284L456 171L542 162" fill="none" stroke="#174d45" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={preview ? "10 7" : undefined} />
        <g fontFamily="Arial, sans-serif" fontWeight="700" fontSize="12" textAnchor="middle">
          <rect x="112" y="152" width="98" height="29" rx="14" fill="#282f24" /><text x="161" y="171" fill="#fffdf7">Pickup</text>
          <circle cx="161" cy="203" r="13" fill="#282f24" stroke="#fffdf7" strokeWidth="5" />
          <rect x="493" y="110" width="98" height="29" rx="14" fill="#174d45" /><text x="542" y="129" fill="#fffdf7">Handoff</text>
          <rect x="530" y="150" width="24" height="24" rx="6" fill="#dce992" stroke="#174d45" strokeWidth="4" />
        </g>
      </svg>
      <span className="map-illustration-label">Illustrative route</span>
    </div>
    <div className="map-trip-sheet">
      <div className="map-sheet-handle" aria-hidden="true" />
      <div className="map-trip-heading"><div><span className="eyebrow">{preview ? "PICKUP → PUBLIC HANDOFF" : arrived ? "AT THE HANDOFF" : handoff ? "NEXT STOP · HANDOFF" : "NEXT STOP · PICKUP"}</span><h2>{preview ? "One delivery. Two stops." : arrived ? "Waiting for receipt" : handoff ? point.name : food.donor}</h2></div><span className="map-load"><Package size={16} aria-hidden="true" />{state.request.confirmed} packs</span></div>
      <ol className="map-stop-list">
        <li><span className="map-stop-icon"><span aria-hidden="true">●</span></span><div><strong>{preview ? `${food.area} pickup` : food.donor}</strong><p>{preview ? food.area : `${food.area} · ${food.pickupPoint}`}</p></div><span className="map-stop-time">{time(food.pickupStart)}–{time(food.pickupEnd)}<small>Pickup window</small></span></li>
        <li className="map-stop-connector" aria-hidden="true"><ArrowDown size={16} /></li>
        <li><span className="map-stop-icon handoff"><MapPin size={18} aria-hidden="true" /></span><div><strong>{preview ? `${point.area} public handoff` : point.name}</strong><p>{preview ? "Exact point shown after acceptance" : `${point.area} · ${point.directions}`}</p></div><span className="map-stop-time">{time(state.request.start)}–{time(state.request.end)}<small>Handoff window</small></span></li>
      </ol>
      <p className="map-trip-note">{preview ? "Choose a delivery that fits your time and carrier." : arrived ? "The recipient checks the food and confirms what they received." : `Estimated handoff ${time(fit.arrival)} · Follow the stop details below.`}</p>
    </div>
  </section>;
}
