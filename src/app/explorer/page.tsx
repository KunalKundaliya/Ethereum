import { Lookup } from "@/components/lookup";

export default function ExplorerPage() {
  return (
    <>
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> ON-CHAIN LOOKUP</div><h1>Blockchain explorer</h1><p className="page-subtitle">Resolve blocks and transactions from the Ethereum network.</p></div>
        <span className="readonly-tag">READ ONLY</span>
      </div>
      <Lookup mode="search" />
    </>
  );
}
