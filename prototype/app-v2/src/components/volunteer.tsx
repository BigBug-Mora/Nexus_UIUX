"use client";
import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { DeliveryList } from "./delivery-list";
import { VolunteerMap } from "./volunteer-map";
import { useDeliveryRecord } from "./use-delivery-record";
import { currentListing, handoffPoint, matches, time } from "@/demo/model";
import { ButtonLink, CareNote, Empty, RunSummary, Status } from "./ui";
export function VolunteerDeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state: s, act, delivery } = useDeliveryRecord(deliveryId);
    const dialog = useRef<HTMLDialogElement>(null);
    const [checked, setChecked] = useState(false), [reason, setReason] = useState("Food or packaging is unsuitable");
    const food = currentListing(s), fit = matches(s)[0], point = handoffPoint(s);
    if (!delivery || !food)
        return <section className="card narrow-content"><Empty title="Delivery unavailable">Return to Available or My deliveries to choose an existing record.</Empty><CareNote /></section>;
    if (s.status === "pending_donor") return <section className="card"><h2>Waiting for donor confirmation</h2><p>The donor has not confirmed these packs are ready. This delivery cannot be accepted or collected yet.</p><ButtonLink href="/volunteer">Back to Available</ButtonLink></section>;
    if (s.volunteerId && s.volunteerId !== "nimali") return <section className="card"><h2>Assigned to another volunteer</h2><p>This delivery is being handled by {fit.name}. Open My deliveries to continue your own handoff.</p><ButtonLink href="/volunteer/deliveries">My deliveries</ButtonLink></section>;
    const busy = s.deliveries.some(d => d.id !== s.deliveryId && (d.volunteerId ?? "nimali") === "nimali" && ["assigned", "ready", "transit", "arrived"].includes(d.status));
    const assigned = ["assigned", "ready", "transit", "arrived"].includes(s.status), closed = ["closed", "rejected"].includes(s.status);
    return <div className="detail-grid">
    <div className="delivery-main">
      {(s.status === "reserved" || assigned) && <VolunteerMap state={s} />}
      {assigned && <section className="current-stop"><span className="eyebrow">{["assigned", "ready"].includes(s.status) ? "CURRENT STOP · PICKUP" : "CURRENT STOP · HANDOFF"}</span><h2>{["assigned", "ready"].includes(s.status) ? food.donor : point.name}</h2><p>{["assigned", "ready"].includes(s.status) ? `${food.area} · ${food.pickupPoint} · ${time(food.pickupStart)}–${time(food.pickupEnd)}` : `${point.area} · ${point.directions} · ${time(s.request.start)}–${time(s.request.end)}`}</p>
        {s.status === "assigned" && <p>Ask the donor to check the agreed {s.request.confirmed} packs and confirm handover before you collect.</p>}
        {s.status === "ready" && <><label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>The agreed quantity, packaging and labels match the donor’s handover.</label><button className="button primary" disabled={!checked} onClick={() => act({ type: "pickup" })}>Confirm pickup <Check size={18}/></button></>}
        {s.status === "transit" && <><p>{s.picked} packs collected. Estimated arrival {time(fit.arrival)}.</p><button className="button primary" onClick={() => act({ type: "arrive" })}>I’ve reached the handoff point <Check size={18}/></button></>}
        {s.status === "arrived" && <p role="status">Arrival recorded. Ask the recipient to check the food and confirm the actual quantity received. Arrival alone does not complete delivery.</p>}
      </section>}
      <section className="card"><div className="card-heading"><h2>{s.status === "reserved" ? "Delivery available" : "Delivery details"}</h2><Status state={s}/></div><RunSummary state={s}/>
        <p>{food.contents}</p><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p>
        {!closed && <details><summary>Why this delivery fits</summary><p>{fit.eligible ? `The ${s.request.quantity}-pack load fits your ${fit.load}-pack insulated carrier and both time windows. Estimated handoff is ${fit.buffer} minutes before the recipient’s cutoff.` : fit.reasons.join(". ")}</p><p>Estimated travel from pickup to handoff: {fit.arrival - fit.pickup} minutes. Arrival times are estimates.</p></details>}
        {assigned && <details><summary>Private handoff directions</summary><p>Pickup: {food.donor}, {food.area}, {food.pickupPoint}. Handoff: {point.name}, {point.area}, {point.directions}.</p></details>}
        {s.status === "reserved" && busy && <p role="status">Finish or close your current delivery before accepting another. This reservation will keep waiting for a volunteer.</p>}
        {s.status === "reserved" && <button className="button primary" disabled={!fit.eligible || busy} onClick={() => act({ type: "accept" })}>Accept delivery <ArrowRight size={18}/></button>}
        {s.status === "received" && <><p className="alert">Recipient confirmed {s.received} packs received. {s.received < s.picked && `${s.picked - s.received} pack(s) remain unconfirmed.`}</p><ButtonLink href="/volunteer/impact">See your impact</ButtonLink><button className="button secondary" disabled={s.feedback.includes("Volunteer")} onClick={() => act({ type: "feedback", role: "Volunteer" })}>{s.feedback.includes("Volunteer") ? "Feedback recorded" : "Confirm handoff details were clear"}</button></>}
        {closed && <p className="alert error" role="status">{s.issue} No recipient receipt or success credit recorded. {s.picked > 0 && `${s.picked} collected packs remain unconfirmed; follow-up is unresolved.`}</p>}
      </section>
    </div>
    <section className="card delivery-details"><h2>Delivery support</h2><p>Stop if the food, packaging or delivery conditions are unsuitable.</p>
      {assigned ? <><label>Report a problem<select value={reason} onChange={e => setReason(e.target.value)}><option>Food or packaging is unsuitable</option><option>Recipient could not be reached at the agreed point</option><option>Delivery cannot be completed safely</option></select></label><button className="button secondary danger" onClick={() => act({ type: "issue", reason })}>Stop and report this handoff</button><p className="fine-print">This records an incomplete delivery. Collected food is not recorded as received; follow-up remains unresolved.</p></> : <p>Accept only a delivery you can safely complete.</p>}
      {["assigned", "ready"].includes(s.status) && <button className="button text danger" onClick={() => dialog.current?.showModal()}>Cancel delivery · no penalty</button>}<CareNote />
    </section>
    <dialog ref={dialog} className="reset-dialog"><h2>Cancel this delivery?</h2><p>This closes the delivery at pickup deadline {time(food.pickupEnd)}. The reservation will be released, but no replacement can reach pickup in time. The recipient will see that they should not travel.</p><button autoFocus className="button primary" onClick={() => { act({ type: "cancel" }); dialog.current?.close(); }}>Confirm cancellation</button><button className="button secondary" onClick={() => dialog.current?.close()}>Keep my delivery</button></dialog>
  </div>;
}

export function Runs() { return <DeliveryList role="volunteer" available />; }
export function VolunteerDeliveries() { return <DeliveryList role="volunteer" />; }
