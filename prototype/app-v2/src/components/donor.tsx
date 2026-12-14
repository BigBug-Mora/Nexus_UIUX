"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { ConfirmAction, HandoffFeedback } from "./task-controls";
import { SavedPlacePicker } from "./saved-place-picker";
import { VolunteerTrackingMap } from "./volunteer-tracking-map";
import { useDemo } from "@/demo/provider";
import { activeDelivery, currentListing, donorDeadline, matches, reduce, time, totals, validListing, type Action, type Listing } from "@/demo/model";
import { packCount, ButtonLink, Empty, Progress, Status, Tag, deliveryStatusLabel } from "./ui";
const minutes = (value: string) => { const [h, m] = value.split(":").map(Number); return h * 60 + m; };
export function NewOffer({ listingId }: { listingId?: string }) {
    const { state: s, account, act } = useDemo();
    const router = useRouter();
    const form = useRef<HTMLFormElement>(null), heading = useRef<HTMLHeadingElement>(null);
    const existing = s.listings.find(l => l.id === listingId), editing = listingId !== undefined;
    const [draft, setDraft] = useState<Omit<Listing, "id">>(() => existing ? { ...existing } : {
      name: "", category: "Bakery", contents: "", quantity: 0, ingredients: "", storage: "", dietary: "Not specified",
      donor: account?.name || "", area: "Pettah", pickupPoint: "", pickupStart: NaN, pickupEnd: NaN, sealed: false,
    });
    const [review, setReview] = useState(false), [errors, setErrors] = useState<Record<string, string>>({});
    const update = <K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) => { setDraft(d => ({ ...d, [key]: value })); setErrors(e => ({ ...e, [key]: "" })); };
    const props = (key: keyof typeof draft) => ({ id: "offer-" + key, name: key, "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? "error-" + key : undefined });
    const error = (key: keyof typeof draft) => errors[key] ? <span className="field-error" id={"error-" + key}>{errors[key]}</span> : null;
    if (editing && (!existing || existing.closed || existing.pickupEnd <= s.now || s.deliveries.some(d => d.selectedId === listingId)))
      return <section className="card narrow-content"><h2>This offer cannot be edited</h2><p>Food details are locked after a reservation. Close the offer to stop new reservations.</p><ButtonLink href="/donor">Back to offers</ButtonLink></section>;
    if (!editing && s.listings.length >= 12) return <section className="card narrow-content"><h2>Your offer list is full</h2><p>You can share up to 12 offers.</p><ButtonLink href="/donor">View offers</ButtonLink></section>;
    return <form ref={form} noValidate className="card form-card" onSubmit={e => {
      e.preventDefault();
      const next: Record<string, string> = {};
      for (const key of ["name", "contents", "ingredients", "storage", "donor", "pickupPoint"] as const) if (!draft[key].trim()) next[key] = "Add this detail.";
      if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 40) next.quantity = "Choose 1–40 packs.";
      if (!Number.isInteger(draft.pickupStart) || draft.pickupStart < 1050 || draft.pickupStart > 1140 || draft.pickupStart <= s.now) next.pickupStart = "Choose a future time between 17:30 and 19:00.";
      if (!Number.isInteger(draft.pickupEnd) || draft.pickupEnd < draft.pickupStart + 5 || draft.pickupEnd > 1170) next.pickupEnd = "Allow at least 5 minutes, ending by 19:30.";
      if (!draft.sealed) next.sealed = "Confirm the food checks before continuing.";
      if (Object.keys(next).length) {
        setReview(false); setErrors(next);
        requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("#offer-" + Object.keys(next)[0])?.focus());
        return;
      }
      if (!validListing({ ...draft, id: "new" })) return;
      if (!review) { setReview(true); requestAnimationFrame(() => heading.current?.focus()); return; }
      if (editing && existing) act({ type: "edit-offer", listing: { ...draft, id: existing.id } });
      else act({ type: "offer", listing: { ...draft } });
      router.push("/donor");
    }}>
      <span className="eyebrow">{review ? "2 OF 2 · REVIEW" : "1 OF 2 · FOOD DETAILS"}</span><h2 ref={heading} tabIndex={-1}>{review ? "Review your offer" : editing ? "Edit your offer" : "What are you sharing?"}</h2>
      {review ? <><dl className="detail-list"><div><dt>Food</dt><dd>{draft.name} · {draft.category}</dd></div><div><dt>Contents</dt><dd>{draft.contents}</dd></div><div><dt>Quantity</dt><dd>{draft.quantity} packs</dd></div><div><dt>Collection</dt><dd>{draft.donor}, {draft.area} · {draft.pickupPoint}<small>{time(draft.pickupStart)}–{time(draft.pickupEnd)}</small></dd></div></dl><h3>Ingredients & allergens</h3><p>{draft.ingredients}</p><h3>Packaging & storage</h3><p>{draft.storage}</p><p>Dietary label: {draft.dietary}</p></> : <>
        <fieldset className="offer-section"><legend>Food</legend>
          <label>Food name<input {...props("name")} value={draft.name} maxLength={80} placeholder="e.g. Bread rolls" onChange={e => update("name", e.target.value)} required/>{error("name")}</label>
          <div className="field-pair"><label>Category<select {...props("category")} value={draft.category} onChange={e => update("category", e.target.value as Listing["category"])}><option>Bakery</option><option>Produce</option><option>Prepared food</option></select></label><label>Dietary label<select {...props("dietary")} value={draft.dietary} onChange={e => update("dietary", e.target.value as Listing["dietary"])}><option>Not specified</option><option>Vegan</option><option>Vegetarian</option><option>Contains meat or fish</option></select></label></div>
        </fieldset>
        <fieldset className="offer-section"><legend>Quantity</legend>
          <label>Contents of one pack<input {...props("contents")} value={draft.contents} maxLength={200} placeholder="e.g. 4 rolls per pack" onChange={e => update("contents", e.target.value)} required/>{error("contents")}</label>
          <label>Packs available<input {...props("quantity")} type="number" inputMode="numeric" min="1" max="40" value={draft.quantity || ""} onChange={e => update("quantity", Number(e.target.value))} required/>{error("quantity")}</label>
        </fieldset>
        <fieldset className="offer-section"><legend>Food information</legend>
          <label>Ingredients & allergens<textarea {...props("ingredients")} rows={3} maxLength={1000} value={draft.ingredients} placeholder="List ingredients, allergens and any unknowns" onChange={e => update("ingredients", e.target.value)} required/>{error("ingredients")}</label>
          <label>Packaging & storage<textarea {...props("storage")} rows={3} maxLength={1000} value={draft.storage} placeholder="How it is packed, stored and when to use it" onChange={e => update("storage", e.target.value)} required/>{error("storage")}</label>
        </fieldset>
        <fieldset className="offer-section"><legend>Collection</legend>
          <label>Collection name<input {...props("donor")} value={draft.donor} maxLength={100} onChange={e => update("donor", e.target.value)} required/>{error("donor")}</label>
          <label>Area<select {...props("area")} value={draft.area} onChange={e => update("area", e.target.value as Listing["area"])}><option>Pettah</option><option>Maradana</option></select></label>
          <SavedPlacePicker address={draft.pickupPoint} onSelect={place => { if (place) update("pickupPoint", place.address + (place.directions ? " · " + place.directions : "")); }}/>
      <label>Pickup directions<input {...props("pickupPoint")} value={draft.pickupPoint} maxLength={200} placeholder="Address, entrance or collection counter" onChange={e => update("pickupPoint", e.target.value)} required/>{error("pickupPoint")}</label>
          <div className="field-pair"><label>From<input {...props("pickupStart")} type="time" min="17:30" max="19:00" value={Number.isFinite(draft.pickupStart) ? time(draft.pickupStart) : ""} onInput={e => update("pickupStart", minutes(e.currentTarget.value))} onChange={e => update("pickupStart", minutes(e.target.value))} required/>{error("pickupStart")}</label><label>Until<input {...props("pickupEnd")} type="time" min="17:35" max="19:30" value={Number.isFinite(draft.pickupEnd) ? time(draft.pickupEnd) : ""} onInput={e => update("pickupEnd", minutes(e.currentTarget.value))} onChange={e => update("pickupEnd", minutes(e.target.value))} required/>{error("pickupEnd")}</label></div>
          <label className="checkbox-label"><input {...props("sealed")} type="checkbox" checked={draft.sealed} onChange={e => update("sealed", e.target.checked)}/>Packs are sealed and labelled. Food, allergen and storage details are accurate.</label>{error("sealed")}
        </fieldset>
      </>}
      <button className="button primary">{review ? editing ? "Save changes" : "Publish offer" : "Review offer"}<ArrowRight size={18}/></button>
      {review && <button type="button" className="button text" onClick={() => { setReview(false); requestAnimationFrame(() => heading.current?.focus()); }}>Edit offer</button>}
      <Link className="button text" href="/donor">{editing ? "Cancel changes" : "Back to offers"}</Link>
    </form>;
}
export function DonorDeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state, act: dispatch } = useDemo();
    const delivery = state.deliveries.find(d => d.id === deliveryId);
    const s = delivery ? reduce(state, { type: "select-delivery", id: delivery.id }) : state;
    const act = (action: Action) => {
        if (!delivery) return;
        dispatch({ type: "select-delivery", id: delivery.id });
        dispatch(action);
    };
    const [checked, setChecked] = useState(false);
    const [prepared, setPrepared] = useState(false);
    if (!delivery) return <Empty title="Delivery unavailable">This delivery may have been cleared. Return to Deliveries to choose an existing record.</Empty>;
    const selected = currentListing(s), fit = matches(s)[0];
    return <div className="browse-content">
    {selected && <section className="card pickup-panel"><div className="card-heading"><h2>{s.status === "pending_donor" ? "Confirm food is ready" : s.status === "assigned" ? "Pickup needs your check" : s.status === "received" ? "Receipt outcome" : ["closed", "rejected"].includes(s.status) ? "Delivery outcome" : "Current handoff"}</h2><Status state={s}/></div><h3>{selected.name} · {packCount(s.request.quantity)}</h3><p>{delivery.id} · {selected.donor}<br />Pickup {time(selected.pickupStart)}–{time(selected.pickupEnd)} · {selected.pickupPoint}</p>
      {s.status === "pending_donor" && <>
        <p>Confirm by {time(donorDeadline(s))}. Check the requested food, quantity, packaging and pickup window before inviting a volunteer.</p>
        <label className="checkbox-label"><input type="checkbox" checked={prepared} onChange={e => setPrepared(e.target.checked)}/>All {s.request.quantity} packs are packed, labelled and ready for pickup at {selected.pickupPoint}, {time(selected.pickupStart)}–{time(selected.pickupEnd)}.</label>
        <button className="button primary" disabled={!prepared || s.now >= donorDeadline(s) || !fit.eligible} onClick={() => act({ type: "confirm-ready", ready: prepared })}>Confirm ready for pickup <Check size={18}/></button>
        {s.now >= donorDeadline(s) && <div className="alert error"><p>The response deadline has passed. This request cannot be confirmed.</p><button className="button secondary" onClick={() => act({ type: "expire-donor" })}>Close expired request</button></div>}
        <ConfirmAction label="Cannot prepare this food" title="Decline this request?" confirmLabel="Decline request" onConfirm={() => act({ type: "donor-unavailable" })}><p>This releases {s.request.quantity} packs of {selected.name} and closes the offer to new reservations. Existing requests stay active.</p></ConfirmAction>
      </>}
      {s.status === "reserved" && <p>Next step: wait for a volunteer to accept. The food is reserved; delivery is not confirmed yet.</p>}
      {s.status === "assigned" && <><p>{fit.name} · {fit.vehicle}. Estimated pickup {time(fit.pickup)} at {selected.pickupPoint}.</p><label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>I checked the packaging, labels and agreed {s.request.confirmed}-pack quantity with the volunteer.</label><button className="button primary" disabled={!checked} onClick={() => act({ type: "handover" })}>Confirm pickup handover <Check size={18}/></button></>}
      {s.status === "ready" && <p>Your check is recorded. Next step: wait for the volunteer to confirm collection.</p>}
      {["transit", "arrived"].includes(s.status) && <p>{s.picked} packs collected. Next step: wait for the recipient to check and confirm receipt.</p>}
      {s.status === "received" && <><p>{s.received} packs confirmed received{s.events.find(e => e.text.startsWith("Recipient confirmed")) ? " at " + s.events.find(e => e.text.startsWith("Recipient confirmed"))!.time : ""}. {(s.picked - s.received) > 0 && `${(s.picked - s.received)} collected pack(s) remain unconfirmed.`}</p><HandoffFeedback state={s} role="Donor" act={act} /></>}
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
        <p className="offer-stock-summary"><strong>{n.remaining} {n.remaining === 1 ? "pack" : "packs"} {food.closed || expired ? "unreserved" : "available"}</strong> · {n.reserved} reserved</p>
        <p>{food.donor} · {food.area}<br />Pickup {time(food.pickupStart)}–{time(food.pickupEnd)}</p>
        <details><summary>Food and stock details</summary><div className="stock-grid"><div><strong>{n.remaining}</strong><small>{food.closed || expired ? "Unreserved" : "Available"}</small></div><div><strong>{n.reserved}</strong><small>Reserved</small></div><div><strong>{n.picked}</strong><small>Collected</small></div><div><strong>{n.delivered}</strong><small>Received</small></div></div><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p></details>
        {!food.closed && !expired && <>
          <div className="offer-actions">{!hasHistory && <Link className="button secondary" href={"/donor/edit?id=" + encodeURIComponent(food.id)}>Edit offer</Link>}<button type="button" className="button secondary" onClick={() => setClosingId(food.id)}>Close offer</button></div>
          {hasHistory && <p className="fine-print">Reserved offers cannot be edited. Manage handoffs in Deliveries.</p>}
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
    const groups = [
      { title: "Needs your confirmation", statuses: ["pending_donor"], empty: "No food requests waiting for your confirmation." },
      { title: "Awaiting volunteer", statuses: ["reserved"], empty: "No confirmed requests waiting for a volunteer." },
      { title: "Active deliveries", statuses: ["assigned", "ready", "transit", "arrived"], empty: "No deliveries currently in progress." },
      { title: "Past deliveries", statuses: ["received", "closed", "rejected"], empty: "Completed and closed deliveries will appear here." },
    ];
    return <div className="browse-content">{groups.map(group => {
      const records = s.deliveries.filter(d => group.statuses.includes(d.status));
      return <section className="browse-content" key={group.title} aria-label={group.title}>
        <div className="list-heading"><h2>{group.title}</h2><span>{records.length} {records.length === 1 ? "delivery" : "deliveries"}</span></div>
        {records.length ? <div className="delivery-list">{records.map(d => {
          const food = s.listings.find(l => l.id === d.selectedId);
          return <Link className="delivery-choice donor-delivery-link" key={d.id} href={"/donor/delivery?id=" + encodeURIComponent(d.id)}>
            <div><strong>{food?.name || "Food delivery"}</strong><span>{d.status === "received" ? packCount(d.received) + " received" : packCount(d.request.quantity)} · {deliveryStatusLabel(d)}</span><span>{food ? "Pickup " + time(food.pickupStart) + "–" + time(food.pickupEnd) : "Pickup details unavailable"} · {d.id}</span>
              {d.status === "pending_donor" && <span>Confirm packed food by {time(donorDeadline({ ...s, ...d }))}</span>}
              {d.status === "assigned" && <span>Check food with the volunteer at pickup</span>}
            </div><ArrowRight size={20} aria-hidden="true"/>
          </Link>;
        })}</div> : <p className="fine-print">{group.empty}</p>}
      </section>;
    })}</div>;
}
