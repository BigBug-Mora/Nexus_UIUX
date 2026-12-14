import { time, totals, type Listing, type State } from "./model";

export type ReplyKind = "clarify" | "rice-match" | "ingredients" | "alternatives" | "quantity" | "delivery" | "reserve" | "vegan" | "allergens" | "help";
export type ChatMessage = { id: string; role: "recipient" | "assistant"; text?: string; reply?: ReplyKind; foodId?: string };
export function foodAvailable(s: State, food?: Listing) {
    return !!food && !food.closed && food.pickupEnd > s.now && totals(s, food.id).remaining > 0;
}
export function initialConversation(): ChatMessage[] {
    return [
        { role: "recipient", text: "I’m looking for dinner for three people. We’re vegetarian." },
        { role: "assistant", reply: "clarify" },
        { role: "recipient", text: "Something ready to eat. Eggs and dairy are okay." },
        { role: "assistant", reply: "rice-match", foodId: "rice" },
        { role: "recipient", text: "What else is in the rice?" },
        { role: "assistant", reply: "ingredients", foodId: "rice" },
        { role: "recipient", text: "Are there any other vegetarian options?" },
        { role: "assistant", reply: "alternatives", foodId: "produce" },
        { role: "recipient", text: "I can’t cook tonight, so the rice sounds better. Can I choose three packs?" },
        { role: "assistant", reply: "quantity", foodId: "rice" },
        { role: "recipient", text: "Can I have them delivered to my home?" },
        { role: "assistant", reply: "delivery" },
        { role: "recipient", text: "Okay, I’d like to reserve the rice." },
        { role: "assistant", reply: "reserve", foodId: "rice" },
    ].map((m, i) => ({ ...m, id: `conversation-${i}` })) as ChatMessage[];
}
export function replyText(message: ChatMessage, s: State): string {
    if (message.text) return message.text;
    const food = s.listings.find(l => l.id === (message.foodId || "rice"));
    const rice = s.listings.find(l => l.id === "rice");
    const available = foodAvailable(s, food), remaining = food ? totals(s, food.id).remaining : 0;
    switch (message.reply) {
        case "clarify": return "Would you prefer something ready to eat, or do you have somewhere to cook?";
        case "rice-match": return foodAvailable(s, rice)
            ? `The vegetable rice packs match those preferences. The donor lists one individual portion per pack, and ${totals(s, "rice").remaining} packs are currently available.`
            : "The vegetable rice listing is not available now. I can show the other published vegetarian options, though some need cooking.";
        case "ingredients": return food ? `The donor’s ingredient information for ${food.name.toLowerCase()}: ${food.ingredients} You can review the full food and storage details before reserving.` : "That listing is no longer in the catalogue. Browse current food to choose another option.";
        case "alternatives": return "Here are the other currently available vegetarian options. Vegetable packs need cooking, so they don’t meet your ready-to-eat preference. Pack contents are shown on each card; a pack is not automatically one serving.";
        case "quantity": return available
            ? remaining >= 3 ? `Yes—${remaining} packs are currently available. You can select three on the food details page. They aren’t held for you until you complete the reservation.` : `Only ${remaining} ${remaining === 1 ? "pack is" : "packs are"} available now. You can choose that amount if it is useful, or look at other food. I won’t reduce your selection automatically.`
            : "That food is no longer available to reserve. You can browse the current alternatives instead.";
        case "delivery": return "You can enter your home address or choose a saved place when reserving. Delivery remains pending until the donor confirms the food is ready and a volunteer accepts. Your estimated arrival appears after volunteer assignment.";
        case "reserve": return available
            ? `Open ${food!.name.toLowerCase()} below, check the details, choose your quantity and delivery location, then review your reservation. Availability is checked again before you reserve.`
            : "That listing is no longer available. Nothing has been reserved through this chat. Browse current food or ask for another option.";
        case "vegan": return "These available listings are labelled vegan by their donors. Review the ingredients and storage details on each card. Vegetable packs need cooking; pack sizes do not establish how many people they will feed.";
        case "allergens": return "I can show the donor’s ingredient and allergen information, but I can’t confirm that food is safe for an allergy. Missing cross-contact information stays unknown. Open the food details before deciding.";
        default: return "I can help you explore the published food, compare vegetarian or vegan options, check donor ingredient details, and explain how to reserve. Try one of the questions below, or tell me which food you want to see.";
    }
}
export function messageFoods(message: ChatMessage, s: State): Listing[] {
    if (message.reply === "alternatives" || message.reply === "vegan")
        return s.listings.filter(l => foodAvailable(s, l) && (message.reply === "vegan" ? l.dietary === "Vegan" : l.id !== "rice" && ["Vegan", "Vegetarian"].includes(l.dietary)));
    if (["rice-match", "reserve", "allergens"].includes(message.reply || "")) {
        const food = s.listings.find(l => l.id === (message.foodId || "rice"));
        return food ? [food] : [];
    }
    return [];
}
export function makeReply(text: string, history: ChatMessage[]): Omit<ChatMessage, "id"> {
    const value = text.toLowerCase();
    const lastFood = [...history].reverse().find(m => m.foodId)?.foodId || "rice";
    const foodId = /vegetable packs|mixed vegetables|produce/.test(value) ? "produce" : /rice/.test(value) ? "rice" : lastFood;
    if (/allerg|cross.contact|safe to eat/.test(value)) return { role: "assistant", reply: "allergens", foodId };
    if (/ingredient|what.*in |contain/.test(value)) return { role: "assistant", reply: "ingredients", foodId };
    if (/deliver|home|address|arriv/.test(value)) return { role: "assistant", reply: "delivery" };
    if (/vegan/.test(value) && !/not vegan|don.t want vegan|no vegan/.test(value)) return { role: "assistant", reply: "vegan" };
    if (/another|other|alternative/.test(value)) return { role: "assistant", reply: "alternatives" };
    if (/how many|three|3 packs|quantity/.test(value)) return { role: "assistant", reply: "quantity", foodId };
    if (/reserv|order|choose|show.*rice|view.*rice/.test(value)) return { role: "assistant", reply: "reserve", foodId };
    if (/rice|ready.to.eat|vegetarian/.test(value)) return { role: "assistant", reply: "rice-match", foodId: "rice" };
    return { role: "assistant", reply: "help" };
}
export function recommendationReason(food: Listing): string {
    if (food.id === "rice") return "A prepared meal, labelled vegetarian, with one individual portion per pack.";
    if (food.category === "Produce") return "A vegetable option if you can cook. The donor does not specify a number of servings.";
    if (food.category === "Bakery") return "A bakery option. Check the pack contents to decide how much works for you.";
    return `Listed as ${food.dietary.toLowerCase()} by the donor. Review the contents before choosing.`;
}
export function pickupLabel(food: Listing) { return `${time(food.pickupStart)}–${time(food.pickupEnd)}`; }
