import type { Role } from "./accounts";
export const screens: Record<Role, string[]> = {
  donor: ["new", "edit", "offers", "deliveries", "delivery", "impact", "badges", "profile", "account", "activity"],
  volunteer: ["runs", "deliveries", "delivery", "impact", "badges", "profile", "account", "activity"],
  recipient: ["request", "food", "delivery", "impact", "profile", "account", "activity"],
};
