export type Status =
  | "draft"
  | "available"
  | "assigned"
  | "transit"
  | "received"
  | "closed"
  | "rejected";
export type Request = {
  id: string;
  quantity: number;
  allocated: number;
  status: "pending" | "allocated" | "accepted" | "declined" | "collected";
  source: "self" | "phone" | "in-person";
};
export type State = {
  version: 1;
  status: Status;
  quantity: number;
  ingredients: string;
  sealed: boolean;
  capacity: number;
  cutoff: number;
  category: boolean;
  vehicle: number;
  late: boolean;
  accepted: number;
  optedIn: boolean;
  requests: Request[];
  events: {
    time: string;
    text: string;
  }[];
  feedback: string[];
};
export const seed = (): State => ({
  version: 1,
  status: "draft",
  quantity: 12,
  ingredients:
    "Wheat flour, water, yeast, salt. Contains gluten; may contain sesame.",
  sealed: true,
  capacity: 20,
  cutoff: 1100,
  category: true,
  vehicle: 16,
  late: false,
  accepted: 0,
  optedIn: false,
  requests: [
    {
      id: "FR-041",
      quantity: 4,
      allocated: 0,
      status: "pending",
      source: "self",
    },
  ],
  events: [
    { time: "17:30", text: "Community table opened · fictional evening" },
  ],
  feedback: [],
});
export const time = (m: number) =>
  `${Math.floor(m / 60)
    .toString()
    .padStart(2, "0")}:${(m % 60).toString().padStart(2, "0")}`;
export function totals(s: State) {
  const held = ["assigned", "transit"].includes(s.status) ? s.quantity : 0;
  const allocated = s.requests
    .filter((r) => ["allocated", "accepted"].includes(r.status))
    .reduce((n, r) => n + r.allocated, 0);
  const collected = s.requests
    .filter((r) => r.status === "collected")
    .reduce((n, r) => n + r.allocated, 0);
  return {
    held,
    allocated,
    collected,
    stock: s.accepted - allocated - collected,
    free: s.capacity - s.accepted - held,
    handoffs: s.status === "received" && s.accepted > 0 ? 1 : 0,
  };
}
export function matches(s: State) {
  return [
    {
      name: "Nimali",
      vehicle: "Motorcycle · insulated crate",
      load: s.vehicle,
      pickup: s.late ? 1095 : 1065,
      arrival: s.late ? 1113 : 1083,
    },
    {
      name: "Ravi",
      vehicle: "Bicycle · small carrier",
      load: 6,
      pickup: 1068,
      arrival: 1108,
    },
  ]
    .map((v) => {
      const reasons: string[] = [];
      if (s.status === "closed")
        reasons.push(
          "No replacement can reach pickup before 17:55 after cancellation",
        );
      if (!s.sealed || !s.ingredients.trim())
        reasons.push("Sealed packs and ingredient details required");
      if (!s.category) reasons.push("Partner is not receiving bakery packs");
      if (s.quantity > totals(s).free && s.status === "available")
        reasons.push("Not enough receiving capacity");
      if (v.load < s.quantity)
        reasons.push(
          `Carrier holds ${v.load} packs; this offer needs ${s.quantity}`,
        );
      if (v.pickup > 1075) reasons.push("Cannot reach pickup before 17:55");
      if (v.arrival > s.cutoff || v.arrival < 1070)
        reasons.push("Arrival is outside the receiving window");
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
  | {
      type: "offer";
      quantity: number;
      ingredients: string;
      sealed: boolean;
    }
  | {
      type: "settings";
      capacity: number;
      cutoff: number;
      category: boolean;
      vehicle: number;
      late: boolean;
    }
  | {
      type: "accept" | "pickup" | "cancel" | "reject" | "optin";
    }
  | {
      type: "receive";
      quantity: number;
    }
  | {
      type: "request";
      quantity: number;
      source: Request["source"];
    }
  | {
      type: "allocate";
      id: string;
      quantity: number;
    }
  | {
      type: "respond";
      id: string;
      accept: boolean;
    }
  | {
      type: "collect";
      id: string;
    }
  | {
      type: "feedback";
      role: string;
    };
export function reduce(s: State, a: Action): State {
  let next: State = { ...s };
  let text = "";
  let stamp = "17:30";
  if (
    a.type === "offer" &&
    s.status === "draft" &&
    Number.isInteger(a.quantity) &&
    a.quantity > 0 &&
    a.quantity <= 40 &&
    a.ingredients.trim() &&
    a.sealed
  ) {
    next = {
      ...s,
      status: "available",
      quantity: a.quantity,
      ingredients: a.ingredients,
      sealed: a.sealed,
    };
    text = "Bakery offer published";
  }
  if (
    a.type === "settings" &&
    ["draft", "available"].includes(s.status) &&
    Number.isInteger(a.capacity) &&
    a.capacity >= 0 &&
    a.capacity <= 60 &&
    Number.isInteger(a.vehicle) &&
    a.vehicle > 0 &&
    a.vehicle <= 40 &&
    Number.isFinite(a.cutoff) &&
    a.cutoff >= 1070 &&
    a.cutoff <= 1140
  ) {
    next = { ...s, ...a };
    delete (
      next as State & {
        type?: string;
      }
    ).type;
    text = "Receiving preferences updated; matches recalculated";
  }
  if (
    a.type === "accept" &&
    s.status === "available" &&
    matches(s)[0]?.eligible
  ) {
    next.status = "assigned";
    text = `${matches(s)[0].name} accepted · receiving capacity reserved once`;
    stamp = "17:32";
  }
  if (a.type === "pickup" && s.status === "assigned") {
    next.status = "transit";
    text = "Sealed packs collected · on the way to the partner";
    stamp = time(matches(s)[0].pickup);
  }
  if (a.type === "cancel" && s.status === "assigned") {
    next = { ...s, status: "closed", late: true };
    text =
      "Pickup closed: no backup can arrive before cutoff. Capacity released; requests remain unconfirmed.";
    stamp = "17:55";
  }
  if (a.type === "reject" && s.status === "transit") {
    next.status = "rejected";
    text = "Partner rejected batch · no stock or success credit";
    stamp = time(matches(s)[0].arrival);
  }
  if (
    a.type === "receive" &&
    s.status === "transit" &&
    Number.isInteger(a.quantity) &&
    a.quantity > 0 &&
    a.quantity <= s.quantity
  ) {
    next = { ...s, status: "received", accepted: a.quantity };
    text = `Partner accepted ${a.quantity} packs after inspection`;
    stamp = "18:03";
  }
  if (
    a.type === "request" &&
    Number.isInteger(a.quantity) &&
    a.quantity > 0 &&
    a.quantity <= 10 &&
    s.requests.length < 8
  ) {
    next.requests = [
      ...s.requests,
      {
        id: `FR-0${41 + s.requests.length}`,
        quantity: a.quantity,
        allocated: 0,
        status: "pending",
        source: a.source,
      },
    ];
    text = "Private request added · awaiting confirmed stock";
  }
  if (
    a.type === "allocate" &&
    s.status === "received" &&
    Number.isInteger(a.quantity) &&
    a.quantity > 0 &&
    a.quantity <= 3 &&
    a.quantity <= totals(s).stock
  ) {
    const r = s.requests.find((r) => r.id === a.id);
    if (
      r?.status === "pending" &&
      a.quantity <= r.quantity &&
      !s.requests
        .slice(0, s.requests.indexOf(r))
        .some((before) => before.status === "pending")
    ) {
      next.requests = s.requests.map((r) =>
        r.id === a.id
          ? { ...r, allocated: a.quantity, status: "allocated" }
          : r,
      );
      text = `${a.quantity} packs privately allocated to ${a.id}`;
      stamp = "18:05";
    }
  }
  if (a.type === "respond") {
    const r = s.requests.find((r) => r.id === a.id);
    if (r?.status === "allocated") {
      next.requests = s.requests.map((r) =>
        r.id === a.id
          ? {
              ...r,
              status: a.accept ? "accepted" : "declined",
              allocated: a.accept ? r.allocated : 0,
            }
          : r,
      );
      text = a.accept
        ? "Collection quantity accepted privately"
        : "Allocation declined · packs returned to available stock";
      stamp = "18:07";
    }
  }
  if (
    a.type === "collect" &&
    s.requests.some((r) => r.id === a.id && r.status === "accepted")
  ) {
    next.requests = s.requests.map((r) =>
      r.id === a.id ? { ...r, status: "collected" } : r,
    );
    text = "Partner recorded collection · thank you for closing the loop";
    stamp = "18:15";
  }
  if (a.type === "optin") return { ...s, optedIn: !s.optedIn };
  if (
    a.type === "feedback" &&
    s.status === "received" &&
    !s.feedback.includes(a.role)
  ) {
    next.feedback = [...s.feedback, a.role];
    text = `${a.role} feedback recorded: handoff details were clear`;
    stamp = "18:16";
  }
  if (text) {
    const previous = s.events.at(-1)?.time || "17:30";
    if (stamp < previous) stamp = previous;
  }
  return text ? { ...next, events: [...s.events, { time: stamp, text }] } : s;
}
export function restore(raw: string | null): State {
  try {
    const s = JSON.parse(raw || "null");
    if (
      !s ||
      s.version !== 1 ||
      ![
        "draft",
        "available",
        "assigned",
        "transit",
        "received",
        "closed",
        "rejected",
      ].includes(s.status)
    )
      return seed();
    for (const key of ["quantity", "capacity", "vehicle", "accepted", "cutoff"])
      if (!Number.isInteger(s[key]) || s[key] < 0) return seed();
    if (
      s.quantity < 1 ||
      s.quantity > 40 ||
      s.capacity > 60 ||
      s.accepted > s.quantity ||
      s.vehicle < 1 ||
      s.cutoff < 1070 ||
      s.cutoff > 1140
    )
      return seed();
    if (
      typeof s.ingredients !== "string" ||
      !["sealed", "category", "late", "optedIn"].every(
        (k) => typeof s[k] === "boolean",
      ) ||
      !Array.isArray(s.requests) ||
      s.requests.length < 1 ||
      s.requests.length > 8 ||
      !Array.isArray(s.events) ||
      !Array.isArray(s.feedback) ||
      !s.feedback.every((x: unknown) => typeof x === "string")
    )
      return seed();
    if (
      !s.events.every(
        (e: { time: unknown; text: unknown }) =>
          e && typeof e.time === "string" && typeof e.text === "string",
      )
    )
      return seed();
    if (
      !s.requests.every(
        (r: Request) =>
          r &&
          typeof r.id === "string" &&
          Number.isInteger(r.quantity) &&
          r.quantity > 0 &&
          r.quantity <= 10 &&
          Number.isInteger(r.allocated) &&
          r.allocated >= 0 &&
          r.allocated <= Math.min(3, r.quantity) &&
          [
            "pending",
            "allocated",
            "accepted",
            "declined",
            "collected",
          ].includes(r.status) &&
          ["self", "phone", "in-person"].includes(r.source),
      )
    )
      return seed();
    if (
      new Set(s.requests.map((r: Request) => r.id)).size !== s.requests.length
    )
      return seed();
    const t = totals(s);
    if (
      t.stock < 0 ||
      t.free < 0 ||
      (s.status !== "received" && s.accepted !== 0) ||
      s.requests.some(
        (r: Request) =>
          ["pending", "declined"].includes(r.status) && r.allocated !== 0,
      )
    )
      return seed();
    return s;
  } catch {
    return seed();
  }
}
