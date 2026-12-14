"use client";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ConfirmAction, HandoffFeedback } from "./task-controls";
import { DeliveryList } from "./delivery-list";
import { VolunteerMap } from "./volunteer-map";
import { OpenInMaps } from "./location-map-dialog";
import { useDeliveryRecord } from "./use-delivery-record";
import { currentListing, handoffPoint, matches, time } from "@/demo/model";
import { packCount, ButtonLink, CareNote, Empty, RunSummary, Status } from "./ui";
export function VolunteerDeliveryDetails({ deliveryId }: { deliveryId?: string }) {
    const { state: s, act, delivery } = useDeliveryRecord(deliveryId);
    const [checked, setChecked] = useState(false), [reason, setReason] = useState("Food or packaging is unsuitable");
    const food = currentListing(s), fit = matches(s)[0], point = handoffPoint(s);
    if (!delivery || !food)
        return <section className="card narrow-content"><Empty title="Delivery unavailable">Return to Available or My deliveries to choose an existing record.</Empty><CareNote /></section>;
    if (s.status === "pending_donor") return <section className="card"><h2>Waiting for donor confirmation</h2><p>The donor has not confirmed these packs are ready. This delivery cannot be accepted or collected yet.</p><ButtonLink href="/volunteer">Back to Available</ButtonLink></section>;
    if (s.volunteerId && s.volunteerId !== "nimali") return <section className="card"><h2>Assigned to another volunteer</h2><p>This delivery is being handled by {fit.name}. Open My deliveries to continue your own handoff.</p><ButtonLink href="/volunteer/deliveries">My deliveries</ButtonLink></section>;
    const busy = s.deliveries.some(d => d.id !== s.deliveryId && (d.volunteerId ?? "nimali") === "nimali" && ["assigned", "ready", "transit", "arrived"].includes(d.status));
    const assigned = ["assigned", "ready", "transit", "arrived"].includes(s.status), closed = ["closed", "rejected"].includes(s.status);
    return <div className="volunteer-workspace">
    <div className="delivery-main">
      {s.status === "reserved" && <section className="card"><h2>Delivery available</h2><RunSummary state={s}/><p>{packCount(s.request.quantity)} · insulated carrier</p>{busy && <p role="status">Finish your current delivery before accepting another.</p>}<button className="button primary" disabled={!fit.eligible || busy} onClick={() => act({ type: "accept" })}>Accept delivery <ArrowRight size={18}/></button></section>}
      {assigned && <section className="current-stop"><span className="eyebrow">{["assigned", "ready"].includes(s.status) ? "CURRENT STOP · PICKUP" : "CURRENT STOP · DELIVERY"}</span><h2>{["assigned", "ready"].includes(s.status) ? food.donor : point.name}</h2><p>{["assigned", "ready"].includes(s.status) ? `${food.area} · ${food.pickupPoint} · ${time(food.pickupStart)}–${time(food.pickupEnd)}` : `${point.directions}${point.directions ? " · " : ""}Estimated arrival ${time(fit.arrival)}`}</p>
        <OpenInMaps address={["assigned", "ready"].includes(s.status) ? `${food.donor}, ${food.area}, ${food.pickupPoint}` : point.name} directions={["assigned", "ready"].includes(s.status) ? "" : point.directions}/>
        {s.status === "assigned" && <p>Ask the donor to check the agreed {s.request.confirmed} packs and confirm handover before you collect.</p>}
        {s.status === "ready" && <><label className="checkbox-label"><input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)}/>The agreed quantity, packaging and labels match the donor’s handover.</label><button className="button primary" disabled={!checked} onClick={() => act({ type: "pickup" })}>Confirm pickup <Check size={18}/></button></>}
        {s.status === "transit" && <><p>{s.picked} packs collected. Estimated arrival {time(fit.arrival)}.</p><button className="button primary" onClick={() => act({ type: "arrive" })}>I’ve arrived <Check size={18}/></button></>}
        {s.status === "arrived" && <p role="status">Arrival recorded. The recipient now checks the food and confirms receipt.</p>}
      </section>}
    <details className="card delivery-support"><summary>Need help?</summary>
      {assigned ? <><label>Report a problem<select value={reason} onChange={e => setReason(e.target.value)}><option>Food or packaging is unsuitable</option><option>Recipient could not be reached at the agreed point</option><option>Delivery cannot be completed safely</option></select></label><ConfirmAction label="Stop and report a problem" title="Stop this delivery?" confirmLabel="Stop delivery" onConfirm={() => act({ type: "issue", reason })}><p>{food.name} · {reason}. This marks the delivery incomplete. Collected food stays unconfirmed.</p></ConfirmAction><p className="fine-print">This records an incomplete delivery. Collected food is not recorded as received; follow-up remains unresolved.</p></> : <p>Accept only a delivery you can safely complete.</p>}
      {["assigned", "ready"].includes(s.status) && <ConfirmAction label="Cancel delivery" title="Cancel this delivery?" confirmLabel="Cancel delivery" onConfirm={() => act({ type: "cancel" })}><p>This closes delivery of {food.name} at {time(food.pickupEnd)}. The reservation is released. No replacement can reach pickup in time; the recipient will be told not to travel.</p></ConfirmAction>}<CareNote />
    </details>
      <section className="card"><div className="card-heading"><h2>Food details</h2><Status state={s}/></div>
        <p>{food.contents}</p><h3>Ingredients & allergens</h3><p>{food.ingredients}</p><h3>Packaging & storage</h3><p>{food.storage}</p>
        {!closed && <details><summary>Why this delivery fits</summary><p>{fit.eligible ? `The ${s.request.quantity}-pack load fits your ${fit.load}-pack insulated carrier and the donor’s pickup window. Estimated arrival is ${time(fit.arrival)}.` : fit.reasons.join(". ")}</p><p>Estimated trip: {fit.arrival - fit.pickup} minutes. Arrival times are estimates.</p></details>}
        {assigned && <details><summary>Delivery directions</summary><p>Pickup: {food.donor}, {food.area}, {food.pickupPoint}. Delivery: {point.name}{point.area ? ", " + point.area : ""}, {point.directions}.</p></details>}

        {s.status === "received" && <><p className="alert">Recipient confirmed {s.received} packs received. {s.received < s.picked && `${s.picked - s.received} pack(s) remain unconfirmed.`}</p><ButtonLink href="/volunteer/impact">See your impact</ButtonLink><HandoffFeedback state={s} role="Volunteer" act={act} /></>}
        {closed && <p className="alert error" role="status">{s.issue} No recipient receipt or success credit recorded. {s.picked > 0 && `${s.picked} collected packs remain unconfirmed; follow-up is unresolved.`}</p>}
      </section>
      {(s.status === "reserved" || assigned) && <VolunteerMap state={s} />}
    </div>

  </div>;
}

export function Runs() { return <DeliveryList role="volunteer" available />; }
export function VolunteerDeliveries() { return <DeliveryList role="volunteer" />; }
