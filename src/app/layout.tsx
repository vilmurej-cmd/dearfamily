import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "DEAR FAMILY — Family Connection Hub", description: "Stay close to the people who matter most." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-[#FFF7ED] text-[#1A1A2E] font-sans text-[22px]">{children}</body></html>; }
