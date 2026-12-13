"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Heart,
  Leaf,
  MapPin,
  Package,
  Route,
  Users,
  ChartNoAxesColumn,
  Clock,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  HandHeart,
  Wheat,
  CheckCircle2,
  Info,
} from "lucide-react";
import {
  seed,
  reduce,
  restore,
  totals,
  matches,
  time,
  type Request,
} from "@/demo/model";
type Role = "donor" | "volunteer" | "partner" | "recipient" | "impact";
const roles: Role[] = ["donor", "volunteer", "partner", "recipient", "impact"];
const labels = {
  en: {
    donor: "Donor",
    volunteer: "Volunteer",
    partner: "Partner",
    recipient: "Recipient",
    impact: "Our impact",
    accept: "Accept pickup",
    pickup: "Confirm pickup",
    pending: "Awaiting confirmed stock. Please wait before travelling.",
    closed:
      "Food unavailable. This pickup closed because no volunteer can arrive before the cutoff.",
    request: "Request packs",
    confirm: "Accept collection",
    decline: "Decline allocation",
  },
  si: {
    donor: "පරිත්‍යාගශීලී",
    volunteer: "ස්වේච්ඡා සේවක",
    partner: "හවුල්කරු",
    recipient: "ප්‍රතිලාභී",
    impact: "අපගේ බලපෑම",
    accept: "රැගෙන යාම භාරගන්න",
    pickup: "ලබාගැනීම තහවුරු කරන්න",
    pending: "තහවුරු කළ ආහාර තොගයක් බලාපොරොත්තුවෙන්. තවම ගමන් නොකරන්න.",
    closed:
      "ආහාර නොමැත. නියමිත වේලාවට පැමිණිය හැකි ස්වේච්ඡා සේවකයෙකු නොමැති නිසා මෙය වසා ඇත.",
    request: "ඇසුරුම් ඉල්ලන්න",
    confirm: "ලබාගැනීම පිළිගන්න",
    decline: "වෙන්කිරීම ප්‍රතික්ෂේප කරන්න",
  },
  ta: {
    donor: "நன்கொடையாளர்",
    volunteer: "தன்னார்வலர்",
    partner: "பங்காளர்",
    recipient: "பெறுநர்",
    impact: "எங்கள் தாக்கம்",
    accept: "எடுத்துச் செல்ல ஏற்கவும்",
    pickup: "பெற்றதை உறுதிசெய்",
    pending: "உறுதிசெய்யப்பட்ட உணவுக்காகக் காத்திருக்கவும். இன்னும் பயணம் செய்ய வேண்டாம்.",
    closed: "உணவு கிடைக்கவில்லை. நேரத்திற்குள் தன்னார்வலர் வர முடியாததால் மூடப்பட்டது.",
    request: "பொதிகளைக் கோரவும்",
    confirm: "சேகரிப்பை ஏற்கவும்",
    decline: "ஒதுக்கீட்டை மறுக்கவும்",
  },
};
const names = {
  draft: "Ready for your first offer",
  available: "Finding a thoughtful match",
  assigned: "Pickup accepted",
  transit: "On the way",
  received: "Received with care",
  closed: "Pickup closed",
  rejected: "Batch not accepted",
};
function Bread({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "bread small" : "bread"} aria-hidden="true">
      <Wheat size={small ? 22 : 30} />
    </span>
  );
}
function RouteMap() {
  return (
    <div
      className="map"
      aria-label="Illustrative route. Pettah bakery to Maradana community centre, 5 kilometres. Simulated."
    >
      <svg
        viewBox="0 0 600 260"
        role="img"
        aria-label="Fictional Colombo pickup route"
      >
        <rect width="600" height="260" fill="#e6ecde" />
        <path d="M0 0H165Q205 95 95 175L0 190Z" fill="#c9dbd8" />
        <path d="M370 0h110v92H370zM200 175h90v85h-90z" fill="#d4dfbd" />
        {[60, 145, 240, 335, 440, 550].map((n) => (
          <path
            key={n}
            d={`M${n} 0l30 260`}
            stroke="#fdf9f3"
            strokeWidth="10"
          />
        ))}
        {[55, 140, 220].map((n) => (
          <path
            key={n}
            d={`M0 ${n}L600 ${n - 30}`}
            stroke="#fdf9f3"
            strokeWidth="10"
          />
        ))}
        <path
          d="M170 160L270 150L280 205L382 194L372 119L490 106"
          fill="none"
          stroke="#fff"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M170 160L270 150L280 205L382 194L372 119L490 106"
          fill="none"
          stroke="#174d45"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <circle
          cx="170"
          cy="160"
          r="10"
          fill="#282f24"
          stroke="#fff"
          strokeWidth="4"
        />
        <rect
          x="480"
          y="96"
          width="20"
          height="20"
          rx="5"
          fill="#995634"
          stroke="#fff"
          strokeWidth="4"
        />
      </svg>
      <span className="map-label">
        <Route size={14} /> 5 km · simulated route
      </span>
      <span className="map-place first">Pettah bakery</span>
      <span className="map-place last">Community centre</span>
    </div>
  );
}
export default function Home() {
  const [state, setState] = useState(seed);
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role>("donor");
  const [lang, setLang] = useState<keyof typeof labels>("en");
  const [storage, setStorage] = useState("");
  const [reset, setReset] = useState(false);
  const [qty, setQty] = useState(12);
  const [ingredients, setIngredients] = useState(seed().ingredients);
  const [sealed, setSealed] = useState(true);
  const [error, setError] = useState("");
  const [requestQty, setRequestQty] = useState(4);
  const [source, setSource] = useState<Request["source"]>("phone");
  const [receipt, setReceipt] = useState(12);
  const [cap, setCap] = useState(20);
  const [cutoff, setCutoff] = useState("18:20");
  const [vehicle, setVehicle] = useState(16);
  const [category, setCategory] = useState(true);
  const [late, setLate] = useState(false);
  const [help, setHelp] = useState(false);
  // Restore before enabling actions; never replace saved state with initial render state.
  useEffect(() => {
    queueMicrotask(() => {
      let restored = seed();
      try {
        restored = restore(localStorage.getItem("food-relay-v1"));
      } catch {
        setStorage(
          "Browser storage is unavailable. Your demo lasts until this page closes.",
        );
      }
      setState(restored);
      setCap(restored.capacity);
      setVehicle(restored.vehicle);
      setCategory(restored.category);
      setLate(restored.late);
      setCutoff(time(restored.cutoff));
      setQty(restored.quantity);
      setIngredients(restored.ingredients);
      setReceipt(restored.quantity);
      setReady(true);
      const hash = window.location.hash.slice(1);
      if (roles.includes(hash as Role)) setRole(hash as Role);
    });
  }, []);
  function act(a: Parameters<typeof reduce>[1]) {
    setState((current) => reduce(current, a));
  }
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("food-relay-v1", JSON.stringify(state));
      } catch {
        queueMicrotask(() =>
          setStorage("Changes could not be saved. Keep this page open."),
        );
      }
    }
  }, [state, ready]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = labels[lang],
    n = totals(state),
    candidates = matches(state),
    match = candidates[0];
  function navigate(r: Role) {
    setRole(r);
    window.history.replaceState(null, "", `#${r}`);
    setError("");
  }
  function restart(exception = false) {
    let fresh = seed();
    if (exception) {
      fresh = reduce(fresh, {
        type: "offer",
        quantity: 12,
        ingredients: fresh.ingredients,
        sealed: true,
      });
      fresh = reduce(fresh, { type: "accept" });
    }
    setState(fresh);
    setQty(12);
    setIngredients(fresh.ingredients);
    setReceipt(12);
    setCap(20);
    setCutoff("18:20");
    setVehicle(16);
    setCategory(true);
    setLate(false);
    setSealed(true);
    setReset(false);
    setError("");
    navigate(exception ? "volunteer" : "donor");
  }
  function addRequest() {
    if (!Number.isInteger(requestQty) || requestQty < 1 || requestQty > 10) {
      setError("Choose a whole number from 1 to 10.");
      return;
    }
    act({
      type: "request",
      quantity: requestQty,
      source: role === "partner" ? source : "self",
    });
    setError("");
  }
  const navIcons = [Package, Route, Users, HandHeart, ChartNoAxesColumn];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="demo-bar">
        <span>
          <span className="live-dot" /> INTERACTIVE DEMO{" "}
          <span className="demo-extra">· fictional data · one browser</span>
        </span>
        <div>
          <span className="demo-extra">12 DEC · SIMULATED EVENING</span>
          <button onClick={() => setReset(true)}>
            <RotateCcw size={13} /> Reset / scenarios
          </button>
        </div>
      </div>
      <div className="app-shell">
        <aside className="sidebar">
          <a className="brand" href="#donor" onClick={() => navigate("donor")}>
            <Bread />
            <span>
              Food Relay<span className="brand-sub">GOOD FOOD. SHARED.</span>
            </span>
          </a>
          <div className="community">
            <span className="community-avatar">
              <Leaf size={19} />
            </span>
            <div>
              <strong>Colombo community</strong>
              <small>One neighbourhood. More possibility.</small>
            </div>
          </div>
          <p className="nav-caption">EXPLORE THE DEMO AS</p>
          <nav aria-label="Demo role navigation">
            {roles.map((r, i) => {
              const Icon = navIcons[i];
              return (
                <button
                  key={r}
                  className={role === r ? "nav-link active" : "nav-link"}
                  onClick={() => navigate(r)}
                  aria-current={role === r ? "page" : undefined}
                >
                  <Icon size={20} />
                  {t[r]}
                  {role === r && <ChevronRight size={16} />}
                </button>
              );
            })}
          </nav>
          <div className="sidebar-note">
            <Heart size={22} />
            <h3>
              Small acts.
              <br />
              Shared possibilities.
            </h3>
            <p>A little time and a little surplus can go a long way.</p>
            <span>
              Made for our community <ArrowUpRight size={15} />
            </span>
          </div>
          <div className="sidebar-foot">
            <span className="live-dot" /> Fictional Colombo catchment
          </div>
        </aside>
        <div className="workspace">
          <header className="topbar">
            <span className="breadcrumb">
              Your community <ChevronRight size={13} />{" "}
              <strong>{t[role]}</strong>
            </span>
            <div className="top-actions">
              <label className="language">
                <span className="sr-only">Interface language</span>
                <select
                  value={lang}
                  onChange={(e) =>
                    setLang(e.target.value as keyof typeof labels)
                  }
                >
                  <option value="en">English</option>
                  <option value="si">සිංහල</option>
                  <option value="ta">தமிழ்</option>
                </select>
              </label>
              <span className="avatar">FR</span>
            </div>
          </header>
          <main id="main">
            <div className="page-heading">
              <div>
                <p className="eyebrow">
                  {role === "impact"
                    ? "EVERY HANDOFF MATTERS"
                    : "A SHARED EVENING IN COLOMBO"}
                </p>
                <h1>
                  {role === "donor"
                    ? "Good food deserves another table."
                    : role === "volunteer"
                      ? "A small journey. A real connection."
                      : role === "partner"
                        ? "Make room for something good."
                        : role === "recipient"
                          ? "A place at the community table."
                          : "Small actions. Shared impact."}
                </h1>
                <p className="intro">
                  {role === "donor"
                    ? "Share your surplus. We’ll help it find a thoughtful way forward."
                    : role === "volunteer"
                      ? "Connect a local bakery with a community ready to receive."
                      : role === "partner"
                        ? "Receive with care. Allocate fairly. Close the loop."
                        : role === "recipient"
                          ? "Request what works for you. Travel only after your packs are confirmed."
                          : "Recognition for care and follow-through, one confirmed handoff at a time."}
                </p>
              </div>
              <span className="date-chip">
                <Clock size={15} /> {state.events.at(-1)?.time}{" "}
                <span>demo time</span>
              </span>
            </div>
            {!ready ? (
              <div className="panel">Opening your community…</div>
            ) : (
              <>
                {storage && (
                  <p role="alert" className="notice">
                    {storage}
                  </p>
                )}
                {lang !== "en" && (
                  <p className="notice">
                    Core labels and critical messages are translated drafts;
                    detailed content remains English. Fluent review pending.
                  </p>
                )}
                <div className="content-grid">
                  <section className="primary-column">
                    {role === "donor" && (
                      <>
                        <div className="hero-card">
                          <div>
                            <span className="card-kicker">
                              YOUR EVENING CONTRIBUTION
                            </span>
                            <h2>
                              A little surplus.
                              <br />A lot of possibility.
                            </h2>
                            <p>Sealed bakery packs · Pettah, Colombo</p>
                            <span className="hero-status">
                              <span className="live-dot" />
                              {names[state.status]}
                            </span>
                          </div>
                          <div className="ticket">
                            <Wheat size={23} />
                            <strong>
                              {state.status === "draft" ? qty : state.quantity}
                            </strong>
                            <span>PACKS TO SHARE</span>
                          </div>
                        </div>
                        <div className="panel">
                          <div className="section-title">
                            <h2>
                              {state.status === "draft"
                                ? "Offer your surplus"
                                : "Your donation, connected"}
                            </h2>
                            <span className="subtle">FR-B012</span>
                          </div>
                          {state.status === "draft" ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                if (
                                  !sealed ||
                                  !ingredients.trim() ||
                                  !Number.isInteger(qty) ||
                                  qty < 1 ||
                                  qty > 40
                                ) {
                                  setError(
                                    "Add ingredient details, confirm sealed packs and choose 1–40 whole packs.",
                                  );
                                  return;
                                }
                                act({
                                  type: "offer",
                                  quantity: qty,
                                  ingredients,
                                  sealed,
                                });
                                setReceipt(qty);
                                setError("");
                              }}
                            >
                              <div className="field-grid">
                                <label>
                                  Food category
                                  <input value="Sealed bread packs" readOnly />
                                </label>
                                <label>
                                  Quantity · packs
                                  <input
                                    type="number"
                                    min="1"
                                    max="40"
                                    value={qty}
                                    onChange={(e) =>
                                      setQty(Number(e.target.value))
                                    }
                                    required
                                  />
                                </label>
                              </div>
                              <label>
                                Ingredients & allergens
                                <textarea
                                  value={ingredients}
                                  onChange={(e) =>
                                    setIngredients(e.target.value)
                                  }
                                  required
                                  rows={3}
                                />
                              </label>
                              <div className="info-strip">
                                <Clock size={18} />
                                <div>
                                  <strong>Ready between 17:35–17:55</strong>
                                  <small>
                                    Pettah neighbourhood bakery · front counter
                                  </small>
                                </div>
                                <span className="pill">Today’s demo</span>
                              </div>
                              <label className="check-label">
                                <input
                                  type="checkbox"
                                  checked={sealed}
                                  onChange={(e) => setSealed(e.target.checked)}
                                />
                                Packs are sealed, labelled and suitable for this
                                handoff.
                              </label>
                              <button className="primary" type="submit">
                                Publish offer <ArrowRight size={18} />
                              </button>
                              <p className="form-note">
                                <ShieldCheck size={14} /> A partner checks
                                suitability before accepting any stock.
                              </p>
                            </form>
                          ) : (
                            <>
                              <div className="status-row">
                                <Package />
                                <div>
                                  <strong>{names[state.status]}</strong>
                                  <p>
                                    {state.status === "available"
                                      ? "Your offer is ready. Switch to Volunteer to review the match."
                                      : state.status === "assigned"
                                        ? `${match.name} will collect at ${time(match.pickup)}. Receiving capacity is reserved.`
                                        : state.status === "transit"
                                          ? "Pickup confirmed. Awaiting the partner’s inspection."
                                          : state.status === "received"
                                            ? `${state.accepted} packs accepted by the receiving partner.`
                                            : state.status === "closed"
                                              ? t.closed
                                              : "Partner declined the batch. No stock or points were created."}
                                  </p>
                                </div>
                              </div>
                              <p>{state.ingredients}</p>
                              {state.status === "available" && (
                                <button
                                  className="primary"
                                  onClick={() => navigate("volunteer")}
                                >
                                  Review suggested pickup{" "}
                                  <ArrowRight size={18} />
                                </button>
                              )}
                              {state.status === "received" && (
                                <button
                                  className="secondary"
                                  disabled={state.feedback.includes("Donor")}
                                  onClick={() =>
                                    act({ type: "feedback", role: "Donor" })
                                  }
                                >
                                  {state.feedback.includes("Donor")
                                    ? "Feedback recorded"
                                    : "Confirm handoff details were clear"}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </>
                    )}
                    {role === "volunteer" && (
                      <>
                        <div className="route-panel">
                          <RouteMap />
                          <div className="route-body">
                            <div className="section-title">
                              <div>
                                <p className="eyebrow">YOUR SUGGESTED RUN</p>
                                <h2>Pettah → Maradana</h2>
                              </div>
                              <span className="pill">5 km</span>
                            </div>
                            <p>
                              {state.quantity} sealed bread packs ·{" "}
                              {match.vehicle}
                            </p>
                            <div className="stops">
                              <div>
                                <span className="stop-dot" />
                                <div>
                                  <strong>Pettah neighbourhood bakery</strong>
                                  <small>
                                    Front counter · pickup 17:35–17:55
                                  </small>
                                </div>
                                <b>{time(match.pickup)}</b>
                              </div>
                              <div>
                                <span className="stop-dot end" />
                                <div>
                                  <strong>Maradana community centre</strong>
                                  <small>
                                    Side entrance · receiving 17:50–
                                    {time(state.cutoff)}
                                  </small>
                                </div>
                                <b>
                                  {time(match.arrival)}
                                  <small>ETA</small>
                                </b>
                              </div>
                            </div>
                            <details>
                              <summary>Why this match?</summary>
                              <p>
                                Simulated AI-assisted matching checks labels,
                                category, capacity, carrier load and both time
                                windows. Eligible candidates rank by largest
                                receiving buffer, then name order. No live AI or
                                traffic data.
                              </p>
                              {candidates.map((c) => (
                                <div className="candidate" key={c.name}>
                                  <strong>
                                    {c.name} ·{" "}
                                    {c.eligible ? "Eligible" : "Unavailable"}
                                  </strong>
                                  <small>
                                    {c.vehicle} · {c.load} packs · arrival{" "}
                                    {time(c.arrival)}
                                  </small>
                                  <p>
                                    {c.eligible
                                      ? `${c.buffer} minutes before cutoff; ${c.load - state.quantity} spare carrier spaces. Human inspection is still required.`
                                      : c.reasons.join(". ")}
                                  </p>
                                </div>
                              ))}
                            </details>
                            <details>
                              <summary>Directions in text</summary>
                              <p>
                                Collect at the bakery’s front counter in Pettah.
                                Follow the fictional 5 km route to Maradana
                                community centre. Use the signed side entrance
                                beside the community noticeboard. Call the
                                coordinator in person if anything is unclear;
                                this demo sends no calls or SMS.
                              </p>
                            </details>
                            {state.status === "draft" ? (
                              <p className="notice">
                                No published offer yet. Open Donor to list the
                                batch.
                              </p>
                            ) : state.status === "available" ? (
                              <>
                                <button
                                  className="primary"
                                  disabled={!match.eligible}
                                  onClick={() => act({ type: "accept" })}
                                >
                                  {t.accept} <ArrowRight size={18} />
                                </button>
                                {!match.eligible && (
                                  <p className="notice">
                                    No feasible match.{" "}
                                    {match.reasons.join(". ")}
                                  </p>
                                )}
                                <button
                                  className="text-button"
                                  onClick={() => setHelp(!help)}
                                >
                                  Decline / slot unavailable
                                </button>
                                {help && (
                                  <p className="notice">
                                    You have not accepted this run. No capacity
                                    is reserved and there is no points penalty.
                                    You can leave this offer available for
                                    another volunteer.
                                  </p>
                                )}
                              </>
                            ) : state.status === "assigned" ? (
                              <>
                                <button
                                  className="primary"
                                  onClick={() => act({ type: "pickup" })}
                                >
                                  {t.pickup} <Check size={18} />
                                </button>
                                <button
                                  className="danger-button"
                                  onClick={() => act({ type: "cancel" })}
                                >
                                  Cancel pickup · no penalty
                                </button>
                              </>
                            ) : state.status === "transit" ? (
                              <>
                                <p className="notice">
                                  In transit. The partner must inspect and
                                  confirm receipt.
                                </p>
                                <button
                                  className="primary"
                                  onClick={() => navigate("partner")}
                                >
                                  Open partner receipt <ArrowRight size={18} />
                                </button>
                              </>
                            ) : (
                              <p
                                className={
                                  state.status === "closed" ||
                                  state.status === "rejected"
                                    ? "notice issue"
                                    : "notice"
                                }
                              >
                                {state.status === "closed"
                                  ? t.closed
                                  : state.status === "rejected"
                                    ? "Batch rejected. No stock or success credit."
                                    : `${state.accepted} packs received. Thank you for completing the handoff.`}
                              </p>
                            )}
                            {state.status === "received" && (
                              <>
                                <button
                                  className="secondary"
                                  onClick={() => navigate("impact")}
                                >
                                  See your impact <ArrowUpRight size={18} />
                                </button>
                                <button
                                  className="text-button"
                                  disabled={state.feedback.includes(
                                    "Volunteer",
                                  )}
                                  onClick={() =>
                                    act({ type: "feedback", role: "Volunteer" })
                                  }
                                >
                                  {state.feedback.includes("Volunteer")
                                    ? "Feedback recorded"
                                    : "Confirm handoff details were clear"}
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="quiet-note">
                          <Info size={17} />
                          Route and times are fictional estimates. Check
                          suitability and stop if a handoff feels unsafe.
                        </div>
                      </>
                    )}
                    {role === "partner" && (
                      <>
                        <div className="hero-card teal">
                          <div>
                            <span className="card-kicker">
                              MARADANA COMMUNITY CENTRE
                            </span>
                            <h2>
                              A welcome place.
                              <br />A careful handoff.
                            </h2>
                            <p>Receiving today · 17:50–{time(state.cutoff)}</p>
                          </div>
                          <div className="ticket peach">
                            <Package size={22} />
                            <strong>{n.free}</strong>
                            <span>SPACES FREE</span>
                          </div>
                        </div>
                        <div className="stats-row">
                          <div>
                            <strong>{n.held}</strong>
                            <span>Reserved</span>
                          </div>
                          <div>
                            <strong>{state.accepted}</strong>
                            <span>Accepted</span>
                          </div>
                          <div>
                            <strong>{n.stock}</strong>
                            <span>Available stock</span>
                          </div>
                        </div>
                        <div className="panel">
                          <h2>Receiving desk</h2>
                          <p className="subtle">
                            {names[state.status]} · only your inspection
                            confirms stock.
                          </p>
                          {state.status === "transit" ? (
                            <>
                              <label>
                                Accepted quantity · packs
                                <input
                                  type="number"
                                  min="1"
                                  max={state.quantity}
                                  value={receipt}
                                  onChange={(e) =>
                                    setReceipt(Number(e.target.value))
                                  }
                                />
                              </label>
                              <p className="form-note">
                                Check seals, labels and suitability. Unaccepted
                                packs are excluded from stock.
                              </p>
                              <button
                                className="primary"
                                disabled={
                                  !Number.isInteger(receipt) ||
                                  receipt < 1 ||
                                  receipt > state.quantity
                                }
                                onClick={() =>
                                  act({ type: "receive", quantity: receipt })
                                }
                              >
                                Confirm inspected receipt <Check size={18} />
                              </button>
                              <button
                                className="danger-button"
                                onClick={() => act({ type: "reject" })}
                              >
                                Reject batch · unsuitable on inspection
                              </button>
                            </>
                          ) : (
                            <div className="info-strip">
                              <ShieldCheck />
                              <p>
                                {state.status === "received"
                                  ? `${state.accepted} accepted packs are recorded. Allocate below.`
                                  : "Waiting for a volunteer delivery. No stock is promised before receipt."}
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="panel">
                          <div className="section-title">
                            <h2>Private request queue</h2>
                            <span className="pill">
                              {state.requests.length} requests
                            </span>
                          </div>
                          <p className="subtle">
                            First pass: up to 3 packs per household in request
                            order. Remaining stock stays unallocated; requests
                            never guarantee supply.
                          </p>
                          {state.requests.map((r) => (
                            <div className="request-row" key={r.id}>
                              <div>
                                <strong>
                                  {r.id}{" "}
                                  <span className="subtle">· {r.source}</span>
                                </strong>
                                <small>
                                  {r.quantity} requested · {r.allocated}{" "}
                                  confirmed · {r.status}
                                </small>
                              </div>
                              {r.status === "pending" && (
                                <button
                                  className="secondary"
                                  disabled={
                                    n.stock < 1 ||
                                    state.status !== "received" ||
                                    state.requests.some(
                                      (before) =>
                                        before.status === "pending" &&
                                        state.requests.indexOf(before) <
                                          state.requests.indexOf(r),
                                    )
                                  }
                                  onClick={() =>
                                    act({
                                      type: "allocate",
                                      id: r.id,
                                      quantity: Math.min(
                                        3,
                                        r.quantity,
                                        n.stock,
                                      ),
                                    })
                                  }
                                >
                                  Allocate{" "}
                                  {Math.min(
                                    3,
                                    r.quantity,
                                    Math.max(0, n.stock),
                                  )}
                                </button>
                              )}
                              {r.status === "accepted" && (
                                <button
                                  className="secondary"
                                  onClick={() =>
                                    act({ type: "collect", id: r.id })
                                  }
                                >
                                  Record collection
                                </button>
                              )}
                            </div>
                          ))}
                          <details>
                            <summary>Add assisted request</summary>
                            <label>
                              Request channel
                              <select
                                value={source}
                                onChange={(e) =>
                                  setSource(e.target.value as Request["source"])
                                }
                              >
                                <option value="phone">Phone-assisted</option>
                                <option value="in-person">In person</option>
                              </select>
                            </label>
                            <label>
                              Packs requested
                              <input
                                type="number"
                                min="1"
                                max="10"
                                value={requestQty}
                                onChange={(e) =>
                                  setRequestQty(Number(e.target.value))
                                }
                              />
                            </label>
                            <button
                              className="secondary"
                              disabled={state.requests.length >= 8}
                              onClick={addRequest}
                            >
                              Add private request
                            </button>
                            <p className="form-note">
                              Maximum 8 fictional households per demo. Same
                              stock and allocation rules.
                            </p>
                          </details>
                        </div>
                        <div className="panel">
                          <details>
                            <summary>Receiving & matching preferences</summary>
                            <p>
                              Editable before assignment. Changing inputs
                              recalculates feasible matches.
                            </p>
                            <label>
                              Capacity · packs
                              <input
                                type="number"
                                min="0"
                                max="60"
                                value={cap}
                                onChange={(e) => setCap(Number(e.target.value))}
                              />
                            </label>
                            <label>
                              Receiving cutoff
                              <input
                                type="time"
                                min="17:50"
                                max="19:00"
                                value={cutoff}
                                onChange={(e) => setCutoff(e.target.value)}
                              />
                            </label>
                            <label>
                              Motorcycle capacity · packs
                              <input
                                type="number"
                                min="1"
                                max="40"
                                value={vehicle}
                                onChange={(e) =>
                                  setVehicle(Number(e.target.value))
                                }
                              />
                            </label>
                            <label className="check-label">
                              <input
                                type="checkbox"
                                checked={category}
                                onChange={(e) => setCategory(e.target.checked)}
                              />
                              Accept sealed bakery packs
                            </label>
                            <label className="check-label">
                              <input
                                type="checkbox"
                                checked={late}
                                onChange={(e) => setLate(e.target.checked)}
                              />
                              Simulate late volunteer (18:33 arrival)
                            </label>
                            <button
                              className="secondary"
                              disabled={
                                !["draft", "available"].includes(state.status)
                              }
                              onClick={() => {
                                const [h, m] = cutoff.split(":").map(Number);
                                const minutes = h * 60 + m;
                                if (
                                  !Number.isInteger(cap) ||
                                  cap < 0 ||
                                  cap > 60 ||
                                  !Number.isInteger(vehicle) ||
                                  vehicle < 1 ||
                                  vehicle > 40 ||
                                  !Number.isFinite(minutes) ||
                                  minutes < 1070 ||
                                  minutes > 1140
                                ) {
                                  setError(
                                    "Use capacity 0–60, carrier 1–40 and cutoff 17:50–19:00.",
                                  );
                                  return;
                                }
                                act({
                                  type: "settings",
                                  capacity: cap,
                                  cutoff: minutes,
                                  vehicle,
                                  category,
                                  late,
                                });
                                setError("");
                              }}
                            >
                              Save & recalculate matches
                            </button>
                          </details>
                        </div>
                      </>
                    )}
                    {role === "recipient" && (
                      <>
                        <div className="hero-card teal">
                          <div>
                            <span className="card-kicker">
                              YOUR PRIVATE COLLECTION UPDATE
                            </span>
                            <h2>
                              {state.requests[0].allocated > 0
                                ? `${state.requests[0].allocated} of ${state.requests[0].quantity} packs`
                                : "A request, without the rush."}
                            </h2>
                            <p>
                              {state.requests[0].allocated > 0
                                ? "Confirmed for you · FR-041"
                                : "We’ll show your collection details when stock is confirmed."}
                            </p>
                          </div>
                          <HandHeart className="hero-art" size={84} />
                        </div>
                        <div className="panel">
                          <div className="section-title">
                            <h2>Your request</h2>
                            <span className="pill">Private · FR-041</span>
                          </div>
                          {state.requests[0].status === "pending" ? (
                            <>
                              <div
                                className={
                                  state.status === "closed" ||
                                  state.status === "rejected"
                                    ? "notice issue"
                                    : "notice"
                                }
                              >
                                {state.status === "closed" ||
                                state.status === "rejected"
                                  ? t.closed
                                  : t.pending}
                              </div>
                              <p>
                                {state.requests[0].quantity} packs requested. A
                                request is not a reservation.
                              </p>
                              <p>
                                Need a different amount? A partner can assist
                                with a new request by phone or in person.
                              </p>
                            </>
                          ) : state.requests[0].status === "declined" ? (
                            <p className="notice">
                              You declined this allocation. The packs are
                              available to other households. You can ask the
                              coordinator for help without a penalty.
                            </p>
                          ) : (
                            <>
                              <p className="notice">
                                {state.requests[0].status === "collected"
                                  ? "Collection recorded. Thank you."
                                  : `${state.requests[0].allocated} of ${state.requests[0].quantity} packs confirmed. Is this amount useful for you?`}
                              </p>
                              <p>
                                Our first pass shares up to 3 packs per
                                household in request order. You’re welcome to
                                accept or decline.
                              </p>
                              <div className="info-strip">
                                <MapPin />
                                <div>
                                  <strong>Maradana community centre</strong>
                                  <small>
                                    {time(Math.max(1085, match.arrival))}–
                                    {time(state.cutoff)} · signed side entrance,
                                    beside the noticeboard
                                  </small>
                                </div>
                              </div>
                              <h3>Ingredients & suitability</h3>
                              <p>{state.ingredients}</p>
                              <small>
                                Last confirmed {state.events.at(-1)?.time} ·
                                simulated evening
                              </small>
                              {state.requests[0].status === "allocated" && (
                                <>
                                  <button
                                    className="primary"
                                    onClick={() =>
                                      act({
                                        type: "respond",
                                        id: "FR-041",
                                        accept: true,
                                      })
                                    }
                                  >
                                    {t.confirm} <Check size={18} />
                                  </button>
                                  <button
                                    className="text-button"
                                    onClick={() =>
                                      act({
                                        type: "respond",
                                        id: "FR-041",
                                        accept: false,
                                      })
                                    }
                                  >
                                    {t.decline}
                                  </button>
                                </>
                              )}
                              {state.requests[0].status === "accepted" && (
                                <p className="notice">
                                  You’ve accepted. Show FR-041 at the partner
                                  desk; the partner records collection.
                                </p>
                              )}
                              {state.requests[0].status === "collected" && (
                                <button
                                  className="secondary"
                                  disabled={state.feedback.includes(
                                    "Recipient",
                                  )}
                                  onClick={() =>
                                    act({ type: "feedback", role: "Recipient" })
                                  }
                                >
                                  {state.feedback.includes("Recipient")
                                    ? "Feedback recorded"
                                    : "Confirm collection details were clear"}
                                </button>
                              )}
                            </>
                          )}
                          <button
                            className="text-button"
                            onClick={() => setHelp(!help)}
                          >
                            Ask for assistance
                          </button>
                          {help && (
                            <p className="notice">
                              In this fictional scenario, speak to the community
                              coordinator at the side entrance or ask a trusted
                              person to help contact them. No actual message is
                              sent.
                            </p>
                          )}
                        </div>
                        <div className="panel">
                          <h2>Another household request</h2>
                          <p className="subtle">
                            Synthetic demo entry. No names or personal
                            information needed.
                          </p>
                          <label>
                            Packs requested
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={requestQty}
                              onChange={(e) =>
                                setRequestQty(Number(e.target.value))
                              }
                            />
                          </label>
                          <button
                            className="secondary"
                            disabled={state.requests.length >= 8}
                            onClick={addRequest}
                          >
                            {t.request}
                          </button>
                          <p className="form-note">
                            {state.requests.length} of 8 demo request slots
                            used. New requests appear privately at the partner
                            desk.
                          </p>
                        </div>
                      </>
                    )}
                    {role === "impact" && (
                      <>
                        <div className="hero-card">
                          <div>
                            <span className="card-kicker">
                              TONIGHT’S MISSION
                            </span>
                            <h2>
                              Close the loop.
                              <br />
                              Keep the care going.
                            </h2>
                            <p>Complete one partner-confirmed handoff.</p>
                            <div className="progress-track">
                              <span style={{ width: `${n.handoffs * 100}%` }} />
                            </div>
                            <small>{n.handoffs} of 1 confirmed handoff</small>
                          </div>
                          <div className="ticket">
                            <Heart size={24} />
                            <strong>{n.handoffs * 20}</strong>
                            <span>CARE POINTS</span>
                          </div>
                        </div>
                        <div className="stats-row">
                          <div>
                            <strong>{state.accepted}</strong>
                            <span>Packs accepted</span>
                          </div>
                          <div>
                            <strong>{n.collected}</strong>
                            <span>Packs collected</span>
                          </div>
                          <div>
                            <strong>{n.handoffs}</strong>
                            <span>Handoffs</span>
                          </div>
                        </div>
                        <div className="panel">
                          <div className="section-title">
                            <h2>A little recognition</h2>
                            <ShieldCheck />
                          </div>
                          <div
                            className={
                              n.handoffs ? "badge-card earned" : "badge-card"
                            }
                          >
                            <span className="badge-symbol">
                              <Wheat size={34} />
                            </span>
                            <div>
                              <h3>
                                {n.handoffs
                                  ? "Care in motion · earned"
                                  : "Care in motion"}
                              </h3>
                              <p>
                                Earned after one partner-confirmed handoff. 20
                                points once per run, independent of volume or
                                speed.
                              </p>
                            </div>
                            {!!n.handoffs && <CheckCircle2 />}
                          </div>
                          <p className="subtle">
                            Safe refusals carry no penalty. Rejected or
                            cancelled runs earn no success points. Counts are
                            demo activity, with no seeded impact or meal/carbon
                            estimates.
                          </p>
                        </div>
                        <div className="panel">
                          <div className="section-title">
                            <h2>Community teams</h2>
                            <Users />
                          </div>
                          <p>
                            Opt in to fictional team standings. Scores cap at 20
                            points per volunteer per evening; larger loads and
                            faster trips earn nothing extra.
                          </p>
                          <label className="check-label">
                            <input
                              type="checkbox"
                              checked={state.optedIn}
                              onChange={() => act({ type: "optin" })}
                            />
                            Include my demo activity in Team Together
                          </label>
                          {[
                            { name: "Neighbourhood circle", points: 20 },
                            {
                              name: "Team Together",
                              points: state.optedIn ? n.handoffs * 20 : 0,
                            },
                            { name: "Evening helpers", points: 0 },
                          ]
                            .sort((a, b) => b.points - a.points)
                            .map((team, i) => (
                              <div className="leader-row" key={team.name}>
                                <span>0{i + 1}</span>
                                <strong>{team.name}</strong>
                                <b>{team.points} pts</b>
                              </div>
                            ))}
                          <small>
                            Other teams are fictional comparison data; ties
                            share the same score, with no speed ranking.
                          </small>
                        </div>
                      </>
                    )}
                    {error && (
                      <p role="alert" className="notice issue">
                        {error}
                      </p>
                    )}
                  </section>
                  <aside className="context-column">
                    <div className="panel journey-card">
                      <div className="section-title">
                        <h2>The evening relay</h2>
                        <span className="tiny-badge">LIVE DEMO</span>
                      </div>
                      <p className="subtle">One batch. One connected story.</p>
                      <ol className="journey">
                        {[
                          {
                            title: "Share a little surplus",
                            detail: "Donor lists sealed bakery packs",
                            done: state.status !== "draft",
                            r: "donor",
                          },
                          {
                            title: "Find the right fit",
                            detail: "Time, capacity and care align",
                            done: ["assigned", "transit", "received"].includes(
                              state.status,
                            ),
                            r: "volunteer",
                          },
                          {
                            title: "A handoff with care",
                            detail: "Partner inspects and receives",
                            done: state.status === "received",
                            r: "partner",
                          },
                          {
                            title: "A place at the table",
                            detail: "Private allocation and collection",
                            done: n.collected > 0,
                            r: "recipient",
                          },
                        ].map((step, i) => (
                          <li
                            key={step.title}
                            className={step.done ? "done" : ""}
                          >
                            <span className="step-number">
                              {step.done ? <Check size={14} /> : i + 1}
                            </span>
                            <button onClick={() => navigate(step.r as Role)}>
                              <strong>{step.title}</strong>
                              <small>{step.detail}</small>
                            </button>
                          </li>
                        ))}
                      </ol>
                      <div className="journey-footer">
                        <ShieldCheck size={16} /> Stock confirmed by people,
                        never predictions.
                      </div>
                    </div>
                    <div className="care-card">
                      <span className="eyebrow">BUILT AROUND CARE</span>
                      <HandHeart size={40} />
                      <h3>
                        Good food.
                        <br />
                        No pressure.
                      </h3>
                      <p>
                        Take only what works for you. A safe “no” is always
                        welcome.
                      </p>
                      <span>
                        Community first, always. <Heart size={14} />
                      </span>
                    </div>
                    <div className="panel activity">
                      <h2>Latest updates</h2>
                      <div aria-live="polite" aria-atomic="true">
                        <p className="subtle">{state.events.at(-1)?.text}</p>
                      </div>
                      <details>
                        <summary>View evening activity</summary>
                        {[...state.events].reverse().map((event, i) => (
                          <div className="event" key={i}>
                            <time>{event.time}</time>
                            <p>{event.text}</p>
                          </div>
                        ))}
                      </details>
                    </div>
                  </aside>
                </div>
                <footer className="page-footer">
                  <span>
                    <Bread small /> Made for sharing, built with care.
                  </span>
                  <span>Fictional data · simulated matching · no login</span>
                </footer>
              </>
            )}
          </main>
        </div>
      </div>
      {reset && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
            onKeyDown={(e) => {
              if (e.key === "Escape") setReset(false);
              if (e.key === "Tab") {
                const focusables =
                  e.currentTarget.querySelectorAll<HTMLButtonElement>("button");
                const first = focusables[0],
                  last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first.focus();
                }
              }
            }}
          >
            <RotateCcw />
            <h2 id="reset-title">Start a fresh evening?</h2>
            <p>
              These controls replace all current activity in this browser,
              including requests and points.
            </p>
            <button
              autoFocus
              className="primary"
              onClick={() => restart(false)}
            >
              Reset to the beginning
            </button>
            <button className="secondary" onClick={() => restart(true)}>
              Load assigned run · cancellation test
            </button>
            <button className="text-button" onClick={() => setReset(false)}>
              Keep current evening
            </button>
          </section>
        </div>
      )}
    </>
  );
}
