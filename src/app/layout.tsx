import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ethscope — Ethereum Intelligence",
  description: "Ethereum network intelligence and on-chain investigation workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><Suspense fallback={<div className="shell-loading" aria-busy="true" />}><AppShell>{children}</AppShell></Suspense></body>
    </html>
  );
}
