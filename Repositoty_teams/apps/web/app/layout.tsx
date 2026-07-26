import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'RepoTeams Platform',
    description: 'A production-grade full stack platform with blockchain and DevOps readiness.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
