import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "CASTORA — Casting & Talent Agency (Demo)", description: "A fictional premium casting and talent agency. Portfolio demonstration project." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="font-sans"><Nav /><main id="main">{children}</main><Footer /></body></html>);
}
