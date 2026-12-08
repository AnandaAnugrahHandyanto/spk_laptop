'use client'

import { Card, SectionHead, Badge } from '@/components/ui'
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'
import type { SPKCalculationResult } from '@/lib/spk'

export function CompareSection({ calc }: { calc: SPKCalculationResult }) {
  const rows = [...calc.results].sort((a, b) => a.topsisRank - b.topsisRank)
  return (
    <div>
      <SectionHead title="Perbandingan Hasil TOPSIS vs SAW" subtitle="Selisih peringkat (Δ) menandakan sensitivitas metode" />
      <Card className="overflow-x-auto">
        <table className="table-modern min-w-full">
          <thead>
            <tr>
              <th className="text-left sticky-head">Alternatif</th>
              <th className="text-right sticky-head">Skor TOPSIS</th>
              <th className="text-right sticky-head">Rank TOPSIS</th>
              <th className="text-right sticky-head">Skor SAW</th>
              <th className="text-right sticky-head">Rank SAW</th>
              <th className="text-right sticky-head">Δ Rank</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => {
              const DeltaIcon = r.deltaRank > 0 ? ArrowUpRight : r.deltaRank < 0 ? ArrowDownRight : Minus
              const deltaTone = r.deltaRank > 0 ? 'text-success' : r.deltaRank < 0 ? 'text-danger' : 'text-subtle'
              return (
                <tr key={r.alternativeId} className="even:bg-surface-2/40">
                  <td className="text-left font-medium">{r.alternativeName}</td>
                  <td className="text-right tabular-nums text-accent">{r.topsisScore.toFixed(4)}</td>
                  <td className="text-right"><Badge tone="neutral">#{r.topsisRank}</Badge></td>
                  <td className="text-right tabular-nums text-highlight">{r.sawScore.toFixed(4)}</td>
                  <td className="text-right"><Badge tone="neutral">#{r.sawRank}</Badge></td>
                  <td className={`text-right font-medium ${deltaTone}`}><span className="inline-flex items-center gap-1"><DeltaIcon size={14} />{Math.abs(r.deltaRank)}</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>
    </div>
  )
}