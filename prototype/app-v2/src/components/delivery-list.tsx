"use client";
import { useDemo } from "@/demo/provider";
import { activeDelivery } from "@/demo/model";
import { ButtonLink, statusNames } from "./ui";
export function DeliveryList({ recipient = true }: { recipient?: boolean }) {
    const { state: s, act } = useDemo();
    if (!s.deliveries.length) return null;
    const ongoing = s.deliveries.filter(d => activeDelivery({ ...s, ...d }));
    return <section className="card"><div className="card-heading"><h2>{recipient ? "My deliveries" : "Delivery records"}</h2>{recipient && <ButtonLink href="/recipient" secondary>Browse more food</ButtonLink>}</div>
        <p>{ongoing.length} ongoing · {s.deliveries.length - ongoing.length} past. Select a delivery to view its details.</p>
        <div className="delivery-list">{[...s.deliveries].sort((a, b) => Number(activeDelivery({ ...s, ...b })) - Number(activeDelivery({ ...s, ...a }))).map(d => <button type="button" className="delivery-choice" key={d.id} aria-pressed={s.deliveryId === d.id} onClick={() => act({ type: "select-delivery", id: d.id })}><strong>{s.listings.find(l => l.id === d.selectedId)?.name}</strong><span>{d.id} · {d.request.quantity} packs · {statusNames[d.status]}</span></button>)}</div>
    </section>;
}
