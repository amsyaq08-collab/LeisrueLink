import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeisureLink — Discover More",
  description: "Discover, book and enjoy experiences with LeisureLink.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
