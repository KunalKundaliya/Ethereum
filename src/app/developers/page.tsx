import Link from "next/link";

const endpoints = [
  { method: "GET", path: "/api/health", description: "Application health and RPC configuration status." },
  { method: "GET", path: "/api/ethereum?mode=overview", description: "Chain ID, head block, gas price, and latest block summary." },
  { method: "GET", path: "/api/ethereum?mode=search&q={block|hash}", description: "A block by number or transaction by 32-byte hash." },
  { method: "GET", path: "/api/ethereum?mode=wallet&address={address}", description: "Live wallet balance, nonce, and contract-code presence." },
  { method: "GET", path: "/api/ethereum?mode=contract&address={address}", description: "Deployed bytecode and byte length. Not a security audit." },
];

export default function DevelopersPage() {
  return (
    <>
      <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot" /> API REFERENCE</div><h1>Developer portal</h1><p className="page-subtitle">Read-only HTTP endpoints backed by your configured Ethereum JSON-RPC provider.</p></div></div>
      <section className="panel api-panel">
        <div className="panel-heading"><div><h2>Available endpoints</h2><p>No API key is required for local development. Do not expose this service publicly without adding authentication and rate limiting.</p></div></div>
        <div className="api-list">
          {endpoints.map((endpoint) => <div className="api-row" key={endpoint.path}><span className="api-method">{endpoint.method}</span><code>{endpoint.path}</code><span>{endpoint.description}</span></div>)}
        </div>
      </section>
      <section className="panel api-panel">
        <div className="panel-heading"><div><h2>Configure an RPC provider</h2><p>Set the server-side variable and restart the app. It is never sent to the browser.</p></div></div>
        <pre className="code-preview">ETHEREUM_RPC_URL=https://your-provider.example/v1/YOUR_KEY</pre>
        <p className="api-callout">Use a provider you trust. Keep credentials in server environment variables, never in <code>NEXT_PUBLIC_*</code> variables or committed files.</p>
        <div className="module-chips"><Link href="/explorer">Try block lookup <span>↗</span></Link><Link href="/wallet">Try wallet snapshot <span>↗</span></Link><Link href="/contracts">Try bytecode inspection <span>↗</span></Link></div>
      </section>
    </>
  );
}
