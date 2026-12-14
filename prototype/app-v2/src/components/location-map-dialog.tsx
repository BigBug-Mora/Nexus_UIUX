"use client";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MapPin, X } from "lucide-react";
import { useDemo } from "@/demo/provider";

type Place = { address: string; directions: string };
const nearbyPlaces: Place[] = [
  { address: "Library forecourt, Maradana", directions: "Beside the noticeboard" },
  { address: "Station public forecourt, Maradana", directions: "Beside the public information board" },
  { address: "Front counter, Pettah neighbourhood bakery, Pettah", directions: "Meet at the front counter" },
];

export function LocationMapDialog({ address, directions = "", mode = "map", onClose, onConfirm }: Place & { mode?: "map" | "current" | "preview"; onClose: () => void; onConfirm?: (place: Place) => void }) {
  const { account } = useDemo();
  const [draft, setDraft] = useState(address), [notes, setNotes] = useState(directions), [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null), id = useId();
  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.showModal();
    return () => trigger?.focus();
  }, []);
  const choices = [...(account?.savedPlaces || []).map(p => ({ address: p.address, directions: p.directions })), ...nearbyPlaces].filter((p, i, all) => all.findIndex(a => a.address === p.address) === i);
  const results = choices.filter(p => p.address.toLowerCase().includes(query.toLowerCase().trim()));
  const readOnly = mode === "preview";
  return createPortal(<dialog ref={dialog} className="location-dialog" aria-labelledby={id} onCancel={onClose} onKeyDown={e => { if (e.key === "Enter" && e.target instanceof HTMLInputElement) e.preventDefault(); }}>
    <div className="location-dialog-heading"><h2 id={id}>{readOnly ? "Location details" : mode === "current" ? "Confirm where you are" : "Choose a location"}</h2><button type="button" className="location-close" aria-label="Close location picker" onClick={onClose}><X size={20}/></button></div>
    {!readOnly && <p>{mode === "current" ? "Choose the place you’re at, then confirm the address." : "Select a place or enter an address below."}</p>}
    <div className="location-map-scene" aria-label="Illustrative Colombo location map">
      <svg viewBox="0 0 500 240" preserveAspectRatio="none" aria-hidden="true"><rect width="500" height="240" fill="#e6ecde"/><path d="M0 0H65L100 85L55 150L80 240H0Z" fill="#bfd7d2"/><path d="M130 20H230V90H130ZM320 155H420V240H320" fill="#d0dcbd"/><g stroke="#fdf9f3" strokeWidth="18" fill="none"><path d="M100 0L155 240M285 0L250 240M420 0L465 240M50 70L500 95M60 195L500 170"/></g><g fill="#53604f" fontSize="13" fontFamily="Arial"><text x="110" y="35">PETTAH</text><text x="305" y="217">MARADANA</text></g></svg>
      {!readOnly && nearbyPlaces.map((place, i) => <button key={place.address} type="button" className={draft === place.address ? "location-map-pin selected" : "location-map-pin"} style={{ left: [68, 80, 30][i] + "%", top: [42, 65, 45][i] + "%" }} aria-label={`Select ${place.address}`} aria-pressed={draft === place.address} onClick={() => { setDraft(place.address); setNotes(place.directions); }}><MapPin size={23} aria-hidden="true"/></button>)}
      {(readOnly || (draft && !nearbyPlaces.some(p => p.address === draft))) && <span className="location-map-pin location-map-custom" aria-hidden="true"><MapPin size={24}/></span>}
      <span className="location-map-caption">Illustrative map</span>
    </div>
    {readOnly ? <><h3>{address}</h3>{directions && <p>{directions}</p>}<button type="button" className="button primary" onClick={onClose}>Done</button></> : <>
      <label>Find a saved place or meeting point<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search locations"/></label>
      <div className="location-search-results">{results.map(place => <button type="button" key={place.address} className={draft === place.address ? "location-result selected" : "location-result"} aria-pressed={draft === place.address} onClick={() => { setDraft(place.address); setNotes(place.directions); }}><MapPin size={18} aria-hidden="true"/><span>{place.address}</span></button>)}{!results.length && <p className="field-hint">No matching saved place or meeting point. Enter your address below.</p>}</div>
      <label>Address or meeting place<input value={draft} onChange={e => { setDraft(e.target.value); setNotes(""); }} maxLength={200} placeholder="Enter the address you want to use"/></label>
      <label>Directions <span className="optional">Optional</span><textarea rows={2} value={notes} maxLength={300} onChange={e => setNotes(e.target.value)} placeholder="Entrance, floor or nearby landmark"/></label>
      <div className="location-methods"><button type="button" className="button primary" disabled={!draft.trim()} onClick={() => onConfirm?.({ address: draft.trim(), directions: notes.trim() })}>Confirm location</button><button type="button" className="button secondary" onClick={onClose}>Cancel</button></div>
    </>}
  </dialog>, document.body);
}

export function OpenInMaps({ address, directions = "" }: Place) {
  const [open, setOpen] = useState(false);
  return <><button type="button" className="button secondary" onClick={() => setOpen(true)}><MapPin size={18} aria-hidden="true"/>Open in Maps</button>{open && <LocationMapDialog address={address} directions={directions} mode="preview" onClose={() => setOpen(false)}/>}</>;
}
