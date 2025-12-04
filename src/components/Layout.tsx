import { ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-dark-bg to-dark-surface text-white font-sans selection:bg-primary-500/30">
            <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
                {children}
            </div>
        </div>
    );
}
