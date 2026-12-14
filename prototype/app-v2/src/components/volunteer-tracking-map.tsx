import { Bike, Clock3, MapPin } from "lucide-react";
import { currentListing, handoffPoint, matches, time, type State } from "@/demo/model";

export function VolunteerTrackingMap({ state, audience }: { state: State; audience: "donor" | "recipient" }) {
  const food = currentListing(state), point = handoffPoint(state), fit = matches(state)[0];
  const donor = audience === "donor";
  const collecting = ["assigned", "ready"].includes(state.status);
  if (!food || !fit || (donor ? !collecting : !["assigned", "ready", "transit", "arrived"].includes(state.status))) return null;
  const arrived = state.status === "arrived";
  const checked = state.status === "ready";
  const title = checked ? "Pickup check recorded" : collecting ? donor ? "Volunteer coming to pickup" : "Volunteer heading to pickup" : arrived ? "Volunteer at your delivery location" : "Volunteer bringing your food";
  const position = checked ? [161, 203] : collecting ? [307, 189] : arrived ? [542, 162] : [473, 284];
  const route = donor ? "M323 300L307 189L161 203" : "M307 189L161 203L307 189L323 300L473 284L456 171L542 162";
  const destination = donor ? food.donor : point.name;
  return <section className="volunteer-map tracking-map" aria-label={`${audience === "donor" ? "Pickup" : "Delivery"} volunteer map`}>
    <div className="volunteer-map-canvas">
      <div className="map-heading"><span className="map-kicker">{donor ? "VOLUNTEER → PICKUP" : "YOUR VOLUNTEER"}</span><span className="map-estimate"><Clock3 size={14} aria-hidden="true" />{arrived ? "Arrival recorded" : checked ? "Awaiting collection" : `${donor ? "Pickup" : "Delivery"} ${time(donor ? fit.pickup : fit.arrival)} · est.`}</span></div>
      <svg className="volunteer-map-drawing" viewBox="0 0 640 350" role="img" aria-label={`${title}. Illustrative volunteer position, not live GPS. ${donor ? `Destination: ${food.donor}, ${food.area}.` : `Pickup area: ${food.area}. Delivery: ${point.name}, ${point.area}.`}`}>
        <rect width="640" height="350" fill="#e9ebe5" />
        <path d="M0 0H85C140 65 40 130 86 210S170 290 135 350H0Z" fill="#bfd7d2" />
        <path d="M447 0H552V83H447ZM190 258H275V350H190ZM466 206H575V302H466Z" fill="#d3dfc6" />
        <g fill="none" stroke="#d6d9d1" strokeWidth="30"><path d="M127 -20L181 370M279 -20L333 370M430 -20L484 370M579 -20L633 370M70 95L660 34M48 207L660 146M100 323L660 263" /></g>
        <g fill="none" stroke="#fffdf7" strokeWidth="23"><path d="M127 -20L181 370M279 -20L333 370M430 -20L484 370M579 -20L633 370M70 95L660 34M48 207L660 146M100 323L660 263" /></g>
        <path d={route} fill="none" stroke="#fffdf7" strokeWidth="14" strokeLinejoin="round" />
        <path d={route} fill="none" stroke="#174d45" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
        <g fontFamily="Arial, sans-serif" fontWeight="700" fontSize="12" textAnchor="middle">
          <rect x="112" y="152" width="98" height="29" rx="14" fill="#282f24" /><text x="161" y="171" fill="#fffdf7">Pickup</text>
          <circle cx="161" cy="203" r="13" fill="#282f24" stroke="#fffdf7" strokeWidth="5" />
          {!donor && <><rect x="493" y="110" width="98" height="29" rx="14" fill="#174d45" /><text x="542" y="129" fill="#fffdf7">Delivery</text><rect x="530" y="150" width="24" height="24" rx="6" fill="#dce992" stroke="#174d45" strokeWidth="4" /></>}
        </g>
        <g transform={`translate(${position[0]} ${position[1]})`}>
          <circle r="30" fill="#174d45" opacity=".12" />
          <circle r="21" fill="#174d45" stroke="#fffdf7" strokeWidth="4" />
          <Bike x="-12" y="-12" width="24" height="24" color="#fffdf7" strokeWidth="2" />
          <rect x="-39" y="34" width="78" height="25" rx="12" fill="#fffdf7" /><text x="0" y="51" fill="#174d45" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700" textAnchor="middle">{fit.name}</text>
        </g>
      </svg>
      <span className="map-illustration-label">Illustrative position · not live GPS</span>
    </div>
    <div className="map-trip-sheet">
      <div className="map-sheet-handle" aria-hidden="true" />
      <div className="map-trip-heading"><div><span className="eyebrow">{fit.name} · VOLUNTEER</span><h2>{title}</h2></div><span className="map-load"><Bike size={18} aria-hidden="true" /></span></div>
      <p className="tracking-vehicle">{fit.vehicle}</p>
      <div className="tracking-destination"><MapPin size={20} aria-hidden="true" /><div><strong>{destination}</strong><p>{donor ? `${food.area} · ${food.pickupPoint}` : `${point.area ? point.area + " · " : ""}${point.directions}`}</p></div></div>
      <p className="map-trip-note">{donor ? checked ? "Your handover check is recorded. Wait for the volunteer to confirm collection." : `Pickup window ${time(food.pickupStart)}–${time(food.pickupEnd)}. Check the food and agreed quantity with the volunteer before confirming handover.` : collecting ? "Your volunteer is collecting the food first. Use the estimated arrival to plan your trip and meet the volunteer at the delivery location." : arrived ? "Arrival is recorded. Check the food and actual quantity before confirming receipt." : `Estimated arrival ${time(fit.arrival)}. Follow delivery updates and meet your volunteer at the delivery location.`}</p>
    </div>
  </section>;
}
