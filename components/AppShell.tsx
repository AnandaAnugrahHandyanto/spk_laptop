'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { Sun, Moon, Sparkles, ChevronLeft, ChevronRight, Menu } from 'lucide-react'
import { NAV, GROUPS, type Tab } from '@/lib/nav'
import clsx from 'clsx'

// ── Theme ────────────────────────────────────────────────────────
export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('spk_theme') as 'light' | 'dark' | null
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved ?? (prefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])

  const apply = (next: 'light' | 'dark') => {
    setTheme(next)
    localStorage.setItem('spk_theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
  }

  const toggleTheme = () => apply(theme === 'dark' ? 'light' : 'dark')

  return { theme, toggleTheme, setTheme: apply, mounted }
}

// ── Topbar ───────────────────────────────────────────────────────
export function Topbar({ activeTab, onMenuClick, theme, toggleTheme, query, onQueryChange }: {
  activeTab: Tab
  onMenuClick: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  query: string
  onQueryChange: (q: string) => void
}) {
  const nav = NAV.find(n => n.id === activeTab)
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface/80 px-4 backdrop-blur-lg sm:gap-4 sm:px-6">
      <button onClick={onMenuClick} className="btn-ghost p-2 lg:hidden" aria-label="Buka menu">
        <Menu size={20} />
      </button>

      <nav className="hidden min-w-0 items-center gap-2 text-sm sm:flex" aria-label="Breadcrumb">
        <span className="whitespace-nowrap text-subtle">SPK Laptop</span>
        <span className="text-subtle/50">/</span>
        <span className="truncate font-medium text-ink">{nav?.label}</span>
      </nav>

      <div className="relative ml-auto hidden w-full max-w-xs md:block">
        <input
          value={query}
          onChange={e => onQueryChange(e.target.value)}
          placeholder="Cari laptop…"
          aria-label="Pencarian"
          className="input h-9 pl-9 text-sm"
        />
        <Sparkles size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
      </div>

      <div className="ml-auto flex items-center gap-1.5 md:ml-0">
        <span className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-xs font-medium text-subtle lg:inline-flex">
          <Sparkles size={13} className="text-accent" /> TOPSIS + SAW
        </span>
        <button onClick={toggleTheme} className="btn-ghost p-2" aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}>
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  )
}

// ── Sidebar ──────────────────────────────────────────────────────
export function Sidebar({ activeTab, onSelect, collapsed, onToggleCollapse, mobileOpen, onCloseMobile }: {
  activeTab: Tab
  onSelect: (t: Tab) => void
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
}) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden animate-fade-in" onClick={onCloseMobile} />
      )}
      <aside className={clsx(
        'fixed left-0 top-0 z-50 flex h-full flex-col border-r border-line bg-sidebar transition-all duration-200',
        collapsed ? 'w-16' : 'w-64',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      )}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          {!collapsed && (
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-pop">
                <Sparkles size={17} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight text-ink">SPK Laptop</p>
                <p className="truncate text-[10px] leading-tight text-subtle">Decision Intelligence</p>
              </div>
            </div>
          )}
          <button onClick={onToggleCollapse} className="btn-ghost p-1.5" aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Navigasi utama">
          {GROUPS.map(group => (
            <div key={group} className={clsx(collapsed && 'hidden')}>
              <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-subtle/60">{group}</p>
              {NAV.filter(n => n.group === group).map(item => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => { onSelect(item.id); onCloseMobile() }}
                    className={clsx(
                      'group mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      active
                        ? 'bg-accent/10 text-accent shadow-[inset_2px_0_0_0_var(--accent)]'
                        : 'text-subtle hover:bg-surface-2 hover:text-ink',
                    )}
                    aria-current={active ? 'page' : undefined}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={18} className={active ? 'text-accent' : 'text-subtle group-hover:text-ink'} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-line p-3">
          <p className="text-center text-[11px] text-subtle/60">v2.0 — TOPSIS &amp; SAW</p>
        </div>
      </aside>
    </>
  )
}

// ── AppShell ─────────────────────────────────────────────────────
export function AppShell({ children, activeTab, onTabChange, collapsed, onCollapseChange, theme, toggleTheme, query, onQueryChange, mobileOpen, onCloseMobile, onMenuClick }: {
  children: ReactNode
  activeTab: Tab
  onTabChange: (t: Tab) => void
  collapsed: boolean
  onCollapseChange: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  query: string
  onQueryChange: (q: string) => void
  mobileOpen: boolean
  onCloseMobile: () => void
  onMenuClick: () => void
}) {
  return (
    <div className="min-h-screen bg-bg font-sans">
      <Sidebar
        activeTab={activeTab}
        onSelect={onTabChange}
        collapsed={collapsed}
        onToggleCollapse={onCollapseChange}
        mobileOpen={mobileOpen}
        onCloseMobile={onCloseMobile}
      />
      <div className={clsx('transition-all duration-200', collapsed ? 'lg:pl-16' : 'lg:pl-64')}>
        <Topbar
          activeTab={activeTab}
          onMenuClick={onMenuClick}
          theme={theme}
          toggleTheme={toggleTheme}
          query={query}
          onQueryChange={onQueryChange}
        />
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-6 lg:p-8" role="main">{children}</main>
      </div>
    </div>
  )
}