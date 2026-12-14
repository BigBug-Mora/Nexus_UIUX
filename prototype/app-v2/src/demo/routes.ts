import type { Role } from "./accounts";
export const screens: Record<Role, string[]> = {
  donor: ["new", "edit", "offers", "deliveries", "delivery", "impact", "account", "activity"],
  volunteer: ["runs", "deliveries", "delivery", "impact", "account", "activity"],
  recipient: ["request", "food", "delivery", "impact", "account", "activity"],
};
