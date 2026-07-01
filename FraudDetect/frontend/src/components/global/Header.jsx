import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d2330]/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                <NavLink to="/" className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-lg font-bold text-white shadow-lg shadow-cyan-950/30">
                        F
                    </span>
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">Fraud Detect</p>
                        <p className="text-sm text-white/70">Fake review detection studio</p>
                    </div>
                </NavLink>

                <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
                    <NavLink to="/" className={({ isActive }) => isActive ? "rounded-full bg-white text-[#0d2330] px-4 py-2 text-sm font-semibold" : "rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"}>Home</NavLink>
                    <NavLink to="/modeltryitout" className={({ isActive }) => isActive ? "rounded-full bg-white text-[#0d2330] px-4 py-2 text-sm font-semibold" : "rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"}>Analyze</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header
