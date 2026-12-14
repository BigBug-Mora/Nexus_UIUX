import type { Role } from "./accounts";

export type BadgeRole = Exclude<Role, "recipient">;
export type Badge = { name: string; target: number; description: string };
export const pointsPerHandoff = 20;
export const roleBadges: Record<BadgeRole, Badge[]> = {
  donor: [
    { name: "First share", target: 1, description: "Share food that reaches its first confirmed receipt." },
    { name: "Table setter", target: 5, description: "Help food reach someone's table through five confirmed handoffs." },
    { name: "Generous heart", target: 10, description: "Make ten food-sharing handoffs count, with receipt confirmed each time." },
    { name: "Sharing champion", target: 25, description: "Build a lasting habit of care through 25 confirmed food-sharing handoffs." },
  ],
  volunteer: [
    { name: "First delivery", target: 1, description: "Complete your first delivery with recipient-confirmed receipt." },
    { name: "Helping hand", target: 5, description: "Give your time to five deliveries that recipients confirm receiving." },
    { name: "Relay regular", target: 10, description: "Bring ten deliveries all the way to confirmed receipt." },
    { name: "Relay champion", target: 25, description: "Turn your time into lasting care through 25 recipient-confirmed deliveries." },
  ],
};

export function badgeProgress(role: BadgeRole, handoffs: number) {
  const badges = roleBadges[role];
  return {
    points: handoffs * pointsPerHandoff,
    current: [...badges].reverse().find(b => handoffs >= b.target),
    next: badges.find(b => handoffs < b.target),
  };
}
