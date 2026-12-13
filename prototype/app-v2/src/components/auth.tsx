"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  HandHeart,
  Package,
  Route,
  Wheat,
} from "lucide-react";
import { Brand } from "./ui";
import { useDemo } from "@/demo/provider";
import { roles, type Role } from "@/demo/accounts";
export const roleDetails = {
  donor: {
    title: "Donor",
    description: "Give surplus a second table.",
    icon: Package,
  },
  volunteer: {
    title: "Volunteer",
    description: "Make the connection happen.",
    icon: Route,
  },
  recipient: {
    title: "Recipient",
    description: "Find what works for you.",
    icon: HandHeart,
  },
};
export function RoleChoices({
  onChoose,
  selected,
}: {
  onChoose: (r: Role) => void;
  selected?: Role;
}) {
  return (
    <div className="role-choices">
      {roles.map((role) => {
        const { title, description, icon: Icon } = roleDetails[role];
        return (
          <button
            type="button"
            key={role}
            className={
              selected === role ? "role-choice selected" : "role-choice"
            }
            onClick={() => onChoose(role)}
            aria-pressed={selected === role}
          >
            <span>
              <Icon size={22} />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{description}</small>
            </div>
            {selected === role ? <Check size={18} /> : <ArrowRight size={17} />}
          </button>
        );
      })}
    </div>
  );
}
function WelcomeArt() {
  return (
    <div className="welcome-art" aria-hidden="true">
      <div className="orbit one" />
      <div className="orbit two" />
      <span className="art-note top">
        <span /> A little surplus.
      </span>
      <div className="bread-card">
        <Wheat size={72} />
        <span>MADE TO BE SHARED</span>
      </div>
      <div className="heart-card">
        <HandHeart size={64} />
      </div>
      <span className="art-note bottom">
        <Heart size={15} /> A shared evening.
      </span>
      <span className="art-spark">✳</span>
    </div>
  );
}
export function Welcome() {
  const { enterDemo, ready } = useDemo();
  const router = useRouter();
  function start(r: Role) {
    enterDemo(r);
    router.push("/" + r);
  }
  return (
    <div className="welcome-page">
      <header className="public-header">
        <Brand />
        <Link className="quiet-link" href="/login">
          Sign in <ArrowRight size={16} />
        </Link>
      </header>
      <main className="welcome-content">
        <div className="welcome-story">
          <span className="eyebrow">ONE NEIGHBOURHOOD. MORE POSSIBILITY.</span>
          <h1>
            Good food.
            <br />
            Another table.
            <br />
            <em>A shared evening.</em>
          </h1>
          <p>
            A little surplus and a little time can bring a community together.
            Let’s make the next handoff a thoughtful one.
          </p>
          <Link href="/register" className="button primary welcome-start">
            Get started <ArrowRight size={18} />
          </Link>
          <WelcomeArt />
          <div className="welcome-values">
            <span>
              <Check size={15} /> Shared with care
            </span>
            <span>
              <Check size={15} /> Community first
            </span>
          </div>
        </div>
        <div className="welcome-actions">
          <span className="eyebrow">WELCOME TO FOOD RELAY</span>
          <h2>Small acts start here.</h2>
          <p>Join your Colombo community, in a way that works for you.</p>
          <Link href="/register" className="button primary">
            Get started <ArrowRight size={18} />
          </Link>
          <Link href="/login" className="button secondary">
            I already have an account <ArrowRight size={18} />
          </Link>
          <section className="explore-entry" aria-labelledby="explore-heading">
            <h3 id="explore-heading">Explore without signing up</h3>
            <fieldset disabled={!ready}>
              <legend className="sr-only">Choose a role</legend>
              <RoleChoices onChoose={start} />
            </fieldset>
          </section>
        </div>
      </main>
      <footer className="public-footer">
        <span>Made for sharing, built with care.</span> <Heart size={14} />
        <Link href="/demo">Reviewer tools</Link>
      </footer>
    </div>
  );
}
export function AuthForm({ register = false }: { register?: boolean }) {
  const router = useRouter();
  const { login, register: signUp, ready } = useDemo();
  const [role, setRole] = useState<Role>("donor"),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [show, setShow] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <div className="auth-page">
      <header className="public-header">
        <Brand />
        <Link href="/" className="quiet-link">
          Back to welcome
        </Link>
      </header>
      <main className="auth-layout">
        <div className="auth-story">
          <span className="eyebrow">GOOD FOOD. SHARED.</span>
          <h1>
            {register ? (
              <>
                A little care.
                <br />A place for you.
              </>
            ) : (
              <>
                Welcome back
                <br />
                to your community.
              </>
            )}
          </h1>
          <p>
            One thoughtful handoff can make all the difference to an evening.
          </p>
          <WelcomeArt />
          <div className="auth-safety">
            <Heart size={18} />
            <span>Take what works for you. A safe “no” is always welcome.</span>
          </div>
        </div>
        <section className="auth-card">
          <span className="eyebrow">
            {register ? "LET’S GET ACQUAINTED" : "YOUR NEXT SMALL ACT"}
          </span>
          <h2>{register ? "Create an account" : "Sign in"}</h2>
          {!register && <p>Enter your email and password to continue.</p>}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              setBusy(true);
              try {
                if (register) {
                  const message = await signUp(name, email, password, role);
                  if (message) setError(message);
                  else router.push("/" + role);
                } else {
                  const user = await login(email, password);
                  if (user) router.push("/" + user.role);
                  else
                    setError(
                      "Email or password is incorrect.",
                    );
                }
              } catch {
                setError(
                  register
                    ? "We couldn’t create your account. Please try again."
                    : "We couldn’t complete sign-in. Please try again.",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            {register && (
              <>
                <label>
                  Display name
                  <input
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Neighbourhood Bakery"
                    maxLength={50}
                    required
                  />
                </label>
                <fieldset className="role-fieldset">
                  <legend>I’m joining as a</legend>
                  <div className="role-pills">
                    {roles.map((r) => (
                      <button
                        key={r}
                        className={role === r ? "selected" : ""}
                        type="button"
                        onClick={() => setRole(r)}
                        aria-pressed={role === r}
                      >
                        {roleDetails[r].title}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </>
            )}
            <label>
              Email address
              <input
                type="email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  register ? "you@example.com" : "Your email address"
                }
                required
              />
            </label>
            <label>
              Password
              <div className="password-field">
                <input
                  type={show ? "text" : "password"}
                  autoComplete={register ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={register ? 8 : 1}
                  required
                />
                <button
                  aria-label={show ? "Hide password" : "Show password"}
                  type="button"
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </label>
            {register && <p className="fine-print">Use a password you don’t use elsewhere.</p>}
            {error && (
              <p className="alert error" role="alert">
                {error}
              </p>
            )}
            <button className="button primary" disabled={!ready || busy}>
              {busy
                ? "Please wait…"
                : register
                  ? "Create account"
                  : "Sign in"}
              <ArrowRight size={18} />
            </button>
          </form>
          {!register && (
            <Link href="/demo" className="button secondary">
              Explore without signing up <ArrowRight size={18} />
            </Link>
          )}
          <p className="auth-switch">
            {register ? "Already joined?" : "New to the community?"}{" "}
            <Link href={register ? "/login" : "/register"}>
              {register ? "Sign in" : "Create an account"}
            </Link>
          </p>

        </section>
      </main>
    </div>
  );
}
