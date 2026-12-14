"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { activeDelivery, handoffPoint, matches, reduce, time } from "@/demo/model";
import { packCount, ButtonLink, Empty, deliveryStatusLabel } from "./ui";
export function DeliveryList({ role, available = false }: { role: "recipient" | "volunteer"; available?: boolean }) {
    const { state: s } = useDemo();
    const records = role === "recipient" ? s.deliveries : s.deliveries.filter(d => available ? d.status === "reserved" : (d.volunteerId ?? "nimali") === "nimali" && d.events.some(e => e.text.includes("accepted the")));
    const groups = available ? [{ title: "Available deliveries", records }] : [
        { title: "Active", records: records.filter(d => activeDelivery({ ...s, ...d })) },
        { title: "Past", records: records.filter(d => !activeDelivery({ ...s, ...d })) },
    ];
    const busy = role === "volunteer" && s.deliveries.some(d => (d.volunteerId ?? "nimali") === "nimali" && ["assigned", "ready", "transit", "arrived"].includes(d.status));
    return <div className="browse-content">
      {available && busy && <p className="alert">You have a delivery in progress. Finish or close it before accepting another. <Link className="card-link" href="/volunteer/deliveries">Open My deliveries <ArrowRight size={16}/></Link></p>}
      {role === "recipient" && <div className="section-toolbar"><p>Choose a delivery to see its updates and next step.</p><ButtonLink href="/recipient" secondary>Browse more food</ButtonLink></div>}
      {!records.length ? <Empty title={available ? "No available deliveries" : "No deliveries yet"}>{available ? "Food requests will appear here after the donor confirms the packs are ready." : role === "recipient" ? "Browse food and reserve what works for you. Your reservations will appear here." : "Accept a delivery from Available. Your active and past deliveries will appear here."}</Empty> : groups.map(group => <section className="browse-content" key={group.title} aria-label={group.title + " deliveries"}>
        <div className="list-heading"><h2>{group.title}</h2><span>{group.records.length} {group.records.length === 1 ? "delivery" : "deliveries"}</span></div>
        {group.records.length ? <div className="delivery-list">{group.records.map(d => {
            const food = s.listings.find(l => l.id === d.selectedId);
            const selected = reduce(s, { type: "select-delivery", id: d.id });
            const fit = matches(selected)[0], point = handoffPoint(selected);
            return <Link className="delivery-choice donor-delivery-link" key={d.id} href={"/" + role + "/delivery?id=" + encodeURIComponent(d.id)}>
              <div><strong>{food?.name || "Food delivery"}</strong><span>{d.status === "received" ? packCount(d.received) + " received" : packCount(d.request.quantity) + " · " + deliveryStatusLabel(d)}</span>
                <span>{role === "recipient" ? (["assigned", "ready", "transit"].includes(d.status) ? "Estimated arrival " + time(fit!.arrival) : d.status === "arrived" ? "Volunteer has arrived" : d.status === "received" ? "Receipt confirmed" : ["closed", "rejected"].includes(d.status) ? "Delivery closed" : "Arrival time pending volunteer assignment") : "Pickup " + (food ? time(food.pickupStart) + "–" + time(food.pickupEnd) : "unavailable")} · {d.id}</span>
                {available && food && <><span>{food.area} pickup → {point.name} · {fit ? fit.arrival - fit.pickup : "—"} min trip, estimated</span><span>Estimated handoff {fit ? time(fit.arrival) : "pending"} · insulated carrier</span></>}
              </div><ArrowRight size={20} aria-hidden="true"/>
            </Link>;
        })}</div> : <p className="fine-print">No {group.title.toLowerCase()} deliveries.</p>}
      </section>)}
    </div>;
}
