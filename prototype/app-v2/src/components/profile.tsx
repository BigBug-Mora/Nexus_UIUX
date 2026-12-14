"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LogOut, MapPin } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { type Role, type SavedPlace } from "@/demo/accounts";
import { roleDetails } from "./auth";
import { SavedPlacePicker } from "./saved-place-picker";

export function ProfilePage({ role }: { role: Role }) {
    const { account, updateProfile, logout } = useDemo();
    const router = useRouter();
    const [name, setName] = useState(account?.name || ""), [email, setEmail] = useState(account?.email || ""), [phone, setPhone] = useState(account?.phone || "");
    const [editing, setEditing] = useState<string | null>(null), [kind, setKind] = useState("Home"), [label, setLabel] = useState(""), [address, setAddress] = useState(""), [directions, setDirections] = useState(""), [isDefault, setDefault] = useState(false);
    const [removing, setRemoving] = useState<string | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState(""), [message, setMessage] = useState("");
    if (!account) return null;
    const places = account.savedPlaces || [];
    async function persistPlaces(next: SavedPlace[], success: string) {
        if (!account) return;
        setBusy(true); setError(""); setMessage("");
        try {
            const problem = await updateProfile({ name: account.name, email: account.email, phone: account.phone || "", savedPlaces: next });
            if (problem) { setError(problem); return false; }
            setMessage(success); return true;
        } catch { setError("Changes could not be saved. Please try again."); return false; }
        finally { setBusy(false); }
    }
    function editPlace(place?: SavedPlace) {
        setEditing(place?.id || ""); setKind(place && !["Home", "Work"].includes(place.label) ? "Custom" : place?.label || "Home"); setLabel(place?.label || ""); setAddress(place?.address || ""); setDirections(place?.directions || ""); setDefault(place?.isDefault || places.length === 0); setRemoving(null); setError(""); setMessage("");
    }
    return <div className="narrow-content profile-content">
      <section className="card profile-card"><span className="large-avatar">{account.name.slice(0, 1).toUpperCase()}</span><h2>{account.name}</h2><p>{account.email}</p><span className="tag">{roleDetails[role].title}</span></section>
      {error && <p className="alert error" role="alert">{error}</p>}{message && <p className="alert" role="status">{message}</p>}
      <form className="card form-card" onSubmit={async e => {
        e.preventDefault(); setBusy(true); setError(""); setMessage("");
        try { const problem = await updateProfile({ name, email, phone, savedPlaces: places }); if (problem) setError(problem); else { setName(name.trim()); setEmail(email.trim().toLowerCase()); setPhone(phone.trim()); setMessage("Profile saved."); } }
        catch { setError("Changes could not be saved. Please try again."); } finally { setBusy(false); }
      }}><h2>Personal details</h2><label>{role === "donor" ? "Name or organisation" : "Name"}<input autoComplete="name" value={name} onChange={e => setName(e.target.value)} maxLength={50} required disabled={busy}/></label>
        <label>Email address<input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={254} required disabled={busy}/></label><p className="field-hint">Use this email to sign in.</p>
        <label>Phone number <span className="optional">Optional</span><input type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+94 77 123 4567" maxLength={30} disabled={busy}/></label>
        <button className="button primary" disabled={busy}>{busy ? "Saving…" : "Save details"}</button>
      </form>
      <section className="card"><div className="card-heading"><h2>Saved places</h2><MapPin size={21} aria-hidden="true"/></div><p>Keep Home, Work and other favourite locations here. Choose one as your default.</p>
        {!places.length && <p className="fine-print">No saved places yet.</p>}
        <div className="saved-places">{places.map(place => <article className="saved-place" key={place.id}><div><h3>{place.label}{place.isDefault && <span className="tag">Default</span>}</h3><p>{place.address}</p>{place.directions && <p className="fine-print">{place.directions}</p>}</div><div className="offer-actions"><button type="button" className="button secondary" disabled={busy} onClick={() => editPlace(place)} aria-label={"Edit " + place.label}>Edit</button>{!place.isDefault && <button type="button" className="button text" disabled={busy} onClick={() => persistPlaces(places.map(p => ({ ...p, isDefault: p.id === place.id })), "Default place updated.")}>Set as default</button>}<button type="button" className="button text danger" disabled={busy} onClick={() => { setRemoving(place.id); setEditing(null); }} aria-label={"Remove " + place.label}>Remove</button></div>
          {removing === place.id && <div className="reservation-note"><p>Remove {place.label} from saved places? Existing delivery addresses stay unchanged.</p><div className="offer-actions"><button type="button" className="button secondary" disabled={busy} onClick={async () => { if (await persistPlaces(places.filter(p => p.id !== place.id), "Place removed.")) setRemoving(null); }}>Remove place</button><button type="button" className="button text" disabled={busy} onClick={() => setRemoving(null)}>Keep place</button></div></div>}
        </article>)}</div>
        {editing === null && <button type="button" className="button secondary" disabled={busy || places.length >= 10} onClick={() => editPlace()}>Add a place</button>}
        {places.length >= 10 && <p className="fine-print">You can save up to 10 places.</p>}
        {editing !== null && <form className="place-form" onSubmit={async e => { e.preventDefault(); const next: SavedPlace = { id: editing || (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : "place-" + Date.now().toString(36) + Math.random().toString(36).slice(2)), label: kind === "Custom" ? label.trim() : kind, address: address.trim(), directions: directions.trim(), isDefault }; const updated = [...places.filter(p => p.id !== editing).map(p => isDefault ? { ...p, isDefault: false } : p), next]; if (await persistPlaces(updated, "Place saved.")) setEditing(null); }}><h3>{editing ? "Edit place" : "Add a place"}</h3>
          <label>Place type<select value={kind} onChange={e => setKind(e.target.value)} disabled={busy}><option>Home</option><option>Work</option><option>Custom</option></select></label>
          {kind === "Custom" && <label>Place name<input value={label} onChange={e => setLabel(e.target.value)} placeholder="e.g. My sister’s house" maxLength={50} required disabled={busy}/></label>}
          <SavedPlacePicker address={address} directions={directions} allowSave={false} onSelect={place => { setAddress(place?.address || ""); setDirections(place?.directions || ""); }}/>
          <label>Address or meeting place<textarea autoComplete="street-address" rows={2} value={address} onChange={e => setAddress(e.target.value)} maxLength={200} required disabled={busy}/></label>
          <label>Directions <span className="optional">Optional</span><textarea rows={2} value={directions} onChange={e => setDirections(e.target.value)} placeholder="Entrance, floor or landmark" maxLength={300} disabled={busy}/></label>
          <label className="checkbox-label"><input type="checkbox" checked={isDefault} onChange={e => setDefault(e.target.checked)} disabled={busy}/>Use as my default place</label>
          <div className="offer-actions"><button className="button primary" disabled={busy}>Save place</button><button type="button" className="button secondary" disabled={busy} onClick={() => setEditing(null)}>Cancel</button></div>
        </form>}
      </section>
      <section className="card"><h2>Your activity</h2><Link className="setting-row" href={"/" + role + "/activity"}><div><strong>Delivery activity</strong><small>Review updates and timestamps</small></div><ArrowRight size={18}/></Link><Link className="setting-row" href={"/" + role + "/impact"}><div><strong>Community impact</strong><small>Received food and completed handoffs</small></div><ArrowRight size={18}/></Link><div className="setting-row"><div><strong>Language</strong><small>English</small></div></div></section>
      <button className="button text" onClick={() => { logout(); router.push("/login"); }}><LogOut size={17}/>Sign out</button>
    </div>;
}
