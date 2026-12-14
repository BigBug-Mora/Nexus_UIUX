"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { activeDelivery, currentListing, deliveryFit, handoffPoint, handoffPoints, matches, reduce, donorDeadline, time, totals, type Listing, type PointId } from "@/demo/model";
import { useDeliveryRecord } from "./use-delivery-record";
import { DeliveryList } from "./delivery-list";
import { ButtonLink, Empty, Progress, Tag } from "./ui";
import { VolunteerTrackingMap } from "./volunteer-tracking-map";
export function ActiveDeliveryCard() {
    const { state: s } = useDemo();
    const active = s.deliveries.filter(d => activeDelivery({ ...s, ...d }));
    if (!s.deliveries.length) return null;
    return <Link href="/recipient/delivery" className="active-delivery"><div><span className="eyebrow">MY DELIVERIES</span><strong>{active.length ? `${active.length} ongoing ${active.length === 1 ? "delivery" : "deliveries"}` : "View delivery history"}</strong><small>You can keep browsing and reserve more food.</small></div><ArrowRight size={22} aria-hidden="true"/></Link>;
}
export function Browse() {
    const { state: s } = useDemo();
    const [category, setCategory] = useState("All"), [dietary, setDietary] = useState("All"), [area, setArea] = useState("All"), [window, setWindow] = useState("All");
    const available = s.listings.filter(l => !l.closed && l.pickupEnd > s.now && totals(s, l.id).remaining > 0);
    const foods = available.filter(l => (category === "All" || l.category === category) && (dietary === "All" || l.dietary === dietary || (dietary === "Vegetarian" && l.dietary === "Vegan")) && (area === "All" || l.area === area) && (window === "All" || l.pickupEnd >= 1080));
    return <div className="browse-content">
    <ActiveDeliveryCard />
    <div className="browse-location"><MapPin size={20} aria-hidden="true"/><div><strong>Public handoff in Maradana</strong><small>Choose your public point and time when reserving.</small></div></div>
    <div className="filter-grid" aria-label="Filter available food">
      <label>Food category<select value={category} onChange={e => setCategory(e.target.value)}><option>All</option><option>Bakery</option><option>Produce</option><option>Prepared food</option></select></label>
      <label>Dietary preference<select value={dietary} onChange={e => setDietary(e.target.value)}><option>All</option><option>Vegan</option><option>Vegetarian</option></select></label>
      <label>Pickup area<select value={area} onChange={e => setArea(e.target.value)}><option value="All">All nearby</option><option>Pettah</option><option>Maradana</option></select></label>
      <label>Pickup window<select value={window} onChange={e => setWindow(e.target.value)}><option value="All">Any window</option><option value="later">Open until 18:00 or later</option></select></label>
    </div>
    <div className="list-heading"><h2>Available food</h2><span role="status">{foods.length} {foods.length === 1 ? "offer" : "offers"}</span></div>
    {foods.length ? <div className="food-grid">{foods.map(food => <FoodCard key={food.id} food={food} remaining={totals(s, food.id).remaining}/>)}</div> : <section className="card"><Empty title="No food matches these filters.">Try another category, pickup area or window.</Empty><button className="button secondary" onClick={() => { setCategory("All"); setDietary("All"); setArea("All"); setWindow("All"); }}>Clear filters</button></section>}
    <p className="fine-print">Preference labels come from the donor. Review ingredients and allergen details before reserving.</p>
  </div>;
}
function FoodCard({ food, remaining }: {
    food: Listing;
    remaining: number;
}) {
    return <article className="food-card">
    <div className="food-card-top"><Tag>{food.category}</Tag><span className="availability">{remaining} packs available</span></div>
    <h3><Link href={`/recipient/food?id=${encodeURIComponent(food.id)}`}>{food.name}</Link></h3>
    <p className="pack-contents">{food.contents}</p>
    <div className="food-meta"><span><MapPin size={15} aria-hidden="true"/>{food.area} · {food.donor}</span><span><Clock size={15} aria-hidden="true"/>Pickup {time(food.pickupStart)}–{time(food.pickupEnd)}</span></div>
    <p className="allergen-preview">{food.ingredients}</p>
    <div className="food-card-bottom"><span className="dietary-label">{food.dietary}</span><Link className="card-link" href={`/recipient/food?id=${encodeURIComponent(food.id)}`} aria-label={`View ${food.name}`}>View food <ArrowRight size={17} aria-hidden="true"/></Link></div>
  </article>;
}
export function FoodDetails({ listingId }: {
    listingId?: string;
}) {
    const { state: s, act } = useDemo();
    const router = useRouter();
    const food = s.listings.find(l => l.id === listingId);
    const [quantity, setQuantity] = useState(() => Math.max(1, Math.min(4, food ? totals(s, food.id).remaining : 4))), [pointId, setPointId] = useState<PointId>("library"), [end, setEnd] = useState(food && food.pickupStart >= 1100 ? 1140 : 1100), [review, setReview] = useState(false), [error, setError] = useState("");
    const [reservationKey] = useState(() => `${Date.now()}-${Math.random()}`);
    const reviewHeading = useRef<HTMLHeadingElement>(null);
    if (!food)
        return <section className="card narrow-content"><Empty title="This food listing is unavailable.">Return to Browse to choose available food.</Empty><ButtonLink href="/recipient">Browse food</ButtonLink></section>;
    const n = totals(s, food.id), fit = deliveryFit(s, food, quantity, pointId, 1070, end), point = handoffPoints.find(p => p.id === pointId)!;
    const unavailable = food.closed || food.pickupEnd <= s.now || n.remaining < 1;
    return <div className="detail-grid food-details">
    <section className="card"><Tag>{food.category}</Tag><h2>{food.name}</h2><p className="pack-contents">{food.contents}</p><p>{food.donor} · {food.area}</p>
      <dl className="detail-list"><div><dt>{food.closed ? "Closed offer" : "Available"}</dt><dd>{food.closed ? "Not accepting reservations" : n.remaining + " packs"}</dd></div><div><dt>Donor pickup window</dt><dd>{time(food.pickupStart)}–{time(food.pickupEnd)}</dd></div><div><dt>Dietary preference</dt><dd>{food.dietary} · donor provided</dd></div></dl>
      <h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p><p className="fine-print">Review the details for your household. A dietary label does not guarantee food is free of allergens.</p>
    </section>
    <section className="card reservation-panel">
      {unavailable ? <><h2>Pickup is no longer available</h2><p>This offer cannot be reserved. Choose another available listing.</p><ButtonLink href="/recipient">Browse food</ButtonLink></> : <form onSubmit={e => {
                e.preventDefault();
                if (!fit.eligible) {
                    setError(fit.reasons.join(". "));
                    return;
                }
                if (!review) {
                    setReview(true);
                    setError("");
                    requestAnimationFrame(() => reviewHeading.current?.focus());
                    return;
                }
                const action = { type: "reserve" as const, listingId: food.id, quantity, pointId, start: 1070, end, reviewed: true, reservationKey };
                const next = reduce(s, action);
                if (!next.deliveries.some(d => d.reservationKey === reservationKey)) { setError("This food can no longer be reserved. Return to Browse to review availability."); return; }
                act(action);
                router.push("/recipient/delivery?id=" + encodeURIComponent(next.deliveryId!));
            }}>
        <span className="eyebrow">{review ? "2 OF 2 · REVIEW" : "1 OF 2 · YOUR SELECTION"}</span>
        <h2 ref={reviewHeading} tabIndex={-1}>{review ? "Review your reservation" : "Choose what works for you"}</h2>
        {review ? <><dl className="detail-list"><div><dt>Food</dt><dd>{food.name}</dd></div><div><dt>Quantity</dt><dd>{quantity} packs · {food.contents}</dd></div><div><dt>Public handoff point</dt><dd>{point.name}, {point.area} · {point.directions}</dd></div><div><dt>Your availability</dt><dd>17:50–{time(end)}</dd></div></dl><p>By reserving, you accept this food and quantity based on the ingredient and packaging details shown.</p></> : <>
          <label>Packs to reserve<input type="number" min="1" max={Math.min(n.remaining, 40)} value={quantity} onChange={e => setQuantity(Number(e.target.value))} required/></label>
          <label>Public handoff point<select value={pointId} onChange={e => setPointId(e.target.value as PointId)}>{handoffPoints.map(p => <option key={p.id} value={p.id}>{p.name} · {p.area}</option>)}</select></label>
          <label>I can meet between<select value={end} onChange={e => setEnd(Number(e.target.value))}><option value={1100}>17:50–18:20</option><option value={1110}>17:50–18:30</option><option value={1140}>17:50–19:00</option><option value={1080}>17:50–18:00</option></select></label>
          <p className="fine-print">Someone you trust can help you review and reserve. Your home address is not needed.</p>
        </>}
        {!fit.eligible && <p className="alert error" role="alert">{fit.reasons.join(". ")}.</p>}
        {error && fit.eligible && <p className="alert error" role="alert">{error}</p>}
        <div className="reservation-note"><strong>Volunteer delivery is not yet confirmed.</strong><p>The donor must first confirm your packs are ready. We will then look for a volunteer. Wait for assignment and arrival updates before travelling.</p></div>
        <button className="button primary" disabled={!fit.eligible}>{review ? `Reserve ${quantity} ${quantity === 1 ? "pack" : "packs"}` : "Review reservation"}<ArrowRight size={18} aria-hidden="true"/></button>
        {review && <button className="button text" type="button" onClick={() => setReview(false)}>Edit selection</button>}
      </form>}
    </section>
  </div>;
}
export function DeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state: s, act, delivery } = useDeliveryRecord(deliveryId);
    const food = currentListing(s), fit = matches(s)[0], point = handoffPoint(s);
    const [checked, setChecked] = useState(false), [quantity, setQuantity] = useState(s.picked || s.request.quantity), [cancel, setCancel] = useState(false);
    if (!delivery || !food)
        return <section className="card narrow-content"><Empty title="Delivery unavailable">This delivery may have been cleared. Return to My deliveries to choose an existing record.</Empty><ButtonLink href="/recipient/delivery">My deliveries</ButtonLink></section>;
    const closed = ["closed", "rejected"].includes(s.status);
    const titles: Record<string, string> = { pending_donor: "Waiting for donor confirmation", reserved: "Finding a volunteer", assigned: "Your volunteer is assigned", ready: "Pickup checked", transit: "Your food is on the way", arrived: "Your volunteer has arrived", received: `${s.received} packs received`, closed: "Delivery cancelled", rejected: "Delivery could not be completed" };
    return <div className="detail-grid">
    <div className="delivery-main">
      <section className={`delivery-summary ${closed ? "delivery-closed" : ""}`} aria-live="polite"><span className="eyebrow">YOUR DELIVERY · {s.deliveryId}</span><h2>{titles[s.status]}</h2><p>{food.name} · {closed ? s.request.quantity : s.request.confirmed} packs {s.status === "received" ? "selected" : closed ? "originally selected" : "reserved"}</p>
        {s.status === "pending_donor" && <p>Your {s.request.quantity} packs are temporarily held. The donor must confirm they are packed and ready by {time(donorDeadline(s))}. No volunteer is being sent yet. Please do not travel.</p>}
        {s.status === "reserved" && <p>Your food is reserved. The donor confirmed the packs are ready. No volunteer has accepted yet; delivery is not confirmed. Please wait.</p>}
        {["assigned", "ready", "transit", "arrived"].includes(s.status) && <div className="volunteer-summary"><strong>{fit.name}</strong><span>{fit.vehicle}</span><span>Estimated arrival {time(fit.arrival)}</span></div>}
        {closed && <p>{s.issue} {s.picked ? `${s.picked} collected packs remain unconfirmed. Follow-up is unresolved.` : "No food was recorded as received."}</p>}
        {s.status === "received" && <p>Receipt confirmed. {s.picked > s.received ? `${s.picked - s.received} collected pack(s) remain unconfirmed.` : "Thank you for completing the handoff."}</p>}
        <small>Last update {s.events.at(-1)?.time}</small>
      </section>
      <VolunteerTrackingMap state={s} audience="recipient" />
      {s.status === "arrived" && <section className="card"><h2>Check your food before confirming</h2><p>Check the labels, packaging and actual quantity. Accept only food that works for you.</p>
        <label>Quantity actually received · packs<input type="number" min="1" max={s.picked} value={quantity} onChange={e => setQuantity(Number(e.target.value))}/></label>
        <label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>I received and checked this quantity; it is suitable to accept.</label>
        <button className="button primary" disabled={!checked || !Number.isInteger(quantity) || quantity < 1 || quantity > s.picked} onClick={() => act({ type: "receive", quantity })}>Confirm food received <Check size={18}/></button>
        <button className="button text danger" onClick={() => act({ type: "issue", reason: "Recipient could not accept the delivered food" })}>Food is unsuitable · stop handoff</button>
      </section>}
      {!closed && <section className="card"><h2>Delivery progress</h2><Progress state={s}/></section>}
    </div>
    <section className="card delivery-details"><h2>Handoff details</h2><dl className="detail-list"><div><dt>Your food</dt><dd>{food.name}<small>{food.contents}</small></dd></div><div><dt>Public handoff point</dt><dd>{point.name}, {point.area}<small>{point.directions}</small></dd></div><div><dt>Your availability</dt><dd>{time(s.request.start)}–{time(s.request.end)}</dd></div></dl><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p>
      {["pending_donor", "reserved", "assigned", "ready"].includes(s.status) && <><button className="button text" onClick={() => setCancel(!cancel)} aria-expanded={cancel}>Cancel reservation</button>{cancel && <div className="alert"><p>This releases the food reservation and stops this delivery.</p><button className="button secondary" onClick={() => act({ type: "decline" })}>Confirm cancellation</button><button className="button text" onClick={() => setCancel(false)}>Keep reservation</button></div>}</>}
      {s.status === "received" && <><button className="button secondary" disabled={s.feedback.includes("Recipient")} onClick={() => act({ type: "feedback", role: "Recipient" })}>{s.feedback.includes("Recipient") ? "Feedback recorded" : "Confirm handoff details were clear"}</button><ButtonLink href="/recipient/impact" secondary>View shared impact</ButtonLink></>}
      <details><summary>Need help with the handoff?</summary><p>Someone you trust can help review these details. Wait for the arrival update before travelling to your agreed public point.</p></details>
    </section>
  </div>;
}

export function Delivery() { return <DeliveryList role="recipient" />; }
