import Link from 'next/link';

const metrics = [
    { label: 'Secure Auth', value: 'JWT + RBAC' },
    { label: 'Blockchain', value: 'Ethereum + SIWE' },
    { label: 'Performance', value: 'Next.js 15' },
    { label: 'Ops', value: 'Docker + CI/CD' },
];

export default function HomePage() {
    return (
        <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%)] px-6 py-16 text-slate-100">
            <div className="mx-auto flex max-w-6xl flex-col gap-10">
                <header className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/40">
                    <p className="w-fit rounded-full border border-cyan-600/40 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
                        Production-grade platform • Senior engineering showcase
                    </p>
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                                RepoTeams Platform: modular, secure, and blockchain-ready.
                            </h1>
                            <p className="mt-4 text-lg text-slate-300">
                                This monorepo demonstrates clean architecture, scalable APIs, modern frontend patterns, smart contracts, and DevOps readiness for high-caliber product engineering roles.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <Link href="/dashboard" className="rounded-xl bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400">
                                Open Dashboard
                            </Link>
                            <a href="http://localhost:4000/health" className="rounded-xl border border-slate-700 px-4 py-2 font-medium text-slate-200 transition hover:border-cyan-500">
                                API Health
                            </a>
                        </div>
                    </div>
                </header>

                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => (
                        <div key={metric.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                            <p className="text-sm text-slate-400">{metric.label}</p>
                            <p className="mt-2 text-xl font-semibold">{metric.value}</p>
                        </div>
                    ))}
                </section>

                <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
                        <h2 className="text-2xl font-semibold">Architecture highlights</h2>
                        <ul className="mt-4 space-y-3 text-slate-300">
                            <li>• Feature-based backend modules with service and controller separation.</li>
                            <li>• Next.js App Router with server/client boundary discipline.</li>
                            <li>• Prisma-ready relational data model and migration strategy.</li>
                            <li>• Smart contract foundation, wallet flow, and deployment scripts.</li>
                        </ul>
                    </div>
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
                        <h2 className="text-2xl font-semibold">Delivery stack</h2>
                        <ul className="mt-4 space-y-3 text-slate-300">
                            <li>• NestJS + TypeScript API</li>
                            <li>• Next.js 15 + Tailwind UI</li>
                            <li>• Hardhat + Ethereum contracts</li>
                            <li>• Docker + GitHub Actions</li>
                        </ul>
                    </div>
                </section>
            </div>
        </main>
    );
}
