"use client";
import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, RotateCcw, FlaskConical } from "lucide-react";
import { useDemo } from "@/demo/provider";
import { RoleChoices } from "@/components/auth";
import { Brand } from "@/components/ui";
export default function Page() {
  const { account, enterDemo, reset, ready } = useDemo();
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
          REVIEWER TOOLS · SEPARATE FROM THE PRODUCT
        </span>
        <h1>
          One story.
          <br />
          Every perspective.
        </h1>
        <p>
          Switch fictional accounts to follow the same handoff. Food-sharing
          state stays connected when you change accounts in this browser.
        </p>
        <section className="card">
          <h2>
            <FlaskConical size={21} /> Explore as a different role
          </h2>
          <fieldset disabled={!ready}>
            <legend className="sr-only">Demo accounts</legend>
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
          <h2>Start a fresh scenario</h2>
          <p>
            A reset replaces food-sharing activity, requests and points. Custom
            demo accounts are kept. The first prototype has separate storage.
          </p>
          <button
            className="button secondary"
            onClick={() => dialog.current?.showModal()}
            disabled={!ready}
          >
            <RotateCcw size={17} /> Reset / load cancellation
          </button>
        </section>
        <p className="fine-print">
          No production account security. Matching and routes use rules and
          fictional estimates. Another device or browser has its own state.
        </p>
      </main>
      <dialog ref={dialog} className="reset-dialog">
        <h2>Replace this evening’s activity?</h2>
        <p>
          This clears the current offers, requests, delivery records and points
          in V2.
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
            router.push("/volunteer/runs");
          }}
        >
          Load assigned pickup · cancellation test
        </button>
        <button className="button text" onClick={() => dialog.current?.close()}>
          Keep this evening
        </button>
      </dialog>
    </div>
  );
}
