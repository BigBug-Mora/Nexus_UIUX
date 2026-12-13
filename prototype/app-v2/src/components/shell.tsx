"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesColumn,
  Home,
  LogOut,
  Package,
  Route,
  Settings2,
  UserRound,
  Users,
  HandHeart,
  FlaskConical,
} from "lucide-react";
import { useDemo } from "@/demo/provider";
import { type Role } from "@/demo/accounts";
import { Brand, TimeNote } from "./ui";
import { roleDetails } from "./auth";
export const navigation = {
  donor: [
    { label: "Home", screen: "home", icon: Home },
    { label: "My offers", screen: "offers", icon: Package },
    { label: "Impact", screen: "impact", icon: ChartNoAxesColumn },
    { label: "Account", screen: "account", icon: UserRound },
  ],
  volunteer: [
    { label: "Home", screen: "home", icon: Home },
    { label: "Pickups", screen: "runs", icon: Route },
    { label: "Impact", screen: "impact", icon: ChartNoAxesColumn },
    { label: "Account", screen: "account", icon: UserRound },
  ],
  recipient: [
    { label: "Home", screen: "home", icon: Home },
    { label: "Request", screen: "request", icon: HandHeart },
    { label: "Delivery", screen: "delivery", icon: Package },
    { label: "Account", screen: "account", icon: UserRound },
  ],
};
export const url = (role: Role, screen = "home") =>
  "/" + role + (screen === "home" ? "" : "/" + screen);
export function Shell({
  role,
  screen,
  title,
  subtitle,
  children,
}: {
  role: Role;
  screen: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { account, ready, notice, enterDemo } = useDemo();
  const router = useRouter();
  if (!ready) return <div className="loading">Opening your community…</div>;
  if (!account || account.role !== role)
    return (
      <div className="access-page">
        <Brand />
        <div className="card">
          <UserRound size={32} />
          <h1>
            {account ? "A different community role" : "Let’s get you started"}
          </h1>
          <p>
            {account
              ? `You’re exploring as ${roleDetails[account.role].title}. This page is for ${roleDetails[role].title}.`
              : "Choose a fictional profile or sign in to see your own dashboard."}
          </p>
          <Link
            className="button primary"
            href={account ? url(account.role) : "/login"}
          >
            {account ? "Return to my home" : "Go to sign in"}
            <ArrowRight size={18} />
          </Link>
          <button
            className="button secondary"
            onClick={() => {
              enterDemo(role);
              router.replace(url(role, screen));
            }}
          >
            Try the {roleDetails[role].title.toLowerCase()} demo
          </button>
          <p className="fine-print">
            Browser-only demo session; this is not production access control.
          </p>
        </div>
      </div>
    );
  const nav = navigation[role];
  const activeScreen =
    screen === "new" ? "offers" : screen === "activity" ? "account" : screen;
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="prototype-bar">
        <Link href="/demo">
          <FlaskConical size={12} /> Demo controls
        </Link>
      </div>
      <div className="product-layout">
        <aside className="desktop-sidebar">
          <Brand />
          <div className="sidebar-community">
            <span className="eyebrow">YOUR COLOMBO COMMUNITY</span>
            <strong>{roleDetails[role].title}</strong>
            <small>One neighbourhood. Shared possibilities.</small>
          </div>
          <nav aria-label="Main navigation">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.screen}
                  href={url(role, item.screen)}
                  aria-current={
                    activeScreen === item.screen ? "page" : undefined
                  }
                  className={activeScreen === item.screen ? "selected" : ""}
                >
                  <Icon size={20} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="sidebar-bottom">
            <HandHeart size={34} />
            <h3>
              Good food.
              <br />
              No pressure.
            </h3>
            <p>Community first, always.</p>
            <Link href="/demo">
              Explore the demo <ArrowRight size={15} />
            </Link>
          </div>
        </aside>
        <div className="product-workspace">
          <header className="product-header">
            <Link href={url(role)} className="mobile-brand">
              <span>
                <HandHeart size={22} />
              </span>
              <b>Food Relay</b>
            </Link>
            <span className="desktop-breadcrumb">
              Colombo community <span>/</span> {roleDetails[role].title}
            </span>
            <Link
              className="profile-button"
              aria-label="Open account"
              href={url(role, "account")}
            >
              {account.name.slice(0, 1).toUpperCase()}
            </Link>
          </header>
          <main id="content" className="product-main">
            {screen !== "home" && (
              <Link href={url(role)} className="back-link">
                <ArrowLeft size={15} /> Back to home
              </Link>
            )}
            <div className="screen-heading">
              <div>
                <span className="eyebrow">
                  {screen === "home"
                    ? "A SHARED EVENING IN COLOMBO"
                    : roleDetails[role].title.toUpperCase()}
                </span>
                <h1>{title}</h1>
                <p>{subtitle}</p>
              </div>
              <TimeNote />
            </div>
            {notice && (
              <p className="alert" role="status">
                {notice}
              </p>
            )}
            {children}
            <footer className="product-footer">
              <HandHeart size={16} /> Made for sharing, built with care.
            </footer>
          </main>
          <nav className="bottom-nav" aria-label="Mobile navigation">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.screen}
                  href={url(role, item.screen)}
                  aria-current={
                    activeScreen === item.screen ? "page" : undefined
                  }
                  className={activeScreen === item.screen ? "selected" : ""}
                >
                  <Icon size={21} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
export function AccountPage({ role }: { role: Role }) {
  const { account, logout } = useDemo();
  const router = useRouter();
  return (
    <div className="narrow-content">
      <section className="card profile-card">
        <span className="large-avatar">{account?.name[0]}</span>
        <h2>{account?.name}</h2>
        <p>{account?.email}</p>
        <span className="tag">
          {roleDetails[role].title} · fictional profile
        </span>
      </section>
      <section className="card">
        <h2>Your community</h2>
        <div className="setting-row">
          <div>
            <strong>Colombo neighbourhood</strong>
            <small>Pettah → Maradana catchment</small>
          </div>
          <Users size={20} />
        </div>
        <div className="setting-row">
          <div>
            <strong>Language</strong>
            <small>English. Sinhala / Tamil support is pending in V2.</small>
          </div>
          <Settings2 size={20} />
        </div>
        <Link className="setting-row" href={url(role, "activity")}>
          <div>
            <strong>Evening activity</strong>
            <small>Review confirmed updates and timestamps</small>
          </div>
          <ArrowRight size={18} />
        </Link>
        <Link className="setting-row" href={url(role, "impact")}>
          <div>
            <strong>Community impact</strong>
            <small>Recipient-confirmed deliveries and recognition</small>
          </div>
          <ChartNoAxesColumn size={20} />
        </Link>
      </section>
      <section className="card">
        <h2>About this demo</h2>
        <p>
          This fictional account is stored in this browser. Sessions and
          food-sharing activity do not synchronize across devices. There is no
          real authentication, SMS or live AI service.
        </p>
        <Link className="button secondary" href="/demo">
          <FlaskConical size={17} /> Competition demo controls
        </Link>
        <button
          className="button text"
          onClick={() => {
            logout();
            router.push("/login");
          }}
        >
          <LogOut size={17} /> Sign out
        </button>
      </section>
    </div>
  );
}
