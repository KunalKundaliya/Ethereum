"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { modules } from "@/lib/modules";

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-frame">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Link className="brand" href="/" onClick={() => setSidebarOpen(false)}>
          <span className="brand-mark">Ξ</span>
          <span className="brand-name">ether<span>scope</span></span>
          <span className="brand-beta">BETA</span>
        </Link>
        <div className="workspace-select">
          <span className="workspace-avatar">E</span>
          <span className="workspace-label"><strong>Ethereum</strong><small>RPC-backed workspace</small></span>
          <span className="workspace-chevron">⌄</span>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {(["Workspace", "Intelligence", "Platform"] as const).map((group) => (
            <section className="nav-group" key={group}>
              <p className="nav-heading">{group}</p>
              {modules.filter((item) => item.group === group).map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    className={`nav-link ${active ? "nav-link-active" : ""}`}
                    href={item.href}
                    key={item.href}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                    <span>{item.title}</span>
                    {item.href === "/reports" && <span className="nav-soon">CSV</span>}
                  </Link>
                );
              })}
            </section>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="network-indicator"><i /> Ethereum data workspace</div>
          <div className="sidebar-profile">
            <span className="profile-avatar">AS</span>
            <span><strong>Analyst workspace</strong><small>Local session</small></span>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <main className="main-panel">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}>☰</button>
          <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{modules.find((item) => item.href === pathname)?.title ?? "Intelligence"}</strong></div>
          <div className="topbar-actions">
            <span className="chain-pill"><i /> Ethereum RPC</span>
            <span className="topbar-divider" />
            <button className="icon-button" aria-label="Help and documentation">?</button>
            <button className="profile-avatar top-avatar" aria-label="Local analyst profile">AS</button>
          </div>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
