export type Status =
  | "draft"
  | "available"
  | "reserved"
  | "assigned"
  | "ready"
  | "transit"
  | "arrived"
  | "received"
  | "closed"
  | "rejected";
export type State = {
  version: 2;
  status: Status;
  quantity: number;
  ingredients: string;
  sealed: boolean;
  vehicle: number;
  late: boolean;
  cutoff: number;
  request: {
    quantity: number;
    acceptsBakery: boolean;
    confirmed: number;
    status: "pending" | "accepted" | "declined" | "received" | "unavailable";
  };
  picked: number;
  received: number;
  issue: string;
  feedback: string[];
  events: { time: string; text: string }[];
};
export const seed = (): State => ({
  version: 2,
  status: "draft",
  quantity: 12,
  ingredients:
    "Wheat flour, water, yeast, salt. Contains gluten; may contain sesame.",
  sealed: true,
  vehicle: 8,
  late: false,
  cutoff: 1100,
  request: {
    quantity: 4,
    acceptsBakery: true,
    confirmed: 0,
    status: "pending",
  },
  picked: 0,
  received: 0,
  issue: "",
  feedback: [],
  events: [
    {
      time: "17:30",
      text: "Direct handoff evening opened · fictional scenario",
    },
  ],
});
export const time = (m: number) =>
  `${Math.floor(m / 60)
    .toString()
    .padStart(2, "0")}:${(m % 60).toString().padStart(2, "0")}`;
export const suggested = (s: State) => Math.min(s.quantity, s.request.quantity);
export function totals(s: State) {
  const reserved = [
    "reserved",
    "assigned",
    "ready",
    "transit",
    "arrived",
  ].includes(s.status)
    ? s.request.confirmed
    : 0;
  return {
    reserved,
    remaining: s.quantity - Math.max(reserved, s.picked),
    picked: s.picked,
    delivered: s.received,
    unconfirmed: s.picked - s.received,
    handoffs: s.status === "received" && s.received > 0 ? 1 : 0,
  };
}
export function matches(s: State) {
  const load = s.request.confirmed || suggested(s);
  return [
    {
      name: "Nimali",
      vehicle: "Motorcycle · insulated carrier",
      load: s.vehicle,
      pickup: s.late ? 1095 : 1065,
      arrival: s.late ? 1113 : 1083,
    },
    {
      name: "Ravi",
      vehicle: "Bicycle · small carrier",
      load: 2,
      pickup: 1068,
      arrival: 1108,
    },
  ]
    .map((v) => {
      const reasons: string[] = [];
      if (s.status === "closed" || s.status === "rejected")
        reasons.push("This run is closed; no replacement is promised");
      if (!s.sealed || !s.ingredients.trim())
        reasons.push("Sealed packs and ingredient details required");
      if (!s.request.acceptsBakery)
        reasons.push(
          "Bakery packs do not match the recipient’s stated suitability",
        );
      if (v.load < load)
        reasons.push(
          `Carrier holds ${v.load}; this handoff needs ${load} packs`,
        );
      if (v.pickup > 1075) reasons.push("Cannot reach the bakery before 17:55");
      if (v.arrival < 1070 || v.arrival > s.cutoff)
        reasons.push(
          "Arrival is outside the recipient’s 17:50–" +
            time(s.cutoff) +
            " handoff window",
        );
      return {
        ...v,
        reasons,
        eligible: !reasons.length,
        buffer: s.cutoff - v.arrival,
      };
    })
    .sort(
      (a, b) => Number(b.eligible) - Number(a.eligible) || b.buffer - a.buffer,
    );
}
export type Action =
  | { type: "offer"; quantity: number; ingredients: string; sealed: boolean }
  | { type: "updateRequest"; quantity: number; acceptsBakery: boolean }
  | { type: "respond"; accept: boolean }
  | { type: "accept" | "handover" | "pickup" | "arrive" | "cancel" }
  | { type: "receive"; quantity: number }
  | { type: "issue"; reason: string }
  | { type: "settings"; vehicle: number; late: boolean; cutoff: number }
  | { type: "feedback"; role: string };
export function reduce(s: State, a: Action): State {
  let next: State = { ...s };
  let text = "",
    stamp = "17:30";
  if (
    a.type === "offer" &&
    s.status === "draft" &&
    Number.isInteger(a.quantity) &&
    a.quantity >= 1 &&
    a.quantity <= 40 &&
    a.ingredients.trim() &&
    a.sealed
  ) {
    next = {
      ...s,
      status: "available",
      quantity: a.quantity,
      ingredients: a.ingredients,
      sealed: true,
    };
    text = "Donor published sealed bakery packs";
  }
  if (
    a.type === "updateRequest" &&
    ["draft", "available"].includes(s.status) &&
    s.request.status === "pending" &&
    Number.isInteger(a.quantity) &&
    a.quantity >= 1 &&
    a.quantity <= 10
  ) {
    next.request = {
      ...s.request,
      quantity: a.quantity,
      acceptsBakery: a.acceptsBakery,
    };
    text = "Recipient updated their private request; no food reserved yet";
  }
  if (
    a.type === "settings" &&
    ["draft", "available"].includes(s.status) &&
    Number.isInteger(a.vehicle) &&
    a.vehicle >= 1 &&
    a.vehicle <= 40 &&
    Number.isInteger(a.cutoff) &&
    a.cutoff >= 1070 &&
    a.cutoff <= 1140
  ) {
    next = { ...s, vehicle: a.vehicle, late: a.late, cutoff: a.cutoff };
    text = "Fictional matching inputs updated";
  }
  if (
    a.type === "respond" &&
    a.accept &&
    s.status === "available" &&
    s.request.status === "pending" &&
    matches(s)[0].eligible
  ) {
    next = {
      ...s,
      status: "reserved",
      request: { ...s.request, status: "accepted", confirmed: suggested(s) },
    };
    text = `Recipient accepted ${suggested(s)} of ${s.request.quantity} requested packs; food reserved once, awaiting a volunteer`;
    stamp = "17:31";
  }
  if (
    a.type === "respond" &&
    !a.accept &&
    ["available", "reserved", "assigned", "ready"].includes(s.status)
  ) {
    next = {
      ...s,
      status: "closed",
      request: { ...s.request, status: "declined", confirmed: 0 },
      issue: "Recipient declined the suggestion. No delivery is promised.",
    };
    text = "Recipient declined; reservation released with no penalty";
    stamp = "17:33";
  }
  if (
    a.type === "accept" &&
    s.status === "reserved" &&
    matches(s)[0].eligible
  ) {
    next.status = "assigned";
    text = `${matches(s)[0].name} accepted the ${s.request.confirmed}-pack direct delivery`;
    stamp = "17:32";
  }
  if (a.type === "handover" && s.status === "assigned") {
    next.status = "ready";
    text = `Donor confirmed ${s.request.confirmed} sealed packs at pickup`;
    stamp = time(matches(s)[0].pickup);
  }
  if (a.type === "pickup" && s.status === "ready") {
    next = { ...s, status: "transit", picked: s.request.confirmed };
    text = `Volunteer collected ${s.request.confirmed} packs; recipient receipt is still unconfirmed`;
    stamp = time(matches(s)[0].pickup);
  }
  if (a.type === "arrive" && s.status === "transit") {
    next.status = "arrived";
    text =
      "Volunteer reached the agreed public handoff point; awaiting recipient confirmation";
    stamp = time(matches(s)[0].arrival);
  }
  if (
    a.type === "receive" &&
    s.status === "arrived" &&
    Number.isInteger(a.quantity) &&
    a.quantity >= 1 &&
    a.quantity <= s.picked
  ) {
    next = {
      ...s,
      status: "received",
      received: a.quantity,
      request: { ...s.request, status: "received" },
    };
    text = `Recipient confirmed ${a.quantity} packs received; one handoff credited once${a.quantity < s.picked ? `. ${s.picked - a.quantity} pack(s) remain unconfirmed and excluded from impact` : ""}`;
    stamp = time(matches(s)[0].arrival + 2);
  }
  if (a.type === "cancel" && ["assigned", "ready"].includes(s.status)) {
    next = {
      ...s,
      status: "closed",
      late: true,
      request: { ...s.request, status: "unavailable", confirmed: 0 },
      issue:
        "Pickup closed at 17:55: no replacement can reach the bakery before pickup ends. Please do not travel.",
    };
    text =
      "Volunteer cancelled before pickup; reservation released, recipient notified, no success credit";
    stamp = "17:55";
  }
  if (
    a.type === "issue" &&
    ["assigned", "ready", "transit", "arrived"].includes(s.status) &&
    a.reason.trim()
  ) {
    next = {
      ...s,
      status: "rejected",
      request: { ...s.request, status: "unavailable", confirmed: 0 },
      issue: a.reason.trim(),
    };
    text =
      "Handoff stopped: " +
      a.reason.trim() +
      ". No receipt or success credit; follow-up is unresolved in this demo";
    stamp =
      s.status === "arrived"
        ? time(matches(s)[0].arrival)
        : time(matches(s)[0].pickup);
  }
  if (
    a.type === "feedback" &&
    s.status === "received" &&
    ["Donor", "Volunteer", "Recipient"].includes(a.role) &&
    !s.feedback.includes(a.role)
  ) {
    next.feedback = [...s.feedback, a.role];
    text = a.role + " confirmed that handoff details were clear";
    stamp = time(matches(s)[0].arrival + 3);
  }
  if (!text) return s;
  const previous = s.events.at(-1)?.time || "17:30";
  if (stamp < previous) stamp = previous;
  return { ...next, events: [...s.events, { time: stamp, text }] };
}
export function restore(raw: string | null): State {
  try {
    const s = JSON.parse(raw || "null");
    if (
      !s ||
      s.version !== 2 ||
      ![
        "draft",
        "available",
        "reserved",
        "assigned",
        "ready",
        "transit",
        "arrived",
        "received",
        "closed",
        "rejected",
      ].includes(s.status)
    )
      return seed();
    for (const key of ["quantity", "vehicle", "cutoff", "picked", "received"])
      if (!Number.isInteger(s[key])) return seed();
    if (
      s.quantity < 1 ||
      s.quantity > 40 ||
      s.vehicle < 1 ||
      s.vehicle > 40 ||
      s.cutoff < 1070 ||
      s.cutoff > 1140 ||
      s.picked < 0 ||
      s.picked > s.quantity ||
      s.received < 0 ||
      s.received > s.picked
    )
      return seed();
    if (
      typeof s.ingredients !== "string" ||
      typeof s.issue !== "string" ||
      !["sealed", "late"].every((k) => typeof s[k] === "boolean")
    )
      return seed();
    const r = s.request;
    if (
      !r ||
      !Number.isInteger(r.quantity) ||
      r.quantity < 1 ||
      r.quantity > 10 ||
      !Number.isInteger(r.confirmed) ||
      r.confirmed < 0 ||
      r.confirmed > Math.min(r.quantity, s.quantity) ||
      typeof r.acceptsBakery !== "boolean" ||
      !["pending", "accepted", "declined", "received", "unavailable"].includes(
        r.status,
      )
    )
      return seed();
    const active = [
      "reserved",
      "assigned",
      "ready",
      "transit",
      "arrived",
    ].includes(s.status);
    if (active && (r.status !== "accepted" || r.confirmed < 1)) return seed();
    if (!active && s.status !== "received" && r.confirmed !== 0) return seed();
    if (
      (s.status === "received") !== (r.status === "received") ||
      (s.status === "received" && s.received < 1) ||
      (s.status !== "received" && s.received !== 0)
    )
      return seed();
    if (
      [
        "draft",
        "available",
        "reserved",
        "assigned",
        "ready",
        "closed",
      ].includes(s.status) &&
      s.picked !== 0
    )
      return seed();
    if (
      ["transit", "arrived", "received"].includes(s.status) &&
      s.picked !== r.confirmed
    )
      return seed();
    if (
      !Array.isArray(s.events) ||
      !s.events.length ||
      !s.events.every(
        (e: { time: string; text: string }) =>
          e &&
          typeof e.time === "string" &&
          /^\d{2}:\d{2}$/.test(e.time) &&
          typeof e.text === "string",
      ) ||
      !Array.isArray(s.feedback) ||
      !s.feedback.every((x: unknown) =>
        ["Donor", "Volunteer", "Recipient"].includes(x as string),
      )
    )
      return seed();
    // Preserve valid existing runs while retiring the former team preference.
    delete s.optedIn;
    return s;
  } catch {
    return seed();
  }
}
