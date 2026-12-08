'use client'

import { useMemo } from 'react'
import {
  BarChart as RBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell,
} from 'recharts'
import { Card, SectionHead, StatCard, Badge, Button, Empty } from '@/components/ui'
import {
  Database, SlidersHorizontal, Trophy, Activity, TrendingUp, Sparkles, Info, CheckCircle2,
} from 'lucide-react'
import type { SPKCalculationResult, Criteria, Alternative } from '@/lib/spk'

const BAR_COLORS = ['#3B82F6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6']

export function Dashboard({ calc, criteria, alternatives, onNavigate }: {
  calc: SPKCalculationResult
  criteria: Criteria[]
  alternatives: Alternative[]
  onNavigate: (tab: 'criteria' | 'alternatif' | 'ranking') => void
}) {
  const sorted = useMemo(() => [...calc.results].sort((a, b) => a.topsisRank - b.topsisRank), [calc.results])
  const top = sorted[0]
  const totalWeight = criteria.reduce((s, c) => s + c.weight, 0)
  const weightOk = Math.abs(totalWeight - 1) < 0.001
  const ready = criteria.length > 0 && alternatives.length > 0 && weightOk

  const chartData = sorted.map(r => ({
    name: r.alternativeName.length > 18 ? r.alternativeName.slice(0, 18) + '…' : r.alternativeName,
    TOPSIS: Number(r.topsisScore.toFixed(4)),
    SAW: Number(r.sawScore.toFixed(4)),
  }))

  const distData = useMemo(() => {
    const buckets = [
      { label: '0.00–0.20', min: 0, max: 0.2 },
      { label: '0.20–0.40', min: 0.2, max: 0.4 },
      { label: '0.40–0.60', min: 0.4, max: 0.6 },
      { label: '0.60–0.80', min: 0.6, max: 0.8 },
      { label: '0.80–1.00', min: 0.8, max: 1.01 },
    ]
    return buckets.map(b => ({
      label: b.label,
      count: calc.results.filter(r => r.topsisScore >= b.min && r.topsisScore < b.max).length,
    }))
  }, [calc.results])

  const top5 = sorted.slice(0, 5)
  const maxScore = top5.length ? top5[0].topsisScore : 1

  // Insight dihitung dari data aktual
  const insights: { text: string; tone: 'ok' | 'warn' | 'info' }[] = []
  if (top) {
    insights.push({ tone: 'ok', text: `${top.alternativeName} menempati peringkat 1 dengan nilai preferensi TOPSIS ${top.topsisScore.toFixed(4)}.` })
  }
  const agreement = calc.results.filter(r => r.topsisRank === r.sawRank).length
  insights.push({
    tone: agreement === calc.results.length && calc.results.length > 0 ? 'ok' : 'info',
    text: `${agreement} dari ${calc.results.length} alternatif memiliki peringkat identik pada metode TOPSIS dan SAW.`,
  })
  if (calc.results.length > 0) {
    const spread = Math.max(...calc.results.map(r => r.topsisScore)) - Math.min(...calc.results.map(r => r.topsisScore))
    insights.push({
      tone: spread < 0.1 ? 'warn' : 'info',
      text: spread < 0.1
        ? `Selisih nilai antar alternatif kecil (${spread.toFixed(4)}) — perbedaan laptop relatif sulit dibedakan.`
        : `Selisih nilai antar alternatif cukup jelas (${spread.toFixed(4)}), menunjukkan performa yang berbeda jelas.`,
    })
  }
  const costCrit = criteria.filter(c => c.type === 'cost')
  if (costCrit.length) {
    const heaviest = [...costCrit].sort((a, b) => b.weight - a.weight)[0]
    insights.push({ tone: 'info', text: `Kriteria cost dengan bobot terbesar: ${heaviest.name} (${(heaviest.weight * 100).toFixed(0)}%).` })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={Database} label="Total Alternatif" value={alternatives.length} hint="Laptop tersimpan" accent="bg-accent/10 text-accent" />
        <StatCard icon={SlidersHorizontal} label="Total Kriteria" value={criteria.length} hint={`Total bobot ${totalWeight.toFixed(2)}`} accent="bg-highlight/10 text-highlight" />
        <StatCard icon={Activity} label="Metode" value={<span className="text-2xl">TOPSIS + SAW</span>} hint="Perbandingan dua metode" accent="bg-success/10 text-success" />
        <StatCard icon={Trophy} label="Ranking Tertinggi" value={top ? <span className="text-lg leading-tight">{top.alternativeName}</span> : '—'} hint={top ? `Skor ${top.topsisScore.toFixed(4)}` : undefined} accent="bg-warning/10 text-warning" />
        <StatCard icon={CheckCircle2} label="Status" value={ready ? <span className="text-2xl text-success">Siap</span> : <span className="text-2xl text-warning">Perlu adjustment</span>} hint={weightOk ? 'Bobot valid' : 'Bobot harus total 1.00'} accent="bg-accent/10 text-accent" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <SectionHead
            title="Perbandingan Nilai TOPSIS vs SAW"
            subtitle="Nilai preferensi setiap alternatif pada dua metode"
            right={<Badge tone="neutral">{calc.results.length} alternatif</Badge>}
          />
          <div className="h-72 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RBarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--subtle)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} angle={-12} textAnchor="end" height={54} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--subtle)' }} tickLine={false} axisLine={false} domain={[0, 1]} />
                  <Tooltip
                    contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }}
                    formatter={(value: any) => (typeof value === 'number' ? value.toFixed(4) : String(value))}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="TOPSIS" fill="#3B82F6" radius={[6, 6, 0, 0]} maxBarSize={26} />
                  <Bar dataKey="SAW" fill="#06B6D4" radius={[6, 6, 0, 0]} maxBarSize={26} />
                </RBarChart>
              </ResponsiveContainer>
            ) : <Empty title="Belum ada data" desc="Tambahkan alternatif untuk melihat perbandingan." />}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHead title="Distribusi Nilai" subtitle="Sebaran skor TOPSIS antar alternatif" />
          <div className="h-72 w-full">
            {distData.some(d => d.count > 0) ? (
              <ResponsiveContainer width="100%" height="100%">
                <RBarChart data={distData} margin={{ top: 8, right: 8, left: -24, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--subtle)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: 'var(--subtle)' }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={44}>
                    {distData.map((_, i) => <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />)}
                  </Bar>
                </RBarChart>
              </ResponsiveContainer>
            ) : <Empty title="Belum ada data" desc="Distribusi muncul setelah perhitungan." />}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <SectionHead
            title="5 Laptop Terbaik"
            subtitle="Berdasarkan nilai preferensi TOPSIS"
            right={<Button variant="ghost" size="sm" onClick={() => onNavigate('ranking')}>Lihat ranking lengkap</Button>}
          />
          {top5.length === 0 ? (
            <Empty title="Belum ada alternatif" desc="Tambahkan data laptop pada menu Data Alternatif." />
          ) : (
            <ol className="space-y-3">
              {top5.map((r, i) => (
                <li key={r.alternativeId} className="flex items-center gap-3">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${i === 0 ? 'bg-accent text-white' : 'bg-surface-2 text-subtle'}`}>{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-ink">{r.alternativeName}</p>
                      <span className="shrink-0 tabular-nums text-xs text-subtle">{r.topsisScore.toFixed(4)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-highlight transition-all duration-500"
                        style={{ width: `${maxScore > 0 ? (r.topsisScore / maxScore) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>

        <Card className="p-5">
          <SectionHead title="Ringkasan Rekomendasi" subtitle="Rekomendasi laptop terbaik" />
          {top ? (
            <div>
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <div className="flex items-center gap-2 text-accent">
                  <Sparkles size={16} />
                  <span className="text-xs font-semibold uppercase tracking-wider">Pilihan Terbaik</span>
                </div>
                <p className="mt-2 font-bold text-ink">{top.alternativeName}</p>
                <p className="mt-1 text-xs text-subtle">
                  TOPSIS {top.topsisScore.toFixed(4)} · SAW {top.sawScore.toFixed(4)} · Rank #{top.topsisRank}
                </p>
              </div>
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-subtle">
                  <TrendingUp size={13} /> Insight
                </p>
                <ul className="space-y-2">
                  {insights.map((ins, i) => (
                    <li key={i} className="flex gap-2 text-xs leading-relaxed text-subtle">
                      <Info size={13} className="mt-0.5 shrink-0 text-accent/70" />
                      <span>{ins.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <Empty title="Belum ada rekomendasi" desc="Lengkapi data kriteria dan alternatif." />
          )}
        </Card>
      </div>
    </div>
  )
}