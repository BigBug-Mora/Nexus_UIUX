"use client";
import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, RotateCcw, FlaskConical } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { RoleChoices } from "@/components/auth";
import { Brand } from "@/components/ui";
export default function Page() {
  const { account, enterDemo, reset, ready, state, act } = useDemo();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="demo-page">
      <header className="public-header">
        <Brand />
        <Link className="quiet-link" href={account ? "/" + account.role : "/"}>
          <ArrowLeft size={16} /> Back to experience
        </Link>
      </header>
      <main className="demo-content">
        <span className="eyebrow">
          FOOD RELAY
        </span>
        <h1>Reviewer tools</h1>
        <p>
          Follow the same handoff as a donor, volunteer or recipient.
        </p>
        <section className="card">
          <h2>
            <FlaskConical size={21} /> Explore as a different role
          </h2>
          <fieldset disabled={!ready}>
            <legend className="sr-only">Choose a role</legend>
            <RoleChoices
              selected={account?.role}
              onChoose={(role) => {
                enterDemo(role);
                router.push("/" + role);
              }}
            />
          </fieldset>
        </section>
        <section className="card">
          <h2>Start over</h2>
          <p>
            Restore the three food listings and clear the reservation, delivery and points. Saved accounts are kept.
          </p>
          <button
            className="button secondary"
            onClick={() => dialog.current?.showModal()}
            disabled={!ready}
          >
            <RotateCcw size={17} /> Reset activity
          </button>
        </section>
        {state.deliveries.some(d => d.status === "pending_donor") && <section className="card"><h2>Donor response deadline</h2><p>The prototype has no live clock or notifications. Advance a waiting request to its response deadline to review the no-response outcome.</p>{state.deliveries.filter(d => d.status === "pending_donor").map(d => <button key={d.id} className="button secondary" disabled={!ready} onClick={() => { act({ type: "select-delivery", id: d.id }); act({ type: "expire-donor" }); }}>Simulate no response · {d.id}</button>)}</section>}
        <details className="card reviewer-info">
          <summary>Prototype information</summary>
          <p>
            This submission uses sample people, food, locations and activity.
            Profiles, contact details, saved places and activity are saved only in this browser. Email/phone updates are not verified and no verification messages are sent. Saved addresses are not geocoded. There is no
            cross-device synchronization or production authentication. Location buttons and map selection use local illustrative places; no device location, Google Maps, geocoding or external navigation is connected. Saved places can be reused and saved within the forms.
          </p>
          <p>
            Matching uses rules and illustrative route estimates. No live AI,
            routing, calls, messages or real donations are connected. Impact
            figures are sample results, not measured community outcomes.
            The interface is currently available in English. The catalogue supports separate reservations and delivery records; the sample volunteer handles one assigned delivery at a time; publishing does not create independent donor accounts. The food scenario has no real-time clock.
          </p>
          <p>Recipient food chat opens with a prepared 14-message conversation. Follow-up questions use scripted topic rules, not a live language model. Recommendation cards read current listing availability and open the actual reservation pages. Chat history and its scroll position are retained per account in this browser tab. Allergen answers repeat donor information and do not certify food safety.</p>
        </details>
      </main>
      <dialog ref={dialog} className="reset-dialog">
        <h2>Replace this evening’s activity?</h2>
        <p>
          This restores the sample food catalogue and clears delivery records and points
          for this session.
        </p>
        <button
          autoFocus
          className="button primary"
          onClick={() => {
            reset();
            dialog.current?.close();
          }}
        >
          Start from the beginning
        </button>
        <button
          className="button secondary"
          onClick={() => {
            reset(true);
            enterDemo("volunteer");
            dialog.current?.close();
            router.push("/volunteer/deliveries");
          }}
        >
          Load cancellation case
        </button>
        <button className="button secondary" onClick={() => { reset(false, true); enterDemo("donor"); dialog.current?.close(); router.push("/donor/deliveries"); }}>Load sample deliveries</button>
        <button className="button text" onClick={() => dialog.current?.close()}>
          Keep this evening
        </button>
      </dialog>
    </div>
  );
}
