"use client";
import { type Role } from "@/demo/accounts";
import { Shell } from "./shell";
import { ProfilePage } from "./profile";
import { Dashboard } from "./dashboards";
import { NewOffer, Offers, DonorDeliveries, DonorDeliveryDetails } from "./donor";
import { Runs, VolunteerDeliveries, VolunteerDeliveryDetails } from "./volunteer";
import { Browse, FoodDetails, Delivery, DeliveryDetails } from "./recipient";
import { Impact, Activity } from "./impact";
import { Badges } from "./badges";
import { RecipientChat } from "./recipient-chat";
const headings: Record<string, [
    string,
    string
]> = {
    new: ["Share food", "Add the details a recipient needs to choose."],
    edit: ["Edit offer", "Correct food and pickup details before anyone reserves."],
    offers: ["Published offers", "Manage the food you’ve shared and its availability."],
    deliveries: ["Your deliveries", "Manage pickup checks and follow each handoff to receipt."],
    runs: ["Find your next delivery", "A little of your time. A meaningful handoff."],
    request: ["Available food", "Choose food and the quantity that work for you."],
    chat: ["Find food with Food Relay", "Tell us what works for you."],
    food: ["Food details", "Review the food, then choose your quantity and delivery location."],
    delivery: ["My deliveries", "Follow your food from reservation to receipt."],
    impact: ["Your achievements", "The difference you make, one handoff at a time."],
    badges: ["Your badges", "Every level celebrates the care you give."],
    account: ["Your profile", "Your details, saved places and activity."],
    profile: ["Your profile", "Your details, saved places and activity."],
    activity: ["Your activity", "Offers, reservations, pickups and deliveries."],
};
export function RolePage({ role, screen, listingId }: {
    role: Role;
    screen: string;
    listingId?: string;
}) {
    const [title, subtitle] = screen === "home" ? role === "recipient" ? ["Food available near you", "Choose what works for your household."] : role === "donor" ? ["Published offers", "Manage the food you’ve shared and its availability."] : ["Find your next delivery", "A little of your time. A meaningful handoff."] : role === "donor" && screen === "delivery" ? ["Delivery details", "Pickup information and the next step for this handoff."] : role === "recipient" && screen === "delivery" && listingId !== undefined ? ["Delivery details", "Follow this reservation from pickup to receipt."] : role === "volunteer" && screen === "delivery" ? ["Delivery details", "Review this delivery and focus on your next stop."] : role === "volunteer" && screen === "deliveries" ? ["My deliveries", "Your active deliveries and past handoffs."] : role === "recipient" && screen === "impact" ? ["Your shared impact", "Recipient-confirmed food and completed handoffs."] : headings[screen];
    let content: React.ReactNode = null;
    if (screen === "home")
        content = <Dashboard role={role}/>;
    else if (screen === "account" || screen === "profile")
        content = <ProfilePage role={role}/>;
    else if (screen === "impact")
        content = <Impact role={role}/>;
    else if (screen === "badges" && role !== "recipient")
        content = <Badges role={role}/>;
    else if (screen === "activity")
        content = <Activity />;
    else if (role === "donor")
        content = screen === "new" ? <NewOffer /> : screen === "edit" ? <NewOffer key={listingId || "missing"} listingId={listingId || ""} /> : screen === "deliveries" ? <DonorDeliveries /> : screen === "delivery" ? <DonorDeliveryDetails key={listingId} deliveryId={listingId} /> : <Offers />;
    else if (role === "volunteer")
        content = screen === "delivery" ? <VolunteerDeliveryDetails key={listingId} deliveryId={listingId}/> : screen === "deliveries" ? <VolunteerDeliveries/> : <Runs />;
    else
        content = screen === "chat" ? <RecipientChat /> : screen === "food" ? <FoodDetails key={listingId} listingId={listingId}/> : screen === "request" ? <Browse /> : listingId !== undefined ? <DeliveryDetails key={listingId} deliveryId={listingId}/> : <Delivery />;
    return <Shell role={role} screen={screen} title={title} subtitle={subtitle} deliveryId={listingId}>{content}</Shell>;
}
