export const roles = ["donor", "volunteer", "recipient"] as const;
export type Role = (typeof roles)[number];
export type SavedPlace = { id: string; label: string; address: string; directions: string; isDefault: boolean };
export type ProfileDetails = { name: string; email: string; phone: string; savedPlaces: SavedPlace[] };
export type Account = {
  phone?: string;
  savedPlaces?: SavedPlace[];
  originalDemoEmail?: string;
  activityKey?: string;
  name: string;
  email: string;
  role: Role;
  digest?: string;
};
export const demoAccounts: Account[] = [
  { name: "Pettah Bakery", email: "donor@foodrelay.demo", role: "donor" },
  { name: "Nimali", email: "volunteer@foodrelay.demo", role: "volunteer" },
  {
    name: "Recipient",
    email: "recipient@foodrelay.demo",
    role: "recipient",
  },
];
export const demoPassword = "Relay123!";
export const isRole = (value: unknown): value is Role =>
  roles.includes(value as Role);
export const isEmail = (value: unknown): value is string =>
  typeof value === "string" &&
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*$/i.test(value);
export async function passwordDigest(password: string) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(password),
  );
  return Array.from(new Uint8Array(bytes))
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");
}
export function mergedAccounts(custom: Account[]) {
  return [...demoAccounts.filter(d => !custom.some(a => a.originalDemoEmail === d.email)), ...custom];
}
export function profileError(details: ProfileDetails): string | null {
  if (typeof details.name !== "string" || typeof details.email !== "string" || typeof details.phone !== "string") return "Enter valid contact details.";
  if (!details.name.trim() || details.name.trim().length > 50) return "Enter a name of 1–50 characters.";
  if (!isEmail(details.email.trim()) || details.email.trim().length > 254) return "Enter a valid email address.";
  if (details.phone.trim() && !/^\+?\d{7,15}$/.test(details.phone.replace(/[ ()-]/g, ""))) return "Enter a phone number with 7–15 digits, including country code if needed.";
  if (!Array.isArray(details.savedPlaces) || details.savedPlaces.length > 10 || details.savedPlaces.some(p => !p || typeof p.id !== "string" || !p.id || typeof p.label !== "string" || !p.label.trim() || p.label.length > 50 || typeof p.address !== "string" || !p.address.trim() || p.address.length > 200 || typeof p.directions !== "string" || p.directions.length > 300 || typeof p.isDefault !== "boolean")) return "Complete each saved place with a name and address (up to 10 places).";
  if (new Set(details.savedPlaces.map(p => p.id)).size !== details.savedPlaces.length || details.savedPlaces.filter(p => p.isDefault).length > 1) return "Choose only one default place.";
  for (const label of ["Home", "Work"]) if (details.savedPlaces.filter(p => p.label.toLowerCase() === label.toLowerCase()).length > 1) return "You already have a " + label + " location. Edit it instead.";
  return null;
}
export function restoreAccounts(raw: string | null): Account[] {
  try {
    const data = JSON.parse(raw || "[]");
    return Array.isArray(data)
      ? data.filter(
          (a: Account) =>
            a &&
            isRole(a.role) &&
            typeof a.name === "string" &&
            isEmail(a.email) &&
            (a.activityKey === undefined || (typeof a.activityKey === "string" && a.activityKey.length > 0 && a.activityKey.length <= 254)) &&
            (a.originalDemoEmail === undefined || demoAccounts.some(d => d.email === a.originalDemoEmail && d.role === a.role)) &&
            !profileError({ name: a.name, email: a.email, phone: a.phone ?? "", savedPlaces: a.savedPlaces ?? [] }) &&
            typeof a.digest === "string" &&
            /^[a-f0-9]{64}$/.test(a.digest),
        )
      : [];
  } catch {
    return [];
  }
}

export const achievementOwner = (account: Account) => account.activityKey || account.originalDemoEmail || account.email;
