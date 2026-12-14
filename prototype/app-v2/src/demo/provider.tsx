"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { sampleActivity, isUntouchedPreviousActivity, addPendingDonorRequest, addRecommendationActivity } from "./sample-activity";
import { seed, restore, reduce, STORAGE_KEY, type State, type Action } from "./model";
import {
  achievementOwner,
  demoAccounts,
  demoPassword,
  mergedAccounts,
  profileError,
  type ProfileDetails,
  isEmail,
  passwordDigest,
  restoreAccounts,
  type Account,
  type Role,
} from "./accounts";
type Store = {
  state: State;
  account: Account | null;
  ready: boolean;
  notice: string;
  readNotifications: string[];
  markNotificationsRead: (ids: string[]) => void;
  act: (a: Action) => void;
  login: (email: string, password: string) => Promise<Account | null>;
  updateProfile: (details: ProfileDetails) => Promise<string | null>;
  register: (
    name: string,
    email: string,
    password: string,
    role: Role,
  ) => Promise<string | null>;
  enterDemo: (role: Role) => void;
  logout: () => void;
  reset: (exception?: boolean, samples?: boolean) => void;
};
const Context = createContext<Store | null>(null);
const ACTIVITY_INITIALIZED_KEY = "food-relay-shared-activity-initialized-v2";
const NOTIFICATION_READ_KEY = "food-relay-notification-reads-v1";
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => addRecommendationActivity(sampleActivity())),
    [account, setAccount] = useState<Account | null>(null),
    [accounts, setAccounts] = useState<Account[]>([]),
    [ready, setReady] = useState(false),
    [notice, setNotice] = useState("");
  const [notificationReads, setNotificationReads] = useState<Record<string, string[]>>({});
  const notificationOwner = account ? `${account.role}:${account.originalDemoEmail || account.email}` : "";
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        try {
          const reads: unknown = JSON.parse(localStorage.getItem(NOTIFICATION_READ_KEY) || "{}");
          if (reads && typeof reads === "object" && !Array.isArray(reads))
            setNotificationReads(Object.fromEntries(Object.entries(reads).filter(([, ids]) => Array.isArray(ids) && ids.every(id => typeof id === "string"))));
        } catch { /* Invalid read history does not prevent opening the app. */ }
        const restored = restore(saved);
        const original = seed();
        const untouched = !restored.deliveries.length && restored.now === original.now && original.listings.every(listing =>
          JSON.stringify(restored.listings.find(l => l.id === listing.id)) === JSON.stringify(listing));
        // Older catalogue-only sessions may already have the previous initialization flag.
        // Upgrade them once, keeping published offers and every existing delivery intact.
        const loadSamples = !saved || isUntouchedPreviousActivity(restored) || (untouched && !localStorage.getItem(ACTIVITY_INITIALIZED_KEY));
        const populated = sampleActivity();
        const upgraded = { ...populated, listings: [...populated.listings, ...restored.listings.filter(l => !populated.listings.some(p => p.id === l.id))] };
        const current = loadSamples ? restored.deliveryId ? reduce(upgraded, { type: "select-delivery", id: restored.deliveryId }) : upgraded : restored;
        const withRequests = localStorage.getItem("food-relay-donor-request-populated-v1") ? current : addPendingDonorRequest(current);
        setState(localStorage.getItem("food-relay-volunteer-choices-v1") ? withRequests : addRecommendationActivity(withRequests));
        localStorage.setItem("food-relay-volunteer-choices-v1", "true");
        localStorage.setItem("food-relay-donor-request-populated-v1", "true");
        localStorage.setItem(ACTIVITY_INITIALIZED_KEY, "true");
        if (!saved && localStorage.getItem("food-relay-v2-direct-state"))
          setNotice("Food browsing has been updated. Start a new reservation; your saved accounts are kept.");
        const custom = restoreAccounts(
          localStorage.getItem("food-relay-v2-accounts"),
        );
        setAccounts(custom);
        const email = sessionStorage.getItem("food-relay-v2-session");
        setAccount(
          mergedAccounts(custom).find((a) => a.email === email) || null,
        );
      } catch {
        setNotice(
          "Browser storage is unavailable. Changes will last only while this page stays open.",
        );
      }
      setReady(true);
    });
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem("food-relay-v2-accounts", JSON.stringify(accounts));
      localStorage.setItem(NOTIFICATION_READ_KEY, JSON.stringify(notificationReads));
      if (account)
        sessionStorage.setItem("food-relay-v2-session", account.email);
      else sessionStorage.removeItem("food-relay-v2-session");
    } catch {
      queueMicrotask(() =>
        setNotice("Changes could not be saved. Keep this page open."),
      );
    }
  }, [state, accounts, account, ready, notificationReads]);
  async function login(email: string, password: string) {
    const canonical = email.trim().toLowerCase();
    const found = mergedAccounts(accounts).find(a => a.email === canonical);
    if (found && (found.digest ? found.digest === await passwordDigest(password) : password === demoPassword)) { setAccount(found); return found; }
    return null;
  }
  async function register(
    name: string,
    email: string,
    password: string,
    role: Role,
  ) {
    email = email.trim().toLowerCase();
    if (!name.trim() || name.trim().length > 50)
      return "Enter a display name of 1–50 characters.";
    if (!isEmail(email)) return "Enter a valid email address.";
    if (password.length < 8)
      return "Use at least 8 characters for your password.";
    if (mergedAccounts(accounts).some((a) => a.email === email))
      return "An account with this email already exists. Sign in.";
    const next = {
      activityKey: crypto.randomUUID(),
      name: name.trim(),
      email,
      role,
      digest: await passwordDigest(password),
    };
    setAccounts((current) => [...current, next]);
    setAccount(next);
    return null;
  }
  function enterDemo(role: Role) {
    const original = demoAccounts.find(a => a.role === role)!;
    setAccount(accounts.find(a => a.originalDemoEmail === original.email) || original);
  }
  async function updateProfile(details: ProfileDetails) {
    if (!account) return "Sign in to edit your profile.";
    const error = profileError(details);
    if (error) return error;
    const email = details.email.trim().toLowerCase();
    if (mergedAccounts(accounts).some(a => a.email === email && a.email !== account.email)) return "This email address is already in use.";
    const next: Account = { ...account, activityKey: achievementOwner(account), ...details, name: details.name.trim(), email, phone: details.phone.trim(), savedPlaces: details.savedPlaces.map(p => ({ ...p, label: p.label.trim(), address: p.address.trim(), directions: p.directions.trim() })), digest: account.digest || await passwordDigest(demoPassword), originalDemoEmail: account.originalDemoEmail || (!account.digest ? demoAccounts.find(a => a.email === account.email)?.email : undefined) };
    setAccounts(current => [...current.filter(a => a.email !== account.email && (!next.originalDemoEmail || a.originalDemoEmail !== next.originalDemoEmail)), next]);
    setAccount(next);
    return null;
  }
  function reset(exception = false, samples = false) {
    let next = samples ? addRecommendationActivity(sampleActivity()) : seed();
    if (exception) {
      next = reduce(next, { type: "reserve", listingId: "bread", quantity: 4, pointId: "library", start: 1070, end: 1100, reviewed: true });
      next = reduce(next, { type: "confirm-ready", ready: true });
      next = reduce(next, { type: "accept" });
    }
    setState(next);
    setNotificationReads({});
    // An explicit empty reset must stay empty after refresh, even before first save.
    try { localStorage.setItem(ACTIVITY_INITIALIZED_KEY, "true"); } catch { /* State still works in memory. */ }
  }
  return (
    <Context.Provider
      value={{
        state,
        account,
        ready,
        notice,
        readNotifications: notificationReads[notificationOwner] || [],
        markNotificationsRead: ids => setNotificationReads(current => ({ ...current, [notificationOwner]: [...new Set([...(current[notificationOwner] || []), ...ids])] })),
        act: (a) => setState((s) => reduce(s, account && (a.type === "offer" || a.type === "accept") ? { ...a, owner: achievementOwner(account) } : a)),
        login,
        register,
        updateProfile,
        enterDemo,
        logout: () => setAccount(null),
        reset,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useDemo() {
  const context = useContext(Context);
  if (!context) throw new Error("DemoProvider required");
  return context;
}
