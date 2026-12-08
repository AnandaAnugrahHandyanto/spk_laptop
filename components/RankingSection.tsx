'use client'

import { Card, SectionHead, Badge } from '@/components/ui'
import { Trophy, Award, Medal, Sparkles } from 'lucide-react'
import type { SPKCalculationResult, Criteria, Alternative } from '@/lib/spk'

const PODIUM = [
  { rank: 1, ring: 'ring-amber-400/40', bg: 'from-amber-400/15', text: 'text-amber-500', icon: Trophy, height: 'h-32', label: 'Juara' },
  { rank: 2, ring: 'ring-slate-400/40', bg: 'from-slate-400/15', text: 'text-slate-400', icon: Medal, height: 'h-24', label: 'Runner-up' },
  { rank: 3, ring: 'ring-orange-500/30', bg: 'from-orange-500/15', text: 'text-orange-600', icon: Award, height: 'h-20', label: 'Peringkat 3' },
]

export function RankingSection({ calc, criteria, alternatives }: { calc: SPKCalculationResult; criteria: Criteria[]; alternatives: Alternative[] }) {
  const sorted = [...calc.results].sort((a, b) => a.topsisRank - b.topsisRank)
  const top3 = sorted.slice(0, 3)

  // podium order: 2, 1, 3
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean)

  // alasan: kriteria di mana pemenang punya nilai terbaik
  const reasons = (altId: string) => {
    const idx = alternatives.findIndex(a => a.id === altId)
    if (idx < 0) return []
    return criteria.map(c => {
      const vals = alternatives.map(a => a.values[c.id] ?? 0)
      const best = c.type === 'cost' ? Math.min(...vals) : Math.max(...vals)
      const mine = alternatives[idx].values[c.id] ?? 0
      const isBest = c.type === 'cost' ? mine === best : mine === best
      return { name: c.name, isBest, value: mine, type: c.type }
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionHead title="Podium Peringkat Teratas" subtitle="Peringkat 1–3 berdasarkan metode TOPSIS" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          {podiumOrder.map((r) => {
            const p = PODIUM.find(x => x.rank === r.topsisRank)!
            const Icon = p.icon
            return (
              <Card key={r.alternativeId} className={`relative overflow-hidden bg-gradient-to-b ${p.bg} to-transparent ring-1 ${p.ring} p-6 text-center`}>
                <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface shadow-pop ${p.text}`}>
                  <Icon size={28} />
                </div>
                <p className="text-xs uppercase tracking-wider text-subtle">{p.label}</p>
                <p className="mt-1 font-semibold text-ink truncate">{r.alternativeName}</p>
                <p className="mt-1 text-sm tabular-nums text-subtle">TOPSIS {r.topsisScore.toFixed(4)} · SAW {r.sawScore.toFixed(4)}</p>
                <div className="mt-3 flex justify-center gap-2">
                  <Badge tone="neutral">#{r.topsisRank} TOPSIS</Badge>
                  <Badge tone="neutral">#{r.sawRank} SAW</Badge>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div>
        <SectionHead title="Rekomendasi Laptop Terbaik" subtitle="Alasan berdasarkan performa per kriteria" />
        {top3[0] && (
          <Card className="p-6 border-l-4 border-l-accent">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Sparkles size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-subtle">Pilihan Utama</p>
                <h3 className="mt-1 text-xl font-bold text-ink">{top3[0].alternativeName}</h3>
                <p className="mt-1 text-sm text-subtle">
                  Nilai preferensi TOPSIS <strong className="text-accent">{top3[0].topsisScore.toFixed(4)}</strong> · SAW <strong className="text-highlight">{top3[0].sawScore.toFixed(4)}</strong>
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {reasons(top3[0].alternativeId).map(r => (
                    <li key={r.name} className="flex items-center gap-2 text-sm">
                      <span className={`h-1.5 w-1.5 rounded-full ${r.isBest ? 'bg-success' : 'bg-subtle/40'}`} />
                      <span className={r.isBest ? 'text-ink font-medium' : 'text-subtle'}>{r.name}</span>
                      <span className="ml-auto tabular-nums text-subtle">{r.value}</span>
                      {r.isBest && <Badge tone="success">Terbaik</Badge>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}
      </div>

      <div>
        <SectionHead title="Ranking Lengkap" subtitle="Seluruh alternatif beserta nilai kedua metode" />
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Peringkat</th>
                <th className="text-left sticky-head">Alternatif</th>
                <th className="text-right sticky-head">Nilai TOPSIS</th>
                <th className="text-right sticky-head">Nilai SAW</th>
                <th className="text-right sticky-head">Rank SAW</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r, i) => (
                <tr key={r.alternativeId} className="even:bg-surface-2/40">
                  <td className="text-left">
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${i === 0 ? 'bg-accent text-white' : 'bg-surface-2 text-subtle'}`}>
                      {r.topsisRank}
                    </span>
                  </td>
                  <td className="text-left font-medium">{r.alternativeName}</td>
                  <td className="text-right tabular-nums text-accent font-semibold">{r.topsisScore.toFixed(4)}</td>
                  <td className="text-right tabular-nums text-highlight">{r.sawScore.toFixed(4)}</td>
                  <td className="text-right"><Badge tone="neutral">#{r.sawRank}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}