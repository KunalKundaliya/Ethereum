"use client";

import { FormEvent, useState } from "react";

type LookupMode = "search" | "wallet" | "contract";
type Props = { mode: LookupMode };

const config: Record<LookupMode, { title: string; placeholder: string; button: string; description: string }> = {
  search: {
    title: "Search Ethereum",
    placeholder: "Block number or transaction hash",
    button: "Search",
    description: "Searches canonical Ethereum data through your configured JSON-RPC endpoint.",
  },
  wallet: {
    title: "Wallet snapshot",
    placeholder: "0x… wallet address",
    button: "Inspect wallet",
    description: "Reads current balance and transaction count. Standard JSON-RPC does not provide indexed transaction history.",
  },
  contract: {
    title: "Contract bytecode",
    placeholder: "0x… contract address",
    button: "Inspect bytecode",
    description: "Reads deployed bytecode from the latest block. This is not a vulnerability scan or source-code verification.",
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function Lookup({ mode }: Props) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const options = config[mode];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);
    setBusy(true);
    const params = mode === "search"
      ? new URLSearchParams({ mode, q: query.trim() })
      : new URLSearchParams({ mode, address: query.trim() });
    try {
      const response = await fetch(`/api/ethereum?${params.toString()}`, { cache: "no-store" });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message = isRecord(payload) && typeof payload.error === "string" ? payload.error : "Lookup failed.";
        throw new Error(message);
      }
      if (!isRecord(payload)) throw new Error("The RPC returned an unexpected response.");
      setResult(payload);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Lookup failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="lookup-layout">
      <section className="panel lookup-panel">
        <div className="panel-heading"><div><h2>{options.title}</h2><p>{options.description}</p></div><span className="panel-heading-icon">⌕</span></div>
        <form className="lookup-form" onSubmit={submit}>
          <label htmlFor="lookup-value">{mode === "search" ? "Block number or transaction hash" : "Ethereum address"}</label>
          <div className="lookup-input-row">
            <input id="lookup-value" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={options.placeholder} autoComplete="off" spellCheck={false} required />
            <button type="submit" disabled={busy || !query.trim()}>{busy ? <><span className="button-spinner" /> Loading</> : options.button}</button>
          </div>
          {error && <div className="inline-error" role="alert"><b>Lookup unavailable</b><span>{error}</span></div>}
        </form>
        {result && (
          <div className="lookup-result">
            {mode === "wallet" && (
              <>
                <div className="result-badge">LIVE ON-CHAIN READ</div>
                <div className="wallet-result"><span>Current balance</span><strong>{String(result.balanceEth)} <small>ETH</small></strong></div>
                <div className="result-facts">
                  <span><small>Transaction count (nonce)</small><b>{String(result.transactionCount)}</b></span>
                  <span><small>Address type</small><b>{result.isContract ? "Contract" : "Externally owned"}</b></span>
                  <span><small>Network source</small><b>{String(result.source)}</b></span>
                </div>
              </>
            )}
            {mode === "contract" && (
              <>
                <div className="result-badge">LIVE ON-CHAIN READ</div>
                <div className="wallet-result"><span>Deployed code</span><strong>{result.hasCode ? `${String(result.bytecodeBytes)} bytes` : "No code"}</strong></div>
                <div className="contract-warning">Bytecode presence does not indicate whether a contract is safe. No risk score or audit result is generated.</div>
                {typeof result.bytecode === "string" && result.bytecode !== "0x" && <pre className="code-preview">{result.bytecode.slice(0, 1000)}{result.bytecode.length > 1000 ? "…" : ""}</pre>}
              </>
            )}
            {mode === "search" && (
              <>
                <div className="result-badge">{String(result.kind).toUpperCase()} · LIVE RPC RESULT</div>
                <pre className="json-result">{JSON.stringify(result.data, null, 2)}</pre>
              </>
            )}
            <div className="result-source">Returned by {String(result.source ?? "Ethereum JSON-RPC")}</div>
          </div>
        )}
      </section>
      <aside className="panel side-note">
        <span className="side-note-icon">ⓘ</span>
        <h3>Read-only by design</h3>
        <p>These tools query public chain state. They never request a private key, connect a wallet, sign a message, or submit a transaction.</p>
        <div className="note-divider" />
        <p className="note-small">Results come directly from the RPC provider configured for this application. If no provider is configured, the lookup reports an error instead of showing sample values.</p>
      </aside>
    </div>
  );
}
