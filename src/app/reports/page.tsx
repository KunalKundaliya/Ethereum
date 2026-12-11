"use client";

import { useState } from "react";

type Report = { network: string; chainId: string; blockNumber: number; gasPriceGwei: string; latestBlock: { number: number; hash: string; timestamp: number; transactionCount: number; gasUsed: string; gasLimit: string }; fetchedAt: string };

export default function ReportsPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function downloadSnapshot() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/ethereum?mode=overview", { cache: "no-store" });
      const payload: Report | { error?: string } = await response.json();
      if (!response.ok || !("latestBlock" in payload)) {
        throw new Error("error" in payload ? payload.error : "Could not fetch live network data.");
      }
      const rows = [
        ["metric", "value"],
        ["network", payload.network],
        ["chain_id", payload.chainId],
        ["block_number", payload.blockNumber],
        ["gas_price_gwei", payload.gasPriceGwei],
        ["latest_block_hash", payload.latestBlock.hash],
        ["latest_block_timestamp_utc", new Date(payload.latestBlock.timestamp * 1000).toISOString()],
        ["latest_block_transaction_count", payload.latestBlock.transactionCount],
        ["latest_block_gas_used", payload.latestBlock.gasUsed],
        ["latest_block_gas_limit", payload.latestBlock.gasLimit],
        ["snapshot_fetched_at_utc", payload.fetchedAt],
        ["data_source", "Ethereum JSON-RPC"],
      ];
      const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      link.download = `ethereum-snapshot-${payload.blockNumber}.csv`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not export a network snapshot.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot" /> DATA EXPORT</div><h1>Reports</h1><p className="page-subtitle">Create a timestamped export from live Ethereum network data.</p></div></div>
      <section className="panel report-card">
        <span className="report-icon">▧</span>
        <div><h2>Ethereum network snapshot</h2><p>Fetches a fresh RPC response at export time. Includes chain ID, block height, latest block details, and gas price. No demo values are included.</p></div>
        <button className="primary-button" onClick={downloadSnapshot} disabled={busy}>{busy ? <><span className="button-spinner" /> Fetching…</> : "Download CSV"}</button>
        {error && <div className="inline-error report-error" role="alert"><b>Export unavailable</b><span>{error}</span></div>}
      </section>
      <div className="report-disclaimer"><span>ⓘ</span><p>CSV export is available. PDF reports, scheduled exports, and historical data require additional report-generation and indexing services.</p></div>
    </>
  );
}
