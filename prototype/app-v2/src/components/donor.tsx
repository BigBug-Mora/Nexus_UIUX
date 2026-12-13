"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import { DeliveryList } from "./delivery-list";
import { VolunteerTrackingMap } from "./volunteer-tracking-map";
import { useDemo } from "@/demo/provider";
import { activeDelivery, currentListing, matches, seed, time, totals, validListing, type Listing } from "@/demo/model";
import { ButtonLink, Empty, Progress, Status, Tag } from "./ui";
const minutes = (value: string) => { const [h, m] = value.split(":").map(Number); return h * 60 + m; };
export function NewOffer() {
    const { state: s, account, act } = useDemo();
    const router = useRouter();
    const [draft, setDraft] = useState<Omit<Listing, "id">>(() => { const { id: _id, ...food } = seed().listings[0]; void _id; return { ...food, name: "", donor: account?.name || "Neighbourhood kitchen" }; });
    const [sealed, setSealed] = useState(false), [review, setReview] = useState(false), [error, setError] = useState("");
    const update = <K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) => setDraft(d => ({ ...d, [key]: value }));
    if (s.listings.length >= 12)
        return <section className="card narrow-content"><h2>Your offer list is full</h2><p>You can share up to 12 offers in this session.</p><ButtonLink href="/donor">View offers</ButtonLink></section>;
    return <form className="card form-card" onSubmit={e => { e.preventDefault(); if (!validListing({ ...draft, id: "new", sealed }) || draft.pickupEnd <= s.now) {
        setError("Complete the food details, choose 1–40 packs and a valid future pickup window, then confirm packaging.");
        return;
    } if (!review) {
        setReview(true);
        setError("");
        return;
    } act({ type: "offer", listing: { ...draft, sealed } }); router.push("/donor"); }}>
    <span className="eyebrow">{review ? "2 OF 2 · REVIEW" : "1 OF 2 · FOOD DETAILS"}</span><h2>{review ? "Review your offer" : "What are you sharing?"}</h2>
    {review ? <><dl className="detail-list"><div><dt>Food</dt><dd>{draft.name} · {draft.category}</dd></div><div><dt>Contents</dt><dd>{draft.contents}</dd></div><div><dt>Quantity</dt><dd>{draft.quantity} packs</dd></div><div><dt>Pickup</dt><dd>{draft.donor}, {draft.area} · {draft.pickupPoint}<small>{time(draft.pickupStart)}–{time(draft.pickupEnd)}</small></dd></div></dl><h3>Ingredients & allergens</h3><p>{draft.ingredients}</p><h3>Packaging & storage</h3><p>{draft.storage}</p><p>Dietary preference: {draft.dietary}</p></> : <>
      <label>Food name<input value={draft.name} maxLength={80} placeholder="e.g. Evening bread packs" onChange={e => update("name", e.target.value)} required/></label>
      <div className="field-pair"><label>Food category<select value={draft.category} onChange={e => update("category", e.target.value as Listing["category"])}><option>Bakery</option><option>Produce</option><option>Prepared food</option></select></label><label>Dietary preference<select value={draft.dietary} onChange={e => update("dietary", e.target.value as Listing["dietary"])}><option>Vegan</option><option>Vegetarian</option></select></label></div>
      <label>Contents of one pack<input value={draft.contents} maxLength={200} onChange={e => update("contents", e.target.value)} required/></label>
      <label>Quantity offered · packs<input type="number" min="1" max="40" value={draft.quantity} onChange={e => update("quantity", Number(e.target.value))} required/></label>
      <label>Ingredients & allergens<textarea rows={3} maxLength={1000} value={draft.ingredients} onChange={e => update("ingredients", e.target.value)} required/></label>
      <label>Packaging & storage<textarea rows={3} maxLength={1000} value={draft.storage} onChange={e => update("storage", e.target.value)} required/></label>
      <label>Donor or collection name<input value={draft.donor} maxLength={100} onChange={e => update("donor", e.target.value)} required/></label>
      <label>Pickup area<select value={draft.area} onChange={e => update("area", e.target.value as Listing["area"])}><option>Pettah</option><option>Maradana</option></select></label>
      <label>Pickup directions<input value={draft.pickupPoint} maxLength={200} onChange={e => update("pickupPoint", e.target.value)} required/></label>
      <div className="field-pair"><label>Pickup from<input type="time" min="17:30" max="19:00" value={time(draft.pickupStart)} onChange={e => update("pickupStart", minutes(e.target.value))} required/></label><label>Pickup until<input type="time" min="17:35" max="19:30" value={time(draft.pickupEnd)} onChange={e => update("pickupEnd", minutes(e.target.value))} required/></label></div>
      <label className="checkbox-label"><input type="checkbox" checked={sealed} onChange={e => setSealed(e.target.checked)}/>The packs are sealed and labelled, and the contents, allergens and storage details match the food.</label>
    </>}
    {error && <p className="alert error" role="alert">{error}</p>}
    <button className="button primary">{review ? "Publish offer" : "Review offer"}<ArrowRight size={18}/></button>
    {review && <button type="button" className="button text" onClick={() => setReview(false)}>Edit offer</button>}
  </form>;
}
function DeliveryNotes() {
    const { state: s, act } = useDemo();
    const [checked, setChecked] = useState(false);
    const selected = currentListing(s), fit = matches(s)[0];
    return <div className="browse-content">
    <VolunteerTrackingMap state={s} audience="donor" />
    {selected && <section className="card pickup-panel"><div className="card-heading"><h2>{s.status === "assigned" ? "Pickup needs your check" : "Current handoff"}</h2><Status state={s}/></div><h3>{selected.name} · {s.request.quantity} packs</h3>
      {s.status === "reserved" && <p>Food reserved. Finding a volunteer; delivery is not confirmed yet.</p>}
      {s.status === "assigned" && <><p>Nimali · {fit.vehicle}. Estimated pickup {time(fit.pickup)} at {selected.pickupPoint}.</p><label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>I checked the packaging, labels and agreed {s.request.confirmed}-pack quantity with the volunteer.</label><button className="button primary" disabled={!checked} onClick={() => act({ type: "handover" })}>Confirm pickup handover <Check size={18}/></button></>}
      {s.status === "ready" && <p>Your pickup check is recorded. The volunteer must separately confirm collection.</p>}
      {["transit", "arrived"].includes(s.status) && <p>{s.picked} packs collected. Recipient receipt remains unconfirmed.</p>}
      {s.status === "received" && <><p>{s.received} packs confirmed received. {(s.picked - s.received) > 0 && `${(s.picked - s.received)} collected pack(s) remain unconfirmed.`}</p><button className="button secondary" disabled={s.feedback.includes("Donor")} onClick={() => act({ type: "feedback", role: "Donor" })}>{s.feedback.includes("Donor") ? "Feedback recorded" : "Confirm handoff details were clear"}</button></>}
      {["closed", "rejected"].includes(s.status) && <p className="alert error" role="status">{s.issue} {s.picked > 0 && "Collected food remains unconfirmed; follow-up is unresolved."}</p>}
      {activeDelivery(s) && <details><summary>Delivery progress</summary><Progress state={s}/></details>}
    </section>}
  </div>;
}

function PublishedOffers() {
    const { state: s } = useDemo();
    return <div className="food-grid">{s.listings.map(food => { const n = totals(s, food.id); return <article className="food-card" key={food.id}><div className="food-card-top"><Tag>{food.category}</Tag><span>{food.pickupEnd <= s.now ? "Pickup closed" : "Published"}</span></div><h2>{food.name}</h2><p>{food.contents}</p><div className="stock-grid"><div><strong>{n.remaining}</strong><small>Available{food.pickupEnd <= s.now ? " · expired" : ""}</small></div><div><strong>{n.reserved}</strong><small>Reserved</small></div><div><strong>{n.picked}</strong><small>Collected</small></div><div><strong>{n.delivered}</strong><small>Received</small></div></div><p>{food.donor} · {food.area}<br />Pickup {time(food.pickupStart)}–{time(food.pickupEnd)}</p><details><summary>Food details</summary><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p></details></article>; })}</div>;
}

export function Offers() {
    const { state: s } = useDemo();
    const [view, setView] = useState<"published" | "deliveries">("published");
    return <div className="browse-content">
      <div className="section-toolbar"><p>Keep your food listings and delivery handoffs organised.</p><ButtonLink href="/donor/new">Share food <Plus size={17}/></ButtonLink></div>
      <div className="offer-views" role="group" aria-label="Offers view">
        <button type="button" aria-pressed={view === "published"} aria-controls="offer-view" onClick={() => setView("published")}>Published offers <span>{s.listings.length}</span></button>
        <button type="button" aria-pressed={view === "deliveries"} aria-controls="offer-view" onClick={() => setView("deliveries")}>Delivery notes <span>{s.deliveries.length}</span></button>
      </div>
      <section id="offer-view" className="browse-content" aria-labelledby="offer-view-heading">
        <div className="offer-view-intro"><h2 id="offer-view-heading">{view === "published" ? "Published offers" : "Delivery notes"}</h2><p>{view === "published" ? "Food you’ve shared, with available, reserved, collected and received quantities. Open Delivery notes for pickup checks and handoff updates." : "Follow each reservation from pickup to receipt. Select a delivery to check the handover, track progress and review the outcome. A reservation is still waiting for delivery until a volunteer accepts."}</p></div>
        {view === "published" ? <PublishedOffers /> : s.deliveries.length ? <><DeliveryList recipient={false}/><DeliveryNotes key={s.deliveryId}/></> : <Empty title="No delivery notes yet">When a recipient reserves your food, the delivery record and pickup updates will appear here. Your published food stays in Published offers.</Empty>}
      </section>
    </div>;
}
