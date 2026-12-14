"use client";
import Link from "next/link";
import { useId, useRef } from "react";
import { ArrowRight, Bell, Check, X } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { type Role } from "@/demo/accounts";
import { type DeliveryRecord, type State } from "@/demo/model";

function deliveryUpdate(role: Role, d: DeliveryRecord) {
  if (role === "donor") {
    if (d.status === "pending_donor") return { title: "Confirm food is ready", text: "A reservation needs your preparation confirmation.", priority: 0 };
    if (d.status === "assigned") return { title: "Pickup needs your check", text: "A volunteer is assigned. Check the packs at handover.", priority: 1 };
  }
  if (role === "recipient") {
    if (d.status === "arrived") return { title: "Your volunteer has arrived", text: "Check the food and confirm how many packs you received.", priority: 0 };
    if (d.status === "transit") return { title: "Your food is on its way", text: "The volunteer has collected your packs. View your delivery update.", priority: 1 };
    if (d.status === "pending_donor") return { title: "Reservation sent", text: "Your packs are held while the donor confirms preparation.", priority: 3 };
  }
  if (role === "volunteer") {
    if (d.status === "reserved") return { title: "A delivery is available", text: "The donor confirmed the packs are ready. Review the pickup and destination.", priority: 2 };
    if (d.status === "assigned") return { title: "Your pickup is next", text: "Review your pickup details. The donor must check the handover before collection.", priority: 0 };
    if (d.status === "ready") return { title: "Pickup checked by donor", text: "Check the packs and confirm collection when you have them.", priority: 0 };
    if (d.status === "transit") return { title: "Continue to the delivery location", text: "Open your delivery directions and record arrival when you reach the destination.", priority: 0 };
    if (d.status === "arrived") return { title: "Waiting for receipt confirmation", text: "The recipient still needs to confirm the packs actually received.", priority: 0 };
  }
  if (d.status === "received") return { title: "Receipt confirmed", text: `${d.received} ${d.received === 1 ? "pack" : "packs"} confirmed received. View the handoff outcome.`, priority: 5 };
  if (d.status === "closed" || d.status === "rejected") return { title: "Delivery closed", text: "View the delivery outcome and any unresolved food quantity.", priority: 4 };
  if (d.status === "reserved") return { title: "Finding a volunteer", text: "Food preparation is confirmed. Volunteer delivery is still pending.", priority: 3 };
  if (d.status === "assigned" || d.status === "ready") return { title: "Volunteer assigned", text: "A volunteer is preparing to collect the reserved packs.", priority: 3 };
  if (d.status === "transit" || d.status === "arrived") return { title: "Food collected", text: "Your packs were collected. Recipient receipt is still pending.", priority: 3 };
  return null;
}

function notifications(state: State, role: Role) {
  return state.deliveries
    .filter(d => role !== "volunteer" || d.status === "reserved" || (d.volunteerId ?? "nimali") === "nimali" && d.events.some(e => e.text.includes("accepted the")))
    .flatMap(d => {
      const update = deliveryUpdate(role, d);
      if (!update) return [];
      const food = state.listings.find(l => l.id === d.selectedId);
      return [{ ...update, id: `${d.id}:${d.status}:${d.events.length}:${d.received}`, deliveryId: d.id, food: food?.name || "Food delivery", quantity: d.request.quantity, time: d.events.at(-1)?.time }];
    })
    .sort((a, b) => a.priority - b.priority || (b.time || "").localeCompare(a.time || ""))
    .slice(0, 2);
}

export function Notifications({ role }: { role: Role }) {
  const { state, readNotifications, markNotificationsRead } = useDemo();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const updates = notifications(state, role);
  const unread = updates.filter(n => !readNotifications.includes(n.id)).length;
  return <>
    <button type="button" className="notification-button" aria-label={`Open notifications${unread ? `, ${unread} unread` : ""}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Bell size={22} />
      {unread > 0 && <span className="notification-count" aria-hidden="true">{unread}</span>}
    </button>
    <dialog ref={dialog} className="notification-panel" aria-labelledby={titleId} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="notification-heading"><div><h2 id={titleId}>Notifications</h2><p>{unread ? `${unread} unread` : "You’re all caught up"}</p></div><button type="button" className="notification-button" aria-label="Close notifications" autoFocus onClick={() => dialog.current?.close()}><X size={22} /></button></div>
      {updates.length ? <>
        <p className="notification-summary">Your latest delivery updates</p>
        <ul className="notification-list">{updates.map(n => {
          const isUnread = !readNotifications.includes(n.id);
          return <li key={n.id}><Link className={`notification-item${isUnread ? " unread" : ""}`} href={`/${role}/delivery?id=${encodeURIComponent(n.deliveryId)}`} onClick={() => { markNotificationsRead([n.id]); dialog.current?.close(); }}>
            <span className="notification-item-status">{isUnread ? "Unread" : "Read"}{n.time && ` · ${n.time}`}</span>
            <strong>{n.title}</strong><span>{n.food} · {n.quantity} {n.quantity === 1 ? "pack" : "packs"}</span><p>{n.text}</p><span className="notification-link">View delivery <ArrowRight size={16} /></span>
          </Link></li>;
        })}</ul>
        <button type="button" className="button secondary notification-read" disabled={!unread} onClick={() => markNotificationsRead(updates.map(n => n.id))}><Check size={18} /> Mark all as read</button>
      </> : <p className="notification-empty">No delivery updates yet. Your reservations and handoffs will appear here.</p>}
    </dialog>
  </>;
}
