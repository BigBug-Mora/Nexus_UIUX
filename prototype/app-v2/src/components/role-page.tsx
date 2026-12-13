"use client";
import { useDemo } from "@/demo/provider";
import { type Role } from "@/demo/accounts";
import { Shell, AccountPage } from "./shell";
import { Dashboard } from "./dashboards";
import { NewOffer, Offers } from "./donor";
import { Runs } from "./volunteer";
import { HouseholdRequest, Delivery } from "./recipient";
import { Impact, Activity } from "./impact";
const headings: Record<string, [string, string]> = {
  new: [
    "Share your surplus.",
    "A clear offer starts a direct donor-to-recipient handoff.",
  ],
  offers: [
    "My offers",
    "Follow your packs from pickup to recipient-confirmed receipt.",
  ],
  runs: [
    "Your direct delivery",
    "One donor, one recipient and a route that works for you.",
  ],
  request: [
    "Your household request",
    "Review suitability and choose the actual amount before reserving.",
  ],
  delivery: [
    "Your delivery update",
    "A private direct handoff. Your confirmation closes the loop.",
  ],
  impact: [
    "Small acts. Shared impact.",
    "Only recipient-confirmed receipt earns completion credit.",
  ],
  account: ["Your account", "Your place in the Colombo community."],
  activity: [
    "Evening activity",
    "Updates from this shared fictional direct-delivery scenario.",
  ],
};
export function RolePage({ role, screen }: { role: Role; screen: string }) {
  const { account } = useDemo();
  const [title, subtitle] =
    screen === "home"
      ? [
          `Hello, ${account?.name || "neighbour"}.`,
          role === "donor"
            ? "Share surplus directly with a recipient, through a volunteer."
            : role === "volunteer"
              ? "Connect one donor with one recipient, with care."
              : "Review your food, follow your delivery and confirm what you receive.",
        ]
      : headings[screen];
  let content: React.ReactNode = null;
  if (screen === "home") content = <Dashboard role={role} />;
  else if (screen === "account") content = <AccountPage role={role} />;
  else if (screen === "impact") content = <Impact role={role} />;
  else if (screen === "activity") content = <Activity />;
  else if (role === "donor")
    content = screen === "new" ? <NewOffer /> : <Offers />;
  else if (role === "volunteer") content = <Runs />;
  else content = screen === "request" ? <HouseholdRequest /> : <Delivery />;
  return (
    <Shell role={role} screen={screen} title={title} subtitle={subtitle}>
      {content}
    </Shell>
  );
}
