"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, Clock3, HandHeart, MapPin, MessageCircle, Send, Sparkles } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { totals, type Listing } from "@/demo/model";
import { foodAvailable, initialConversation, makeReply, messageFoods, pickupLabel, recommendationReason, replyText, type ChatMessage } from "@/demo/recipient-chat";

const changeEvent = "food-relay-recipient-chat";
const memory = new Map<string, string>();
const replyKinds = ["clarify", "rice-match", "ingredients", "alternatives", "quantity", "delivery", "reserve", "vegan", "allergens", "help"];
function subscribe(callback: () => void) {
    window.addEventListener(changeEvent, callback);
    return () => window.removeEventListener(changeEvent, callback);
}
function read(key: string) {
    try { return sessionStorage.getItem(key) || memory.get(key) || null; } catch { return memory.get(key) || null; }
}
function write(key: string, value: string) {
    memory.set(key, value);
    try { sessionStorage.setItem(key, value); } catch { /* The open-page conversation remains available. */ }
}
function restoreMessages(raw: string | null): ChatMessage[] {
    try {
        const parsed = JSON.parse(raw || "null");
        if (Array.isArray(parsed) && parsed.length >= 14 && parsed.length <= 114 && parsed.every(m => m && typeof m.id === "string" && ["recipient", "assistant"].includes(m.role)
            && (typeof m.text === "string" && m.text.length <= 1000 || replyKinds.includes(m.reply)) && (m.foodId === undefined || typeof m.foodId === "string"))) return parsed;
    } catch { /* Start with the prepared conversation when saved history is invalid. */ }
    return initialConversation();
}

function ChatFoodCard({ food, onNavigate }: { food: Listing; onNavigate: () => void }) {
    const { state } = useDemo();
    const available = foodAvailable(state, food);
    const contents = <>
        <div className="chat-food-top"><span>{!available ? "NO LONGER AVAILABLE" : food.id === "rice" ? "MATCHES YOUR PREFERENCES" : food.category === "Produce" ? "ANOTHER OPTION · NEEDS COOKING" : "ANOTHER AVAILABLE OPTION"}</span><Sparkles size={16} aria-hidden="true"/></div>
        <h3>{food.name}</h3><p className="chat-food-dietary">{food.dietary} · {food.category === "Produce" ? "Cook before eating" : food.id === "rice" ? "Ready to eat" : food.category}</p>
        <p className="chat-food-contents">{food.contents}</p><strong className="chat-food-stock">{available ? `${totals(state, food.id).remaining} packs available` : "This food cannot be reserved right now"}</strong>
        <div className="chat-food-meta"><span><MapPin size={16} aria-hidden="true"/>{food.area} · {food.donor}</span><span><Clock3 size={16} aria-hidden="true"/>Donor pickup {pickupLabel(food)}</span></div>
        <p className="chat-food-reason"><strong>Why it matches</strong>{recommendationReason(food)}</p><p className="chat-food-ingredients">{food.ingredients}</p>
        <span className="chat-food-action">{available ? "View food" : "Browse current food"}<ArrowRight size={18} aria-hidden="true"/></span>
    </>;
    return <Link className={`chat-food-card${available ? "" : " unavailable"}`} href={available ? `/recipient/food?id=${encodeURIComponent(food.id)}` : "/recipient"} onClick={onNavigate} aria-label={available ? `View ${food.name}` : `${food.name} unavailable. Browse current food`}>{contents}</Link>;
}

export function RecipientChat() {
    const { account, state } = useDemo();
    const owner = account?.activityKey || account?.originalDemoEmail || account?.email || "guest";
    const key = `food-relay-recipient-chat-v1:${owner}`;
    const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
    const messages = restoreMessages(raw);
    const [draft, setDraft] = useState(""), [error, setError] = useState(""), [announcement, setAnnouncement] = useState("");
    const scroll = useRef<HTMLDivElement>(null);
    const restoredKey = useRef("");
    function rememberPosition() {
        if (scroll.current) write(`${key}:scroll`, String(scroll.current.scrollTop));
        write(key, JSON.stringify(messages));
    }
    function send(text: string) {
        const value = text.trim();
        if (!value) return;
        if (messages.length >= 114) { setError("This conversation is full. You can still open any food card or return to Browse."); return; }
        const reply = makeReply(value, messages);
        const next = [...messages, { id: `message-${messages.length}`, role: "recipient" as const, text: value }, { ...reply, id: `message-${messages.length + 1}` }];
        setAnnouncement(replyText({ ...reply, id: "announcement" }, state));
        write(key, JSON.stringify(next));
        window.dispatchEvent(new Event(changeEvent));
        setDraft(""); setError("");
        requestAnimationFrame(() => { if (scroll.current) { scroll.current.scrollTop = scroll.current.scrollHeight; write(`${key}:scroll`, String(scroll.current.scrollTop)); } });
    }
    function submit(event: FormEvent) { event.preventDefault(); send(draft); }
    const prompts = ["What ingredients are in the rice?", "Show other vegetarian options", "Show vegan options", "How does delivery work?"];
    return <section className="recipient-chat" aria-label="Food-finding conversation">
        <header className="recipient-chat-header"><span className="chat-assistant-avatar"><HandHeart size={25} aria-hidden="true"/></span><div><h1>Find food with Food Relay</h1><p>Tell us what works for you.</p></div><span className="chat-header-icon"><MessageCircle size={22} aria-hidden="true"/></span></header>
        <div className="recipient-chat-messages" tabIndex={0} role="region" aria-label="Conversation history" ref={element => {
            scroll.current = element;
            if (element && restoredKey.current !== key) {
                restoredKey.current = key;
                const top = Number(read(`${key}:scroll`));
                element.scrollTop = Number.isFinite(top) && top > 0 ? top : 0;
            }
        }} onScroll={() => { if (scroll.current) write(`${key}:scroll`, String(scroll.current.scrollTop)); }}>
            <div className="chat-conversation-label"><span/>YOUR FOOD CONVERSATION<span/></div>
            {messages.map(message => <article key={message.id} className={`chat-message ${message.role}`}>
                {message.role === "assistant" && <span className="chat-message-avatar"><HandHeart size={17} aria-hidden="true"/></span>}
                <div className="chat-message-content"><span className="chat-speaker">{message.role === "recipient" ? "You" : "Food Relay"}</span><p className="chat-message-bubble">{replyText(message, state)}</p>
                    {messageFoods(message, state).length > 0 && <div className="chat-recommendations">{messageFoods(message, state).map(food => <ChatFoodCard key={food.id} food={food} onNavigate={rememberPosition}/>)}</div>}
                    {["alternatives", "vegan"].includes(message.reply || "") && messageFoods(message, state).length === 0 && <p className="chat-no-results">No available listings match that preference right now. <Link href="/recipient" onClick={rememberPosition}>Browse current food <ArrowRight size={15}/></Link></p>}
                </div>
            </article>)}
        </div>
        <div className="recipient-chat-composer"><div className="chat-followups" aria-label="Suggested questions">{prompts.map(prompt => <button type="button" key={prompt} onClick={() => send(prompt)}>{prompt}<ArrowRight size={14} aria-hidden="true"/></button>)}</div>
            <form onSubmit={submit}><label className="sr-only" htmlFor="food-chat-message">Message Food Relay</label><textarea id="food-chat-message" rows={1} maxLength={1000} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Describe the food you’re looking for…" onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(draft); } }}/><button type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={21} aria-hidden="true"/></button></form>
            {error && <p className="chat-composer-error" role="alert">{error}</p>}<p className="chat-composer-note">Review donor details before reserving. Food is held only after you reserve.</p>
        </div>
        <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
    </section>;
}
