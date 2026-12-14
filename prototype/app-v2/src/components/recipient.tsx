"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { activeDelivery, currentListing, deliveryFit, plannedHandoff, handoffPoint, matches, reduce, donorDeadline, time, totals, type Listing } from "@/demo/model";
import { SavedPlacePicker } from "./saved-place-picker";
import { useDeliveryRecord } from "./use-delivery-record";
import { DeliveryList } from "./delivery-list";
import { packCount, ButtonLink, Empty, Progress, Tag } from "./ui";
import { ConfirmAction, HandoffFeedback } from "./task-controls";
import { VolunteerTrackingMap } from "./volunteer-tracking-map";
export function ActiveDeliveryCard() {
    const { state: s } = useDemo();
    const active = s.deliveries.filter(d => activeDelivery({ ...s, ...d }));
    if (!s.deliveries.length) return null;
    return <Link href="/recipient/delivery" className="active-delivery compact-delivery"><div><span className="eyebrow">MY DELIVERIES</span><strong>{active.length ? `${active.length} ongoing ${active.length === 1 ? "delivery" : "deliveries"}` : "View delivery history"}</strong></div><ArrowRight size={22} aria-hidden="true"/></Link>;
}
export function Browse() {
    const { state: s } = useDemo();
    const [filters, setFilters] = useState({ category: "All", dietary: "All", area: "All", window: "All" });
    const [filtersOpen, setFiltersOpen] = useState(false), [restored, setRestored] = useState(false);
    const { category, dietary, area, window: pickupWindow } = filters;
    const updateFilter = (key: keyof typeof filters, value: string) => setFilters(f => ({ ...f, [key]: value }));
    const clearFilters = () => setFilters({ category: "All", dietary: "All", area: "All", window: "All" });
    useEffect(() => {
      let frame = 0;
      queueMicrotask(() => {
        try {
          const saved = JSON.parse(sessionStorage.getItem("food-relay-browse") || "null");
          if (saved && typeof saved === "object") setFilters({
            category: ["All", "Bakery", "Produce", "Prepared food"].includes(saved.category) ? saved.category : "All",
            dietary: ["All", "Vegan", "Vegetarian"].includes(saved.dietary) ? saved.dietary : "All",
            area: ["All", "Pettah", "Maradana"].includes(saved.area) ? saved.area : "All",
            window: ["All", "later"].includes(saved.window) ? saved.window : "All",
          });
          const y = Number(sessionStorage.getItem("food-relay-browse-scroll"));
          if (Number.isFinite(y) && y > 0) frame = requestAnimationFrame(() => window.scrollTo(0, y));
        } catch { /* Browsing works without storage. */ }
        setRestored(true);
      });
      return () => cancelAnimationFrame(frame);
    }, []);
    useEffect(() => { if (restored) { try { sessionStorage.setItem("food-relay-browse", JSON.stringify(filters)); } catch {} } }, [filters, restored]);
    const selectedFilters = Object.entries(filters).filter(([, value]) => value !== "All");
    const available = s.listings.filter(l => !l.closed && l.pickupEnd > s.now && totals(s, l.id).remaining > 0);
    const foods = available.filter(l => (category === "All" || l.category === category) && (dietary === "All" || l.dietary === dietary || (dietary === "Vegetarian" && l.dietary === "Vegan")) && (area === "All" || l.area === area) && (pickupWindow === "All" || l.pickupEnd >= 1080));
    return <div className="browse-content" onClickCapture={e => { if ((e.target as HTMLElement).closest("a")) { try { sessionStorage.setItem("food-relay-browse-scroll", String(window.scrollY)); } catch {} } }}>
    <ActiveDeliveryCard />
    <Link href="/recipient/chat" className="recipient-chat-entry"><span className="chat-entry-icon"><MessageCircle size={25} aria-hidden="true"/></span><span><strong>Tell us what you’re looking for</strong><small>Find food that fits, with a little help.</small></span><ArrowRight size={22} aria-hidden="true"/></Link>
    <div className="browse-toolbar"><span><MapPin size={18} aria-hidden="true"/>Choose your delivery location when reserving</span><button className="button secondary" aria-expanded={filtersOpen} aria-controls="food-filters" onClick={() => setFiltersOpen(!filtersOpen)}>Filters{selectedFilters.length > 0 ? " (" + selectedFilters.length + ")" : ""}</button></div>
    {selectedFilters.length > 0 && <div className="filter-chips" aria-label="Selected filters">{selectedFilters.map(([key, value]) => <button key={key} onClick={() => updateFilter(key as keyof typeof filters, "All")} aria-label={"Remove filter: " + value}>{value === "later" ? "Until 18:00 or later" : value} ×</button>)}<button onClick={clearFilters}>Clear all</button></div>}
    <div id="food-filters" hidden={!filtersOpen}>
    <div className="filter-grid" aria-label="Filter available food">
      <label>Food category<select value={category} onChange={e => updateFilter("category", e.target.value)}><option>All</option><option>Bakery</option><option>Produce</option><option>Prepared food</option></select></label>
      <label>Dietary preference<select value={dietary} onChange={e => updateFilter("dietary", e.target.value)}><option>All</option><option>Vegan</option><option>Vegetarian</option></select></label>
      <label>Donor area<select value={area} onChange={e => updateFilter("area", e.target.value)}><option value="All">All nearby</option><option>Pettah</option><option>Maradana</option></select></label>
      <label>Collection window<select value={pickupWindow} onChange={e => updateFilter("window", e.target.value)}><option value="All">Any window</option><option value="later">Until 18:00 or later</option></select></label>
    </div>
    </div>
    <div className="list-heading"><h2>Available food</h2><span role="status">{foods.length} {foods.length === 1 ? "offer" : "offers"}</span></div>
    {foods.length ? <div className="food-grid">{foods.map(food => <FoodCard key={food.id} food={food} remaining={totals(s, food.id).remaining}/>)}</div> : <section className="card"><Empty title="No food matches these filters.">Try another category, pickup area or window.</Empty><button className="button secondary" onClick={clearFilters}>Clear filters</button></section>}
    <p className="fine-print">Preference labels come from the donor. Review ingredients and allergen details before reserving.</p>
  </div>;
}
function FoodCard({ food, remaining }: {
    food: Listing;
    remaining: number;
}) {
    return <article className="food-card">
    <div className="food-card-top"><Tag>{food.category}</Tag><span className="availability">{remaining} {remaining === 1 ? "pack" : "packs"} available</span></div>
    <h3><Link href={`/recipient/food?id=${encodeURIComponent(food.id)}`}>{food.name}</Link></h3>
    <p className="pack-contents">{food.contents}</p>
    <div className="food-meta"><span><MapPin size={15} aria-hidden="true"/>{food.area} · {food.donor}</span><span><Clock size={15} aria-hidden="true"/>Donor collection {time(food.pickupStart)}–{time(food.pickupEnd)}</span></div>
    <p className="allergen-preview">{food.ingredients}</p>
    <div className="food-card-bottom"><span className="dietary-label">{food.dietary}</span><Link className="card-link" href={`/recipient/food?id=${encodeURIComponent(food.id)}`} aria-label={`View ${food.name}`}>View food <ArrowRight size={17} aria-hidden="true"/></Link></div>
  </article>;
}
export function FoodDetails({ listingId }: {
    listingId?: string;
}) {
    const { state: s, act, account } = useDemo();
    const router = useRouter();
    const food = s.listings.find(l => l.id === listingId);
    const [quantity, setQuantity] = useState(() => Math.max(1, Math.min(4, food ? totals(s, food.id).remaining : 4))), [location, setLocation] = useState(() => account?.savedPlaces?.find(p => p.isDefault)?.address || ""), [directions, setDirections] = useState(() => account?.savedPlaces?.find(p => p.isDefault)?.directions || ""), [review, setReview] = useState(false), [error, setError] = useState("");
    const [reservationKey] = useState(() => `${Date.now()}-${Math.random()}`);
    const reviewHeading = useRef<HTMLHeadingElement>(null);
    if (!food)
        return <section className="card narrow-content"><Empty title="This food listing is unavailable.">Return to Browse to choose available food.</Empty><ButtonLink href="/recipient">Browse food</ButtonLink></section>;
    const planning = plannedHandoff(s, food, "library");
    const n = totals(s, food.id), fit = deliveryFit(s, food, quantity, "library", planning.start, planning.end);
    const unavailable = food.closed || food.pickupEnd <= s.now || n.remaining < 1;
    return <div className="detail-grid food-details">
    <section className="card"><Tag>{food.category}</Tag><h2>{food.name}</h2><p className="pack-contents">{food.contents}</p><p>{food.donor} · {food.area}</p>
      <dl className="detail-list"><div><dt>{food.closed ? "Closed offer" : "Available"}</dt><dd>{food.closed ? "Not accepting reservations" : n.remaining + " packs"}</dd></div><div><dt>Donor collection window</dt><dd>{time(food.pickupStart)}–{time(food.pickupEnd)}</dd></div><div><dt>Dietary preference</dt><dd>{food.dietary} · donor provided</dd></div></dl>
      <h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p><p className="fine-print">Dietary labels do not guarantee allergy safety.</p>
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
                const action = { type: "reserve" as const, listingId: food.id, quantity, pointId: "library" as const, location: { name: location, directions }, reviewed: true, reservationKey };
                const next = reduce(s, action);
                if (!next.deliveries.some(d => d.reservationKey === reservationKey)) { setError("This food can no longer be reserved. Return to Browse to review availability."); return; }
                act(action);
                router.push("/recipient/delivery?id=" + encodeURIComponent(next.deliveryId!));
            }}>
        <span className="eyebrow">{review ? "2 OF 2 · REVIEW" : "1 OF 2 · YOUR SELECTION"}</span>
        <h2 ref={reviewHeading} tabIndex={-1}>{review ? "Review your reservation" : "Choose what works for you"}</h2>
        {review ? <><dl className="detail-list"><div><dt>Food</dt><dd>{food.name}</dd></div><div><dt>Quantity</dt><dd>{quantity} packs · {food.contents}</dd></div><div><dt>Delivery location</dt><dd>{location}<small>{directions}</small></dd></div><div><dt>Arrival time</dt><dd>Shown after a volunteer accepts</dd></div></dl><p>Check the food, quantity and location before reserving.</p></> : <>
          <label>Packs to reserve<input type="number" min="1" max={Math.min(n.remaining, 40)} value={quantity} onChange={e => setQuantity(Number(e.target.value))} required/></label>
          <SavedPlacePicker address={location} directions={directions} onSelect={place => { setLocation(place?.address || ""); setDirections(place?.directions || ""); }}/>
          <label>Where should we deliver?<input autoComplete="street-address" value={location} onChange={e => setLocation(e.target.value)} maxLength={200} placeholder="Address or meeting place" required pattern=".*\S.*" /></label>
          <p className="field-hint">Home, work or a place you choose.</p>
          <label>Delivery instructions <span className="optional">Optional</span><textarea rows={2} value={directions} onChange={e => setDirections(e.target.value)} maxLength={300} placeholder="Entrance, floor or nearby landmark" /></label>
        </>}
        {!fit.eligible && <p className="alert error" role="alert">{fit.reasons.join(". ")}.</p>}
        {error && fit.eligible && <p className="alert error" role="alert">{error}</p>}
        <div className="reservation-note"><strong>Delivery is not confirmed yet.</strong><p>First the donor confirms, then a volunteer accepts. Your arrival estimate follows.</p></div>
        <button className="button primary" disabled={!fit.eligible}>{review ? `Reserve ${quantity} ${quantity === 1 ? "pack" : "packs"}` : "Review reservation"}<ArrowRight size={18} aria-hidden="true"/></button>
        {review && <button className="button text" type="button" onClick={() => { setReview(false); requestAnimationFrame(() => reviewHeading.current?.focus()); }}>Edit selection</button>}
      </form>}
    </section>
  </div>;
}
export function DeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state: s, act, delivery } = useDeliveryRecord(deliveryId);
    const food = currentListing(s), fit = matches(s)[0], point = handoffPoint(s);
    const [checked, setChecked] = useState(false), [quantity, setQuantity] = useState(s.picked || s.request.quantity);
    if (!delivery || !food)
        return <section className="card narrow-content"><Empty title="Delivery unavailable">This delivery may have been cleared. Return to My deliveries to choose an existing record.</Empty><ButtonLink href="/recipient/delivery">My deliveries</ButtonLink></section>;
    const closed = ["closed", "rejected"].includes(s.status);
    const titles: Record<string, string> = { pending_donor: "Waiting for donor confirmation", reserved: "Finding a volunteer", assigned: "Your volunteer is assigned", ready: "Pickup checked", transit: "Your food is on the way", arrived: "Your volunteer has arrived", received: `${packCount(s.received)} received`, closed: "Delivery cancelled", rejected: "Delivery could not be completed" };
    return <div className="detail-grid">
    <div className="delivery-main">
      <section className={`delivery-summary ${closed ? "delivery-closed" : ""}`} aria-live="polite"><span className="eyebrow">YOUR DELIVERY · {s.deliveryId}</span><h2>{titles[s.status]}</h2><p>{food.name} · {closed ? s.request.quantity : s.request.confirmed} packs {s.status === "received" ? "selected" : closed ? "originally selected" : "reserved"}</p>
        {s.status === "pending_donor" && <p>{packCount(s.request.quantity)} held. Donor confirmation due by {time(donorDeadline(s))}. Please wait.</p>}
        {s.status === "reserved" && <p>Your food is ready. Waiting for a volunteer to accept.</p>}
        {["assigned", "ready", "transit", "arrived"].includes(s.status) && <div className="volunteer-summary"><strong>{fit.name}</strong><span>{fit.vehicle}</span><span>Estimated arrival {time(fit.arrival)}</span></div>}
        {closed && <p>{s.issue} {s.picked ? `${s.picked} collected packs remain unconfirmed. Follow-up is unresolved.` : "No food was recorded as received."}</p>}
        {s.status === "received" && <p>Receipt confirmed. {s.picked > s.received ? `${packCount(s.picked - s.received)} collected but unconfirmed.` : "Thank you for completing the handoff."}</p>}
        <small>Last update {s.events.at(-1)?.time}</small>
      </section>
      {s.status === "arrived" && <section className="card"><h2>Check your food before confirming</h2><p>Check the labels, packaging and actual quantity. Accept only food that works for you.</p>
        <label>Quantity actually received · packs<input type="number" min="1" max={s.picked} value={quantity} onChange={e => setQuantity(Number(e.target.value))}/></label>
        <label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>I received and checked this quantity; it is suitable to accept.</label>
        <button className="button primary" disabled={!checked || !Number.isInteger(quantity) || quantity < 1 || quantity > s.picked} onClick={() => act({ type: "receive", quantity })}>Confirm food received <Check size={18}/></button>
        <ConfirmAction label="Food is unsuitable" title="Stop this delivery?" confirmLabel="Stop delivery" onConfirm={() => act({ type: "issue", reason: "Recipient could not accept the delivered food" })}><p>{food.name} will be marked incomplete. No receipt or points will be recorded.</p></ConfirmAction>
      </section>}
      {["pending_donor", "reserved", "assigned", "ready"].includes(s.status) && <ConfirmAction label="Cancel reservation" title="Cancel this reservation?" confirmLabel="Cancel reservation" onConfirm={() => act({ type: "decline" })}><p>This stops delivery of {food.name} and releases your {s.request.quantity} packs.</p></ConfirmAction>}
      <VolunteerTrackingMap state={s} audience="recipient" />
      {!closed && <section className="card"><h2>Delivery progress</h2><Progress state={s}/></section>}
    </div>
    <section className="card delivery-details"><h2>Delivery details</h2><dl className="detail-list"><div><dt>Your food</dt><dd>{food.name}<small>{food.contents}</small></dd></div><div><dt>Delivery location</dt><dd>{point.name}{point.area ? ", " + point.area : ""}<small>{point.directions}</small></dd></div><div><dt>Arrival</dt><dd>{["assigned", "ready", "transit"].includes(s.status) ? "Estimated " + time(fit.arrival) : s.status === "arrived" ? "Volunteer has arrived" : s.status === "received" ? "Food received" : closed ? "Delivery closed" : "Waiting for a volunteer to accept"}</dd></div></dl><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p>

      {s.status === "received" && <><HandoffFeedback state={s} role="Recipient" act={act} /><ButtonLink href="/recipient/impact" secondary>View shared impact</ButtonLink></>}
      <details><summary>Need help with the handoff?</summary><p>Someone you trust can help review these details. Use the estimated arrival to plan your trip. Meet the volunteer at your chosen delivery location.</p></details>
    </section>
  </div>;
}

export function Delivery() { return <DeliveryList role="recipient" />; }
