import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hon. Alexander Poure | Representative, District 1 – River Gee County",
    template: "%s | Rep. Poure – District 1, Liberia",
  },
  description: "Official website of Honorable Alexander Poure, Representative for District 1, River Gee County, Liberian House of Representatives.",
  keywords: ["Liberia", "House of Representatives", "River Gee County", "District 1", "Alexander Poure"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Office of Representative Alexander Poure",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
