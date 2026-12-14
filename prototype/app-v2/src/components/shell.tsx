"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesColumn,
  Package,
  Route,
  UserRound,
  HandHeart,
} from "lucide-react";
import { useDemo } from "@/demo/provider";
import { type Role } from "@/demo/accounts";
import { Brand } from "./ui";
import { roleDetails } from "./auth";
import { Notifications } from "./notifications";
import { LevelBadge } from "./badges";
export const navigation = {
  donor: [
    { label: "Offers", screen: "home", icon: Package },
    { label: "Deliveries", screen: "deliveries", icon: Route },
    { label: "Impact", screen: "impact", icon: ChartNoAxesColumn },
    { label: "Profile", screen: "profile", icon: UserRound },
  ],
  volunteer: [
    { label: "Available", screen: "home", icon: HandHeart },
    { label: "My deliveries", screen: "deliveries", icon: Route },
    { label: "Impact", screen: "impact", icon: ChartNoAxesColumn },
    { label: "Profile", screen: "profile", icon: UserRound },
  ],
  recipient: [
    { label: "Browse", screen: "home", icon: HandHeart },
    { label: "My deliveries", screen: "delivery", icon: Package },
    { label: "Profile", screen: "profile", icon: UserRound },
  ],
};
export const url = (role: Role, screen = "home") =>
  "/" + role + (screen === "home" ? "" : "/" + screen);
export function Shell({
  role,
  screen,
  title,
  subtitle,
  deliveryId,
  children,
}: {
  role: Role;
  screen: string;
  title: string;
  subtitle: string;
  deliveryId?: string;
  children: React.ReactNode;
}) {
  const { account, ready, notice, state } = useDemo();
  const pickupChecks = role === "donor" ? state.deliveries.filter(d => ["pending_donor", "assigned"].includes(d.status)).length : 0;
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
              ? `You’re signed in as ${roleDetails[account.role].title}. This page is for ${roleDetails[role].title}.`
              : "Sign in to view your dashboard."}
          </p>
          <Link
            className="button primary"
            href={account ? url(account.role) : "/login"}
          >
            {account ? "Return to my home" : "Go to sign in"}
            <ArrowRight size={18} />
          </Link>
          <Link className="button secondary" href="/demo">
            Explore without signing up <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  const nav = navigation[role];
  const selectedDelivery = state.deliveries.find(d => d.id === deliveryId);
  const volunteerAvailable = role === "volunteer" && screen === "delivery" && selectedDelivery?.status === "reserved";
  const detailPage = screen === "delivery" && (role !== "recipient" || deliveryId !== undefined);
  const activeScreen = detailPage && role !== "recipient" ? volunteerAvailable ? "home" : "deliveries" : ["new", "edit", "offers", "runs", "food", "request", "chat"].includes(screen) ? "home" : ["activity", "account"].includes(screen) ? "profile" : screen;
  const backScreen = detailPage ? role === "recipient" ? "delivery" : volunteerAvailable ? "home" : "deliveries" : "home";
  const backLabel = detailPage ? volunteerAvailable ? "Available" : role === "donor" ? "Deliveries" : "My deliveries" : role === "recipient" ? "Browse" : role === "donor" ? "Offers" : "Available";
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <div className={`product-layout${role === "recipient" && screen === "chat" ? " recipient-chat-layout" : ""}`}>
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
                  {item.screen === "deliveries" && pickupChecks > 0 && <span className="pickup-count" aria-label={`${pickupChecks} handoffs need your attention`}>{pickupChecks}</span>}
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
            <div className="header-actions">
            {role !== "recipient" && <LevelBadge role={role}/>}
            <Notifications role={role} />
            <Link
              className="profile-button"
              aria-label="Open profile"
              href={url(role, "profile")}
            >
              {account.name.slice(0, 1).toUpperCase()}
            </Link>
            </div>
          </header>
          <main id="content" className="product-main">
            {screen !== "home" && (
              <Link href={url(role, backScreen)} className="back-link">
                <ArrowLeft size={15} /> Back to {backLabel}
              </Link>
            )}
            <div className="screen-heading">
              <div>
                <span className="eyebrow">
                  {screen === "home"
                    ? "FOOD RELAY · COLOMBO"
                    : roleDetails[role].title.toUpperCase()}
                </span>
                <h1>{title}</h1>
                <p>{subtitle}</p>
              </div>
            </div>
            {notice && (
              <p className="alert" role="status">
                {notice}
              </p>
            )}
            {children}
            <footer className="product-footer">
              <span><HandHeart size={16} /> Made for sharing, built with care.</span>
              <Link href="/demo">Reviewer tools</Link>
            </footer>
          </main>
          <nav className={`bottom-nav${nav.length === 4 ? " donor-nav" : ""}`} aria-label="Mobile navigation">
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
                  <span>{item.label}{item.screen === "deliveries" && pickupChecks > 0 && <> <b className="pickup-count" aria-label={`${pickupChecks} pickups need your check`}>{pickupChecks}</b></>}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
