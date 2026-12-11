"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Overview = {
  network: string;
  chainId: string;
  blockNumber: number;
  gasPriceGwei: string;
  latestBlock: { number: number; hash: string; timestamp: number; transactionCount: number; gasUsed: string; gasLimit: string };
  source: string;
  fetchedAt: string;
};

function shortHash(hash: string) {
  return `${hash.slice(0, 10)}…${hash.slice(-8)}`;
}

export function Dashboard() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch("/api/ethereum?mode=overview", { cache: "no-store" });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Could not load Ethereum network data.");
        if (active) {
          setData(result);
          setError("");
        }
      } catch (reason) {
        if (active) setError(reason instanceof Error ? reason.message : "Could not load Ethereum network data.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), 15_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const gasUsage = data ? Number(BigInt(data.latestBlock.gasUsed)) / Number(BigInt(data.latestBlock.gasLimit)) * 100 : 0;
  const updatedTime = data ? new Date(data.fetchedAt).toLocaleTimeString() : "";

  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> ETHEREUM INTELLIGENCE</div>
          <h1>Network overview</h1>
          <p className="page-subtitle">A live view of Ethereum, sourced directly from your configured RPC.</p>
        </div>
        <div className="update-status">
          <span className={`live-dot ${data ? "" : "live-dot-muted"}`} />
          {data ? `Updated ${updatedTime}` : "Waiting for RPC"}
          <span className="update-separator">·</span>
          <span>Refreshes every 15s</span>
        </div>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span className="alert-icon">!</span>
          <div><strong>Ethereum data unavailable</strong><p>{error}</p></div>
          {error.includes("ETHEREUM_RPC_URL") && <Link href="/developers">Configure RPC →</Link>}
        </div>
      )}

      <section className="metrics-grid" aria-label="Ethereum network metrics">
        <article className="metric-card">
          <div className="metric-top"><span>Latest block</span><span className="metric-symbol purple">◈</span></div>
          <div className="metric-value">{loading ? <span className="skeleton skeleton-number" /> : data ? `#${data.blockNumber.toLocaleString()}` : "—"}</div>
          <div className="metric-foot"><span className="metric-caption">{data?.network ?? "Connected network head"}</span><span className={`metric-trend ${data ? "" : "neutral"}`}>{data ? "LIVE" : "NO DATA"}</span></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span>Gas price</span><span className="metric-symbol orange">⛽</span></div>
          <div className="metric-value">{loading ? <span className="skeleton skeleton-number" /> : data ? <>{data.gasPriceGwei}<small className="metric-unit">Gwei</small></> : "—"}</div>
          <div className="metric-foot"><span className="metric-caption">eth_gasPrice · latest quote</span><span className="metric-trend neutral">{data ? "LIVE" : "NO DATA"}</span></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span>Transactions in latest block</span><span className="metric-symbol blue">⇄</span></div>
          <div className="metric-value">{loading ? <span className="skeleton skeleton-number" /> : data ? data.latestBlock.transactionCount.toLocaleString() : "—"}</div>
          <div className="metric-foot"><span className="metric-caption">Block #{data?.latestBlock.number.toLocaleString() ?? "—"}</span><span className="metric-trend neutral">{data ? "LIVE" : "NO DATA"}</span></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span>Block gas used</span><span className="metric-symbol green">▥</span></div>
          <div className="metric-value">{loading ? <span className="skeleton skeleton-number" /> : data ? <>{gasUsage.toFixed(1)}<small className="metric-unit">%</small></> : "—"}</div>
          <div className="metric-foot"><span className="metric-caption">Latest block utilization</span><span className="metric-trend neutral">{data ? "LIVE" : "NO DATA"}</span></div>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel network-panel">
          <div className="panel-heading">
            <div><h2>Latest block</h2><p>Canonical head returned by the configured RPC when available</p></div>
            <span className="source-tag"><i /> {data?.network ?? "Ethereum RPC"}</span>
          </div>
          {loading && <div className="panel-loading"><span className="spinner" /> Fetching canonical block data…</div>}
          {!loading && data && (
            <div className="block-visual">
              <div className="block-orbit"><span>Ξ</span><i /><b /></div>
              <div className="block-details">
                <span className="detail-label">BLOCK HEIGHT</span>
                <strong>#{data.latestBlock.number.toLocaleString()}</strong>
                <span className="block-hash">{shortHash(data.latestBlock.hash)}</span>
                <div className="block-facts">
                  <span><small>Timestamp</small><b>{new Date(data.latestBlock.timestamp * 1000).toLocaleTimeString()}</b></span>
                  <span><small>Transactions</small><b>{data.latestBlock.transactionCount.toLocaleString()}</b></span>
                  <span><small>Gas used</small><b>{gasUsage.toFixed(1)}%</b></span>
                </div>
              </div>
            </div>
          )}
          {!loading && !data && !error && <div className="empty-state">No block data returned by the configured RPC.</div>}
          <div className="panel-footer">
            <span>{data ? <>Data source: <b>Ethereum JSON-RPC</b></> : "Source will appear after a successful RPC response"}</span>
            <Link href="/explorer">Open explorer <span>→</span></Link>
          </div>
        </article>

        <article className="panel quick-panel">
          <div className="panel-heading"><div><h2>Investigate</h2><p>Jump into a live network lookup</p></div><span className="panel-heading-icon">⌕</span></div>
          <Link className="quick-link" href="/explorer"><span className="quick-icon violet">⌕</span><span><b>Explore a block or transaction</b><small>Resolve it against Ethereum RPC</small></span><i>→</i></Link>
          <Link className="quick-link" href="/wallet"><span className="quick-icon blue">◉</span><span><b>Inspect a wallet</b><small>Read current balance and nonce</small></span><i>→</i></Link>
          <Link className="quick-link" href="/contracts"><span className="quick-icon orange">⌘</span><span><b>Inspect contract bytecode</b><small>Read on-chain deployed code</small></span><i>→</i></Link>
          <div className="quick-note"><span>ⓘ</span><p>Reads only public chain data. No wallet connection or transaction signing is used.</p></div>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel status-panel">
          <div className="panel-heading"><div><h2>Data integrity</h2><p>Where this dashboard’s numbers come from</p></div><span className="integrity-icon">✓</span></div>
          <div className="integrity-row"><span><i className={data ? "status-dot connected" : "status-dot"} /> RPC connection</span><b>{data ? "Connected" : "Not connected"}</b></div>
          <div className="integrity-row"><span><i className="status-dot neutral-dot" /> AI analysis</span><b className="muted-status">Not configured</b></div>
          <div className="integrity-row"><span><i className="status-dot neutral-dot" /> ML risk scores</span><b className="muted-status">Not configured</b></div>
        </article>
        <article className="panel modules-panel">
          <div className="panel-heading"><div><h2>Platform modules</h2><p>Explore the available workspaces</p></div><Link className="subtle-link" href="/developers">View API info →</Link></div>
          <div className="module-chips">
            <Link href="/explorer">Explorer <span>↗</span></Link><Link href="/wallet">Wallet analytics <span>↗</span></Link>
            <Link href="/contracts">Contract analyzer <span>↗</span></Link><Link href="/research">AI research <span>↗</span></Link>
            <Link href="/fraud">Fraud detection <span>↗</span></Link><Link href="/reports">Reports <span>↗</span></Link>
          </div>
        </article>
      </section>
      <footer className="page-footer"><span>Ethscope · Ethereum intelligence workspace</span><span>{data ? `Source: ${data.source} · Chain ID ${data.chainId}` : "No sample blockchain data is shown"} <i>·</i> Not financial advice</span></footer>
    </>
  );
}
