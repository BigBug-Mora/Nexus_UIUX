import type { Role } from "./accounts";
export const screens: Record<Role, string[]> = {
  donor: ["new", "offers", "impact", "account", "activity"],
  volunteer: ["runs", "impact", "account", "activity"],
  recipient: ["request", "delivery", "impact", "account", "activity"],
};
