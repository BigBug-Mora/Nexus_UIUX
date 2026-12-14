"use client";
import Link from "next/link";
import { useDemo } from "@/demo/provider";
import { type SavedPlace } from "@/demo/accounts";
export function SavedPlacePicker({ address, directions, onSelect }: { address: string; directions?: string; onSelect: (place: SavedPlace | null) => void }) {
    const { account } = useDemo();
    const places = account?.savedPlaces || [];
    if (!places.length) return null;
    return <div><label>Saved places<select value={places.find(p => (p.address === address || (directions === undefined && address === p.address + (p.directions ? " · " + p.directions : ""))) && (directions === undefined || p.directions === directions))?.id || ""} onChange={e => onSelect(places.find(p => p.id === e.target.value) || null)}><option value="">Enter another location</option>{places.map(p => <option key={p.id} value={p.id}>{p.label}{p.isDefault ? " · Default" : ""} — {p.address}</option>)}</select></label><Link className="card-link" href={"/" + account!.role + "/profile"}>Manage saved places</Link></div>;
}
