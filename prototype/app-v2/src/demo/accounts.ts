export const roles = ["donor", "volunteer", "recipient"] as const;
export type Role = (typeof roles)[number];
export type Account = {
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
            typeof a.digest === "string" &&
            /^[a-f0-9]{64}$/.test(a.digest),
        )
      : [];
  } catch {
    return [];
  }
}
