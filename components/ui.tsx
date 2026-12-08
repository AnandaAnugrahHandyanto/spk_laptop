'use client'

import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'
import { CheckCircle2, AlertCircle, Info, X, type LucideIcon } from 'lucide-react'

// ─── Badge ────────────────────────────────────────────────────────
export function Badge({ tone = 'neutral', children }: { tone?: 'benefit' | 'cost' | 'neutral' | 'success' | 'warning' | 'danger'; children: ReactNode }) {
  const map = {
    benefit: 'bg-success/10 text-success border-success/20',
    cost: 'bg-warning/10 text-warning border-warning/20',
    neutral: 'bg-accent/10 text-accent border-accent/20',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
  }
  return <span className={`badge border ${map[tone]}`}>{children}</span>
}

// ─── Card ─────────────────────────────────────────────────────────
export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`card card-hover ${className}`}>{children}</div>
}

// ─── Button ───────────────────────────────────────────────────────
export function Button({
  variant = 'primary', size = 'md', className = '', children, ...rest
}: {
  variant?: 'primary' | 'ghost' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = { primary: 'btn-primary', ghost: 'btn-ghost', outline: 'btn-outline', danger: 'btn-danger' }[variant]
  const s = { sm: 'px-2.5 py-1.5 text-xs', md: 'px-3.5 py-2 text-sm', lg: 'px-5 py-2.5 text-base' }[size]
  return <button className={`btn ${v} ${s} ${className}`} {...rest}>{children}</button>
}

// ─── Input ────────────────────────────────────────────────────────
export function Input({ className = '', ...rest }: { className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`input ${className}`} {...rest} />
}

// ─── Select ───────────────────────────────────────────────────────
export function Select({ className = '', children, ...rest }: { className?: string; children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`input ${className}`} {...rest}>{children}</select>
}

// ─── SectionHead ──────────────────────────────────────────────────
export function SectionHead({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-subtle">{subtitle}</p>}
      </div>
      {right && <div className="flex flex-wrap items-center gap-2">{right}</div>}
    </div>
  )
}

// ─── StatCard ─────────────────────────────────────────────────────
export function StatCard({ icon: Icon, label, value, hint, accent }: { icon: LucideIcon; label: string; value: ReactNode; hint?: string; accent: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-subtle">{label}</p>
          <div className="mt-2 text-3xl font-bold tracking-tight text-ink">{value}</div>
          {hint && <p className="mt-1 text-xs text-subtle">{hint}</p>}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={20} />
        </div>
      </div>
    </Card>
  )
}

// ─── Empty ────────────────────────────────────────────────────────
export function Empty({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-subtle"><Info size={22} /></div>
      <p className="font-medium text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-subtle">{desc}</p>
    </div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = 'max-w-2xl' }: { open: boolean; onClose: () => void; title: string; children: ReactNode; width?: string }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className={`card w-full ${width} max-h-[90vh] overflow-auto p-6 animate-scale-in`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-ink">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-subtle hover:bg-surface-2 hover:text-ink" aria-label="Tutup"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ─── Toast ────────────────────────────────────────────────────────
export function Toast({ msg, onClose }: { msg: { text: string; tone: 'ok' | 'err' }; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 2800); return () => clearTimeout(t) }, [onClose])
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      <div className={`pointer-events-auto flex items-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-pop animate-toast-in ${msg.tone === 'ok' ? 'border-success/30 bg-surface text-ink' : 'border-danger/30 bg-surface text-ink'}`}>
        {msg.tone === 'ok' ? <CheckCircle2 size={16} className="text-success" /> : <AlertCircle size={16} className="text-danger" />}
        <span>{msg.text}</span>
      </div>
    </div>
  )
}