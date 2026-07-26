export default function DashboardPage() {
    return (
        <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
            <div className="mx-auto max-w-5xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/40">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Executive dashboard</p>
                <h1 className="mt-4 text-3xl font-semibold">Engineering metrics and product health</h1>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {[
                        ['Performance', '95+/100 Lighthouse target'],
                        ['Security', 'JWT, RBAC, rate limiting ready'],
                        ['Blockchain', 'Wallet auth and NFT demo flow'],
                    ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                            <p className="text-sm text-slate-400">{label}</p>
                            <p className="mt-2 text-lg font-medium">{value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
