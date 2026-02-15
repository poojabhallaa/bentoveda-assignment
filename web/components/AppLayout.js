"use client";

import { useBentoShell } from "@/hooks/useBentoShell";

export default function AppLayout({ children }) {
    const isApp = useBentoShell();

    return (
        <div
            className="layout-container"
            style={isApp ? {
                display: 'flex',
                flexDirection: 'column',
                paddingTop: 'var(--bento-safe-top, 0px)'
            } : {}}
        >
            {!isApp && (
                <aside className="sidebar">
                    <div className="sidebar-logo">BENTOVEDA</div>
                    <nav>
                        <ul className="nav-links">
                            <li><a href="#" className="nav-item active">Dashboard</a></li>
                            <li><a href="#" className="nav-item">Projects</a></li>
                            <li><a href="#" className="nav-item">Team</a></li>
                            <li><a href="#" className="nav-item">Settings</a></li>
                        </ul>
                    </nav>
                </aside>
            )}

            <main className="main-content" style={isApp ? { padding: '1rem' } : {}}>
                {children}
            </main>

            {!isApp && (
                <footer className="footer">
                    <p>&copy; 2026 BentoVeda Inc. All rights reserved.</p>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Privacy Policy</a>
                        <a href="#" className="footer-link">Terms of Service</a>
                    </div>
                </footer>
            )}
        </div>
    );
}
