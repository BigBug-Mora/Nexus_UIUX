"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, Check, Clock3, MapPin, Package, SlidersHorizontal, Sparkles, Truck, X } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { handoffPoint, time, type DeliveryRecord, type Listing, type State } from "@/demo/model";
import { planDelivery, validPreferences, type DeliveryPreferences } from "@/demo/volunteer-planning";
import { useVolunteerPreferences } from "./use-volunteer-preferences";
import { ButtonLink } from "./ui";

type Choice = ReturnType<typeof planDelivery> & { delivery: DeliveryRecord; food: Listing; state: State };
function choices(s: State, preferences: DeliveryPreferences): Choice[] {
    return s.deliveries.filter(d => d.status === "reserved").flatMap(delivery => {
        const food = s.listings.find(l => l.id === delivery.selectedId);
        if (!food) return [];
        const state = { ...s, ...delivery, volunteerPlan: undefined, now: s.now };
        return [{ ...planDelivery(state, food, preferences), delivery, food, state }];
    }).sort((a, b) => Number(b.eligible) - Number(a.eligible)
        || Number(b.pickupBuffer >= 10) - Number(a.pickupBuffer >= 10)
        || a.total - b.total || b.pickupBuffer - a.pickupBuffer || a.delivery.id.localeCompare(b.delivery.id));
}

function PreferenceForm({ initial, onSave, onClose }: { initial: DeliveryPreferences; onSave: (p: DeliveryPreferences) => void; onClose: () => void }) {
    const [draft, setDraft] = useState(initial), [error, setError] = useState("");
    function submit(event: FormEvent) {
        event.preventDefault();
        if (!validPreferences(draft)) { setError("Choose a load within your carrier capacity and an available time between 17:30 and 20:00."); return; }
        onSave(draft); onClose();
    }
    return <form onSubmit={submit} className="volunteer-preference-form">
        <div className="volunteer-dialog-heading"><div><span className="eyebrow">YOUR NEXT DELIVERY</span><h2 id="delivery-preferences-title">What works for you?</h2></div><button type="button" className="volunteer-icon-button" aria-label="Close delivery preferences" onClick={onClose}><X size={22}/></button></div>
        <p>We’ll use these details to suggest deliveries that fit.</p>
        <label>Starting area<select value={draft.startArea} onChange={e => setDraft({ ...draft, startArea: e.target.value as DeliveryPreferences["startArea"] })}><option>Maradana</option><option>Pettah</option></select></label>
        <label>Available until<input type="time" min="17:30" max="20:00" required value={Number.isFinite(draft.availableUntil) ? time(draft.availableUntil) : ""} onChange={e => { const [h, m] = e.target.value.split(":").map(Number); setDraft({ ...draft, availableUntil: h * 60 + m }); }}/></label>
        <div className="volunteer-form-pair"><label>Carrier capacity<input type="number" min="1" max="40" required value={draft.capacity || ""} onChange={e => setDraft({ ...draft, capacity: Number(e.target.value) })}/><small>Maximum packs your carrier holds.</small></label><label>Your limit today<input type="number" min="1" max={draft.capacity} required value={draft.maxLoad || ""} onChange={e => setDraft({ ...draft, maxLoad: Number(e.target.value) })}/><small>Packs you’re comfortable carrying.</small></label></div>
        {error && <p className="alert error" role="alert">{error}</p>}
        <div className="volunteer-dialog-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" type="submit">Update suggestions <ArrowRight size={18}/></button></div>
    </form>;
}

export function VolunteerPreferences({ compact = false }: { compact?: boolean }) {
    const { preferences, savePreferences } = useVolunteerPreferences();
    const dialog = useRef<HTMLDialogElement>(null);
    const [revision, setRevision] = useState(0);
    return <>
        <section className={compact ? "volunteer-preferences compact" : "volunteer-preferences"} aria-label="Your delivery preferences">
            <div className="volunteer-preferences-heading"><span className="eyebrow">YOUR DELIVERY PREFERENCES</span><SlidersHorizontal size={18} aria-hidden="true"/></div>
            <div className="volunteer-preference-values"><span><MapPin size={17} aria-hidden="true"/><span>Starting in <strong>{preferences.startArea}</strong></span></span><span><Clock3 size={17} aria-hidden="true"/><span>Available until <strong>{time(preferences.availableUntil)}</strong></span></span><span><Package size={17} aria-hidden="true"/><span>Up to <strong>{preferences.maxLoad} packs today</strong></span></span></div>
            <button className="volunteer-edit-preferences" onClick={() => { setRevision(r => r + 1); dialog.current?.showModal(); }}>Edit preferences <ArrowRight size={16}/></button>
        </section>
        <dialog className="volunteer-preferences-dialog" aria-labelledby="delivery-preferences-title" ref={dialog} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
            <PreferenceForm key={revision} initial={preferences} onSave={savePreferences} onClose={() => dialog.current?.close()}/>
        </dialog>
    </>;
}

export function FitReasons({ choice }: { choice: ReturnType<typeof planDelivery> }) {
    return <div className="volunteer-fit-reasons">
        <h3><Sparkles size={18} aria-hidden="true"/>Why this fits you</h3>
        {choice.eligible ? <ul><li><Check size={17} aria-hidden="true"/><span>Within your {choice.plan.maxLoad}-pack limit today.</span></li><li><Check size={17} aria-hidden="true"/><span>Estimated pickup is {choice.pickupBuffer} minutes before collection closes.</span></li><li><Check size={17} aria-hidden="true"/><span>Estimated delivery leaves {choice.availabilityBuffer} minutes before you finish.</span></li></ul>
            : <ul>{choice.reasons.map(reason => <li key={reason}><span aria-hidden="true">—</span><span>{reason}.</span></li>)}</ul>}
        {choice.eligible && choice.pickupBuffer < 10 && <p className="volunteer-timing-warning">A tight pickup window. Accept only if you can reach collection in time.</p>}
    </div>;
}

function DeliveryChoice({ choice, recommended = false }: { choice: Choice; recommended?: boolean }) {
    const point = handoffPoint(choice.state);
    return <article className={`volunteer-choice${recommended ? " recommended" : ""}${!choice.eligible ? " not-suitable" : ""}`}>
        <div className="volunteer-choice-top"><span className="volunteer-choice-label">{recommended ? <><Sparkles size={15} aria-hidden="true"/> Suggested for you</> : choice.eligible ? <><Check size={15} aria-hidden="true"/> Fits your preferences</> : "Outside your preferences"}</span><span className="volunteer-record-id">{choice.delivery.id}</span></div>
        <div className="volunteer-choice-title"><div><h3>{choice.food.name}</h3><p>{choice.delivery.request.quantity} packs · {choice.food.contents}</p></div><span className="volunteer-load-icon"><Package size={24} aria-hidden="true"/></span></div>
        <div className="volunteer-choice-route"><span><span className="volunteer-route-dot" aria-hidden="true"/><strong>{choice.food.area}</strong><small>Pickup</small></span><ArrowRight size={20} aria-hidden="true"/><span><MapPin size={17} aria-hidden="true"/><strong>{point.area || point.name}</strong><small>Delivery</small></span></div>
        <div className="volunteer-choice-metrics"><div><Clock3 size={17} aria-hidden="true"/><span><strong>{choice.total} min</strong><small>Total · estimated</small></span></div><div><Truck size={17} aria-hidden="true"/><span><strong>{time(choice.food.pickupStart)}–{time(choice.food.pickupEnd)}</strong><small>Pickup window</small></span></div><div><MapPin size={17} aria-hidden="true"/><span><strong>{time(choice.plan.arrival)}</strong><small>Delivery · estimated</small></span></div></div>
        {recommended ? <FitReasons choice={choice}/> : <p className="volunteer-choice-reason">{choice.eligible ? `${choice.approach} min to pickup, estimated · ${choice.pickupBuffer} min before collection closes.` : choice.reasons.join(". ") + "."}</p>}
        <Link className={recommended ? "button primary volunteer-review-link" : "volunteer-review-link"} href={`/volunteer/delivery?id=${encodeURIComponent(choice.delivery.id)}`}>{choice.eligible ? "Review delivery" : "View delivery"}<ArrowRight size={18}/></Link>
    </article>;
}

export function VolunteerRecommendations() {
    const { state } = useDemo();
    const { preferences } = useVolunteerPreferences();
    const available = choices(state, preferences), eligible = available.filter(c => c.eligible);
    const suggested = eligible[0], other = eligible.slice(1), unsuitable = available.filter(c => !c.eligible);
    const active = state.deliveries.find(d => (d.volunteerId ?? "nimali") === "nimali" && ["assigned", "ready", "transit", "arrived"].includes(d.status));
    return <div className="volunteer-discovery">
        <div className="volunteer-preferences-column"><VolunteerPreferences/><div className="volunteer-how-it-works"><span className="volunteer-small-icon"><Sparkles size={20}/></span><h3>A good fit, explained.</h3><p>Suggestions consider your load limit, pickup timing and estimated journey. You choose the delivery.</p><p>Times include travel to pickup and any wait for collection. Allow extra time for handover.</p></div></div>
        <div className="volunteer-discovery-main">
            {active && <section className="volunteer-current-banner"><span className="volunteer-small-icon"><Truck size={22}/></span><div><strong>You have a delivery in progress</strong><p>Finish or close it before accepting another.</p><Link href={`/volunteer/delivery?id=${encodeURIComponent(active.id)}`}>Continue delivery <ArrowRight size={16}/></Link></div></section>}
            <section aria-labelledby="volunteer-recommended-title" className="volunteer-recommendation-section">
                <div className="volunteer-section-heading"><div><span className="eyebrow">CHOSEN AROUND YOUR DAY</span><h2 id="volunteer-recommended-title">Recommended for you</h2></div><span className="volunteer-match-count" role="status">{eligible.length} {eligible.length === 1 ? "match" : "matches"}</span></div>
                <p className="volunteer-section-description">{active ? "Explore what fits. You can accept once your current delivery is closed." : "A manageable load. Time for both stops. Your choice."}</p>
                {suggested ? <DeliveryChoice choice={suggested} recommended/> : <div className="volunteer-no-match"><Package size={32} aria-hidden="true"/><h3>{available.length ? "No deliveries fit your preferences right now" : "No deliveries are ready yet"}</h3><p>{available.length ? "Your load limit or available time may rule out the current deliveries. Review your preferences or check the options below." : "Requests appear here after donors confirm the food is ready for pickup."}</p><button type="button" onClick={() => document.querySelector<HTMLButtonElement>(".volunteer-edit-preferences")?.click()}>Review preferences <ArrowRight size={16}/></button></div>}
            </section>
            {other.length > 0 && <section className="volunteer-recommendation-section" aria-labelledby="volunteer-other-title"><div className="volunteer-section-heading"><h2 id="volunteer-other-title">Other deliveries that fit</h2><span>{other.length}</span></div><p className="volunteer-section-description">Compare the timing and choose what works for you.</p><div className="volunteer-other-grid">{other.map(choice => <DeliveryChoice key={choice.delivery.id} choice={choice}/>)}</div></section>}
            {unsuitable.length > 0 && <details className="volunteer-unsuitable"><summary>{unsuitable.length} {unsuitable.length === 1 ? "delivery outside" : "deliveries outside"} your preferences <ArrowDown size={17}/></summary><p>These are not recommended with your current settings.</p><div className="volunteer-other-grid">{unsuitable.map(choice => <DeliveryChoice key={choice.delivery.id} choice={choice}/>)}</div></details>}
            <p className="volunteer-estimate-note"><Clock3 size={16} aria-hidden="true"/>Journey times are estimates, including for custom delivery addresses.</p>
            {!active && available.length === 0 && <ButtonLink href="/volunteer/deliveries" secondary>My deliveries</ButtonLink>}
        </div>
    </div>;
}
