import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Food Relay — A little surplus. A shared evening.",
  description:
    "A fictional Colombo food-sharing prototype. Connect surplus with community, one thoughtful handoff at a time.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
