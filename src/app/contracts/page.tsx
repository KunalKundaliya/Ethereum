import { Lookup } from "@/components/lookup";

export default function ContractsPage() {
  return (
    <>
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> CONTRACT INSPECTION</div><h1>Smart contract analyzer</h1><p className="page-subtitle">Inspect deployed code from the latest Ethereum block.</p></div>
        <span className="readonly-tag">BYTECODE ONLY</span>
      </div>
      <Lookup mode="contract" />
    </>
  );
}
