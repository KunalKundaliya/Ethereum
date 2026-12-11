import Link from "next/link";
import { notFound } from "next/navigation";
import { moduleDetails } from "@/lib/modules";

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const detail = moduleDetails[module];
  if (!detail) notFound();

  return (
    <>
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> PLATFORM MODULE</div><h1>{detail.title}</h1><p className="page-subtitle">{detail.description}</p></div>
      </div>
      <section className="panel module-status-card">
        <span className="module-status-icon">◈</span>
        <div><span className="detail-label">INTEGRATION STATUS</span><h2>{detail.status}</h2><p>This workspace does not return simulated AI, machine-learning, user, or alert data. Configure the required service before relying on these workflows.</p></div>
      </section>
      <section className="panel next-step-card">
        <h2>Available live tools</h2>
        <p>Use the integrated read-only Ethereum RPC tools for verifiable on-chain state.</p>
        <div className="module-chips"><Link href="/explorer">Block &amp; transaction lookup <span>↗</span></Link><Link href="/wallet">Wallet balance snapshot <span>↗</span></Link><Link href="/contracts">Contract bytecode lookup <span>↗</span></Link><Link href="/reports">Live CSV snapshot <span>↗</span></Link></div>
      </section>
    </>
  );
}
