import { Lookup } from "@/components/lookup";

export default function WalletPage() {
  return (
    <>
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> ADDRESS INVESTIGATION</div><h1>Wallet analytics</h1><p className="page-subtitle">Inspect a wallet’s live balance and account state.</p></div>
        <span className="readonly-tag">NO SIGNING</span>
      </div>
      <Lookup mode="wallet" />
    </>
  );
}
