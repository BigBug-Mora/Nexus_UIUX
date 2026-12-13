import type { Metadata } from "next";
import { DemoProvider } from "@/demo/provider";
import "./globals.css";
export const metadata: Metadata = {
  title: "Food Relay · A little surplus, a shared evening",
  description:
    "Food Relay version two: a mobile-first food-sharing prototype with demo sign-in and focused role journeys.",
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
