import type { Role } from "./accounts";
export const screens: Record<Role, string[]> = {
  donor: ["new", "offers", "deliveries", "impact", "account", "activity"],
  volunteer: ["runs", "impact", "account", "activity"],
  recipient: ["request", "food", "delivery", "impact", "account", "activity"],
};
