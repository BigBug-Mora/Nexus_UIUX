"use client";
import Link from "next/link";
import { useId, useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { BookmarkPlus, Check, Home, LocateFixed, Map, MapPin, X } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { type SavedPlace } from "@/demo/accounts";
import { LocationMapDialog } from "./location-map-dialog";

export function SavedPlacePicker({ address, directions, onSelect, allowSave = true }: { address: string; directions?: string; onSelect: (place: SavedPlace | null) => void; allowSave?: boolean }) {
  const { account, updateProfile } = useDemo();
  const places = account?.savedPlaces || [];
  const selected = places.find(p => (p.address === address || (directions === undefined && address === p.address + (p.directions ? " · " + p.directions : ""))) && (directions === undefined || p.directions === directions));
  const [mapMode, setMapMode] = useState<"map" | "current" | null>(null);
  const [saving, setSaving] = useState(false), [busy, setBusy] = useState(false), [kind, setKind] = useState("Home"), [label, setLabel] = useState(""), [isDefault, setDefault] = useState(false), [error, setError] = useState(""), [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    if (!saving) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.showModal();
    return () => trigger?.focus();
  }, [saving]);
  async function save() {
    if (!account || busy) return;
    setBusy(true); setError("");
    const place: SavedPlace = { id: typeof crypto.randomUUID === "function" ? crypto.randomUUID() : "place-" + Date.now().toString(36) + Math.random().toString(36).slice(2), label: kind === "Custom" ? label.trim() : kind, address: address.trim(), directions: directions?.trim() || "", isDefault: isDefault || !places.length };
    try {
      const problem = await updateProfile({ name: account.name, email: account.email, phone: account.phone || "", savedPlaces: [...places.map(p => place.isDefault ? { ...p, isDefault: false } : p), place] });
      if (problem) { setError(problem); return; }
      onSelect(place); setSaving(false); setMessage(place.label + " saved. Choose it here next time.");
    } catch { setError("Could not save this place. Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="location-picker">
    {!!places.length && <fieldset className="saved-location-options"><legend>Saved places</legend><div className="saved-location-grid">{places.map(place => <button key={place.id} type="button" className={selected?.id === place.id ? "saved-location selected" : "saved-location"} aria-pressed={selected?.id === place.id} onClick={() => { onSelect(place); setMessage(""); }}>
      {place.label === "Home" ? <Home size={19} aria-hidden="true"/> : <MapPin size={19} aria-hidden="true"/>}<span><strong>{place.label}{place.isDefault ? " · Default" : ""}</strong><small>{place.address}</small></span>{selected?.id === place.id && <Check size={18} aria-hidden="true"/>}
    </button>)}</div></fieldset>}
    <div className="location-methods"><button type="button" className="button secondary" onClick={() => setMapMode("current")}><LocateFixed size={18} aria-hidden="true"/>Use my current location</button><button type="button" className="button secondary" onClick={() => setMapMode("map")}><Map size={18} aria-hidden="true"/>Choose on map</button></div>
    <div className="location-save-actions">{allowSave && account && <button type="button" className="button text" disabled={!address.trim() || !!selected || places.length >= 10} onClick={() => { setKind(!places.some(p => p.label === "Home") ? "Home" : !places.some(p => p.label === "Work") ? "Work" : "Custom"); setLabel(""); setDefault(!places.length); setError(""); setSaving(true); }}><BookmarkPlus size={18} aria-hidden="true"/>{selected ? "Saved place selected" : "Save this place"}</button>}{account && allowSave && <Link className="card-link" href={`/${account.role}/profile`}>Manage saved places</Link>}</div>
    {places.length >= 10 && allowSave && <p className="field-hint">You have 10 saved places. Manage them in Profile to add another.</p>}
    {message && <p className="field-hint" role="status">{message}</p>}
    {mapMode && <LocationMapDialog address={address} directions={directions || ""} mode={mapMode} onClose={() => setMapMode(null)} onConfirm={place => { onSelect({ ...place, id: "", label: "", isDefault: false }); setMessage(""); setMapMode(null); }}/>}
    {saving && createPortal(<dialog ref={dialog} className="location-dialog" aria-labelledby={id} onCancel={e => { if (busy) e.preventDefault(); else setSaving(false); }} onKeyDown={e => { if (e.key === "Enter" && e.target instanceof HTMLInputElement) { e.preventDefault(); void save(); } }}>
      <div className="location-dialog-heading"><h2 id={id}>Save this place</h2><button type="button" className="location-close" aria-label="Close save place" disabled={busy} onClick={() => setSaving(false)}><X size={20}/></button></div>
      <p>{address}</p><label>Save as<select value={kind} onChange={e => setKind(e.target.value)} disabled={busy}><option disabled={places.some(p => p.label === "Home")}>Home</option><option disabled={places.some(p => p.label === "Work")}>Work</option><option>Custom</option></select></label>
      {kind === "Custom" && <label>Place name<input value={label} maxLength={50} onChange={e => setLabel(e.target.value)} placeholder="e.g. My sister’s house" disabled={busy}/></label>}
      <label className="checkbox-label"><input type="checkbox" checked={isDefault} disabled={busy} onChange={e => setDefault(e.target.checked)}/>Use as my default place</label>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="location-methods"><button type="button" className="button primary" disabled={busy} onClick={() => void save()}>{busy ? "Saving…" : "Save place"}</button><button type="button" className="button secondary" disabled={busy} onClick={() => setSaving(false)}>Cancel</button></div>
    </dialog>, document.body)}
  </div>;
}
