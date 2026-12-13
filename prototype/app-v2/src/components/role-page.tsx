"use client";
import { type Role } from "@/demo/accounts";
import { Shell, AccountPage } from "./shell";
import { Dashboard } from "./dashboards";
import { NewOffer, Offers, DonorDeliveries, DonorDeliveryDetails } from "./donor";
import { Runs } from "./volunteer";
import { Browse, FoodDetails, Delivery } from "./recipient";
import { Impact, Activity } from "./impact";
const headings: Record<string, [
    string,
    string
]> = {
    new: ["Share food", "Add the details a recipient needs to choose."],
    edit: ["Edit offer", "Correct food and pickup details before anyone reserves."],
    offers: ["Published offers", "Manage the food you’ve shared and its availability."],
    deliveries: ["Your deliveries", "Manage pickup checks and follow each handoff to receipt."],
    runs: ["Your deliveries", "Choose a delivery that fits your time and carrying capacity."],
    request: ["Available food", "Choose food and the quantity that work for you."],
    food: ["Food details", "Review the food, then choose your quantity and public handoff."],
    delivery: ["My deliveries", "Follow your food from reservation to receipt."],
    impact: ["Your shared impact", "Recipient-confirmed food and completed handoffs."],
    account: ["Your account", "Manage your details and review your activity."],
    activity: ["Your activity", "Offers, reservations, pickups and deliveries."],
};
export function RolePage({ role, screen, listingId }: {
    role: Role;
    screen: string;
    listingId?: string;
}) {
    const [title, subtitle] = screen === "home" ? role === "recipient" ? ["Food available near you", "Choose what works for your household."] : role === "donor" ? ["Published offers", "Manage the food you’ve shared and its availability."] : ["Your deliveries", "Choose a delivery that fits your time and carrying capacity."] : role === "donor" && screen === "delivery" ? ["Delivery details", "Pickup information and the next step for this handoff."] : headings[screen];
    let content: React.ReactNode = null;
    if (screen === "home")
        content = <Dashboard role={role}/>;
    else if (screen === "account")
        content = <AccountPage role={role}/>;
    else if (screen === "impact")
        content = <Impact role={role}/>;
    else if (screen === "activity")
        content = <Activity />;
    else if (role === "donor")
        content = screen === "new" ? <NewOffer /> : screen === "edit" ? <NewOffer key={listingId || "missing"} listingId={listingId || ""} /> : screen === "deliveries" ? <DonorDeliveries /> : screen === "delivery" ? <DonorDeliveryDetails key={listingId} deliveryId={listingId} /> : <Offers />;
    else if (role === "volunteer")
        content = <Runs />;
    else
        content = screen === "food" ? <FoodDetails key={listingId} listingId={listingId}/> : screen === "request" ? <Browse /> : <Delivery />;
    return <Shell role={role} screen={screen} title={title} subtitle={subtitle}>{content}</Shell>;
}
