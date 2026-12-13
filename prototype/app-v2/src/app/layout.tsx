import type { Metadata } from "next";
import { DemoProvider } from "@/demo/provider";
import "./globals.css";
export const metadata: Metadata = {
  title: "Food Relay · A little surplus, a shared evening",
  description:
    "Share surplus food, arrange a pickup and follow each handoff with Food Relay.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
