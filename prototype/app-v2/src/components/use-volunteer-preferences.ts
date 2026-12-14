"use client";
import { useSyncExternalStore } from "react";
import { useDemo } from "@/demo/provider";
import { defaultPreferences, validPreferences, type DeliveryPreferences } from "@/demo/volunteer-planning";

const eventName = "food-relay-volunteer-preferences";
function subscribe(callback: () => void) {
    window.addEventListener(eventName, callback);
    window.addEventListener("storage", callback);
    return () => { window.removeEventListener(eventName, callback); window.removeEventListener("storage", callback); };
}
const memory = new Map<string, string>();
export function useVolunteerPreferences() {
    const { account } = useDemo();
    const owner = account?.originalDemoEmail || account?.email || "guest";
    const key = `food-relay-volunteer-preferences-v1:${owner}`;
    const raw = useSyncExternalStore(subscribe, () => {
        try { return localStorage.getItem(key) || memory.get(key) || null; } catch { return memory.get(key) || null; }
    }, () => null);
    let preferences = defaultPreferences;
    try { const parsed = JSON.parse(raw || "null"); if (validPreferences(parsed)) preferences = parsed; } catch { /* Use safe defaults. */ }
    return { preferences, savePreferences: (value: DeliveryPreferences) => {
        if (!validPreferences(value)) return;
        const serialized = JSON.stringify(value);
        memory.set(key, serialized);
        try { localStorage.setItem(key, serialized); } catch { /* Retain preferences for this page session. */ }
        window.dispatchEvent(new Event(eventName));
    } };
}
