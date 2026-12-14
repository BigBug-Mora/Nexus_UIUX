"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { VolunteerTrackingMap } from "./volunteer-tracking-map";
import { deliveryExample, deliveryExamples } from "@/demo/delivery-examples";
import { useDemo } from "@/demo/provider";
import { activeDelivery, currentListing, donorDeadline, matches, reduce, seed, time, totals, validListing, type Action, type Listing } from "@/demo/model";
import { ButtonLink, Empty, Progress, Status, Tag, statusNames } from "./ui";
const minutes = (value: string) => { const [h, m] = value.split(":").map(Number); return h * 60 + m; };
export function NewOffer({ listingId }: { listingId?: string }) {
    const { state: s, account, act } = useDemo();
    const router = useRouter();
    const existing = s.listings.find(l => l.id === listingId);
    const editing = listingId !== undefined;
    const [draft, setDraft] = useState<Omit<Listing, "id">>(() => { const { id: _id, ...food } = existing || seed().listings[0]; void _id; return existing ? { ...food } : { ...food, name: "", donor: account?.name || "Neighbourhood kitchen" }; });
    const [sealed, setSealed] = useState(existing?.sealed ?? false), [review, setReview] = useState(false), [error, setError] = useState("");
    const update = <K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) => setDraft(d => ({ ...d, [key]: value }));
    if (editing && (!existing || existing.closed || existing.pickupEnd <= s.now || s.deliveries.some(d => d.selectedId === listingId)))
        return <section className="card narrow-content"><h2>This offer cannot be edited</h2><p>Only open offers with no reservation history can be edited. Food and pickup details stay fixed once reserved. You can close an offer to stop new reservations.</p><ButtonLink href="/donor">Back to offers</ButtonLink></section>;
    if (!editing && s.listings.length >= 12)
        return <section className="card narrow-content"><h2>Your offer list is full</h2><p>You can share up to 12 offers in this session.</p><ButtonLink href="/donor">View offers</ButtonLink></section>;
    return <form className="card form-card" onSubmit={e => { e.preventDefault(); if (!validListing({ ...draft, id: "new", sealed }) || draft.pickupEnd <= s.now) {
        setError("Complete the food details, choose 1–40 packs and a valid future pickup window, then confirm packaging.");
        return;
    } if (!review) {
        setReview(true);
        setError("");
        return;
    } if (editing && existing) act({ type: "edit-offer", listing: { ...draft, sealed, id: existing.id } });
    else act({ type: "offer", listing: { ...draft, sealed } });
    router.push("/donor"); }}>
    <span className="eyebrow">{review ? "2 OF 2 · REVIEW" : "1 OF 2 · FOOD DETAILS"}</span><h2>{review ? "Review your offer" : editing ? "Edit your offer" : "What are you sharing?"}</h2>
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
    <button className="button primary">{review ? editing ? "Save changes" : "Publish offer" : "Review offer"}<ArrowRight size={18}/></button>
    {review && <button type="button" className="button text" onClick={() => setReview(false)}>Edit offer</button>}
    {editing && <Link className="button text" href="/donor">Cancel changes</Link>}
  </form>;
}
export function DonorDeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state, act: dispatch } = useDemo();
    const example = deliveryExample(deliveryId);
    const delivery = example?.deliveries[0] || state.deliveries.find(d => d.id === deliveryId);
    const s = example || (delivery ? reduce(state, { type: "select-delivery", id: delivery.id }) : state);
    const act = (action: Action) => {
        if (!delivery || example) return;
        dispatch({ type: "select-delivery", id: delivery.id });
        dispatch(action);
    };
    const [checked, setChecked] = useState(false);
    const [prepared, setPrepared] = useState(false);
    if (!delivery) return <Empty title="Delivery unavailable">This delivery may have been cleared. Return to Deliveries to choose an existing record.</Empty>;
    const selected = currentListing(s), fit = matches(s)[0];
    return <div className="browse-content">
    {example && <p className="alert" role="status">Example delivery · read-only snapshot. This does not change your stock, deliveries or impact.</p>}
    {selected && <section className="card pickup-panel"><div className="card-heading"><h2>{s.status === "pending_donor" ? "Confirm food is ready" : s.status === "assigned" ? "Pickup needs your check" : s.status === "received" ? "Receipt outcome" : ["closed", "rejected"].includes(s.status) ? "Delivery outcome" : "Current handoff"}</h2><Status state={s}/></div><h3>{selected.name} · {s.request.quantity} packs</h3><p>{delivery.id} · {selected.donor}<br />Pickup {time(selected.pickupStart)}–{time(selected.pickupEnd)} · {selected.pickupPoint}</p>
      {s.status === "pending_donor" && <>
        <p>Confirm by {time(donorDeadline(s))}. Check the requested food, quantity, packaging and pickup window before inviting a volunteer.</p>
        <label className="checkbox-label"><input type="checkbox" checked={prepared} disabled={!!example} onChange={e => setPrepared(e.target.checked)}/>All {s.request.quantity} packs are packed, labelled and ready for pickup at {selected.pickupPoint}, {time(selected.pickupStart)}–{time(selected.pickupEnd)}.</label>
        <button className="button primary" disabled={!!example || !prepared || s.now >= donorDeadline(s) || !fit.eligible} onClick={() => act({ type: "confirm-ready", ready: prepared })}>Confirm ready for pickup <Check size={18}/></button>
        {s.now >= donorDeadline(s) && <div className="alert error"><p>The response deadline has passed. This request cannot be confirmed.</p><button className="button secondary" disabled={!!example} onClick={() => act({ type: "expire-donor" })}>Close expired request</button></div>}
        <button className="button secondary" disabled={!!example} onClick={() => act({ type: "donor-unavailable" })}>Cannot prepare this food</button><p className="fine-print">Declining releases this hold and closes the offer to new requests. Other existing requests still need your response.</p>
      </>}
      {s.status === "reserved" && <p>Next step: wait for a volunteer to accept. The food is reserved; delivery is not confirmed yet.</p>}
      {s.status === "assigned" && <><p>{fit.name} · {fit.vehicle}. Estimated pickup {time(fit.pickup)} at {selected.pickupPoint}.</p><label className="checkbox-label"><input type="checkbox" checked={checked} disabled={!!example} onChange={e => setChecked(e.target.checked)}/>I checked the packaging, labels and agreed {s.request.confirmed}-pack quantity with the volunteer.</label><button className="button primary" disabled={!!example || !checked} onClick={() => act({ type: "handover" })}>Confirm pickup handover <Check size={18}/></button></>}
      {s.status === "ready" && <p>Your check is recorded. Next step: wait for the volunteer to confirm collection.</p>}
      {["transit", "arrived"].includes(s.status) && <p>{s.picked} packs collected. Next step: wait for the recipient to check and confirm receipt.</p>}
      {s.status === "received" && <><p>{s.received} packs confirmed received{s.events.find(e => e.text.startsWith("Recipient confirmed")) ? " at " + s.events.find(e => e.text.startsWith("Recipient confirmed"))!.time : ""}. {(s.picked - s.received) > 0 && `${(s.picked - s.received)} collected pack(s) remain unconfirmed.`}</p><button className="button secondary" disabled={!!example || s.feedback.includes("Donor")} onClick={() => act({ type: "feedback", role: "Donor" })}>{s.feedback.includes("Donor") ? "Feedback recorded" : "Confirm handoff details were clear"}</button></>}
      {["closed", "rejected"].includes(s.status) && <p className="alert error" role="status">{s.issue} {s.picked > 0 && "Collected food remains unconfirmed; follow-up is unresolved."}</p>}
      {activeDelivery(s) && <section aria-label="Delivery progress"><h3>Delivery progress</h3><Progress state={s}/></section>}
    </section>}
    <VolunteerTrackingMap state={s} audience="donor" />
  </div>;
}

function PublishedOffers() {
    const { state: s, act } = useDemo();
    const [closingId, setClosingId] = useState<string | null>(null);
    return <div className="food-grid">{s.listings.map(food => {
      const n = totals(s, food.id), expired = food.pickupEnd <= s.now;
      const hasHistory = s.deliveries.some(d => d.selectedId === food.id);
      return <article className="food-card" key={food.id}>
        <div className="food-card-top"><Tag>{food.category}</Tag><span>{food.closed ? "Closed to new reservations" : expired ? "Pickup closed" : "Published"}</span></div>
        <h2>{food.name}</h2><p>{food.contents}</p>
        <p className="offer-stock-summary"><strong>{n.remaining} packs {food.closed || expired ? "unreserved" : "available"}</strong> · {n.reserved} reserved</p>
        <p>{food.donor} · {food.area}<br />Pickup {time(food.pickupStart)}–{time(food.pickupEnd)}</p>
        <details><summary>Food and stock details</summary><div className="stock-grid"><div><strong>{n.remaining}</strong><small>{food.closed || expired ? "Unreserved" : "Available"}</small></div><div><strong>{n.reserved}</strong><small>Reserved</small></div><div><strong>{n.picked}</strong><small>Collected</small></div><div><strong>{n.delivered}</strong><small>Received</small></div></div><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p></details>
        {!food.closed && !expired && <>
          <div className="offer-actions">{!hasHistory && <Link className="button secondary" href={"/donor/edit?id=" + encodeURIComponent(food.id)}>Edit offer</Link>}<button type="button" className="button secondary" onClick={() => setClosingId(food.id)}>Close offer</button></div>
          {hasHistory && <p className="fine-print">Details are locked because this offer has reservation history. Closing only stops new reservations; manage existing handoffs in Deliveries.</p>}
          {closingId === food.id && <section className="reservation-note" aria-label="Confirm closing offer"><strong>Stop new reservations for {food.name}?</strong><p>This hides the offer from Browse. Existing reservations and deliveries stay active and still need to be honoured. This offer cannot be reopened.</p><div className="offer-actions"><button type="button" className="button primary" onClick={() => { act({ type: "close-offer", listingId: food.id }); setClosingId(null); }}>Close offer</button><button type="button" className="button secondary" onClick={() => setClosingId(null)}>Keep open</button></div></section>}
        </>}
        {food.closed && <p className="fine-print">New reservations are stopped. Existing deliveries are unchanged.</p>}
      </article>;
    })}</div>;
}

export function Offers() {
    const { state: s } = useDemo();
    return <div className="browse-content">
      <div className="section-toolbar"><p>{s.listings.filter(l => !l.closed && l.pickupEnd > s.now).length} open offers · Review food details and stock quantities.</p><ButtonLink href="/donor/new">Share food <Plus size={17}/></ButtonLink></div>
      <p className="fine-print">Open Deliveries for reservations, pickup checks and handoff updates.</p>
      <PublishedOffers />
    </div>;
}

export function DonorDeliveries() {
    const { state: s } = useDemo();
    const checks = s.deliveries.filter(d => d.status === "assigned").length;
    const confirmations = s.deliveries.filter(d => d.status === "pending_donor").length;
    const groups = [
      { title: "Active", deliveries: s.deliveries.filter(d => activeDelivery({ ...s, ...d })).sort((a, b) => Number(["pending_donor", "assigned"].includes(b.status)) - Number(["pending_donor", "assigned"].includes(a.status))) },
      { title: "Past", deliveries: s.deliveries.filter(d => !activeDelivery({ ...s, ...d })) },
    ];
    return <div className="browse-content">
      {confirmations > 0 && <p className="alert" role="status">{confirmations} food {confirmations === 1 ? "request needs" : "requests need"} your ready-for-pickup confirmation.</p>}
      {checks > 0 && <p className="alert" role="status">{checks} {checks === 1 ? "pickup needs" : "pickups need"} your check. Open the delivery to confirm handover with the volunteer.</p>}
      <p className="fine-print">Choose a delivery to view its details and next step.</p>
      {s.deliveries.length ? groups.map(group => <section className="browse-content" key={group.title} aria-label={group.title + " deliveries"}>
        <div className="list-heading"><h2>{group.title}</h2><span>{group.deliveries.length} deliveries</span></div>
        {group.deliveries.length ? <div className="delivery-list">{group.deliveries.map(d => {
          const food = s.listings.find(l => l.id === d.selectedId);
          return <Link className="delivery-choice donor-delivery-link" key={d.id} href={"/donor/delivery?id=" + encodeURIComponent(d.id)}>
            <div><strong>{food?.name || "Food delivery"}</strong><span>{d.status === "received" ? d.received + " packs received" : d.request.quantity + " packs"} · {d.status === "assigned" ? "Pickup needs your check" : statusNames[d.status]}</span><span>{food ? "Pickup " + time(food.pickupStart) + "–" + time(food.pickupEnd) : "Pickup details unavailable"} · {d.id}</span></div><ArrowRight size={20} aria-hidden="true" />
          </Link>;
        })}</div> : <p className="fine-print">{group.title === "Active" ? "No active deliveries. New reservations will appear here." : "No past deliveries yet."}</p>}
      </section>) : <Empty title="No deliveries yet">When a recipient reserves your food, the delivery record and pickup updates will appear here. Find your published food in Offers.</Empty>}
      <section className="browse-content" aria-label="Example delivery stages">
        <div><h2>Delivery stages · examples</h2><p>Open a card to see that stage. These are separate read-only snapshots of a sample 4-pack handoff.</p></div>
        <div className="delivery-list">{deliveryExamples.map((example, index) => <Link className="delivery-choice donor-delivery-link" key={example.status} href={"/donor/delivery?id=example-" + example.status}><div><strong>{index < 7 ? (index + 1) + ". " : ""}{statusNames[example.status]}</strong><span>{example.note}</span><span>Example · Sealed bread packs · 4 packs</span></div><ArrowRight size={20} aria-hidden="true"/></Link>)}</div>
      </section>
    </div>;
}
