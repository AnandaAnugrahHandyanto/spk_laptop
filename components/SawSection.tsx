'use client'

import { Card, SectionHead, Badge } from '@/components/ui'
import type { Alternative, SPKCalculationResult } from '@/lib/spk'

export function SawSection({ calc, alternatives, criteria }: { calc: SPKCalculationResult; alternatives: Alternative[]; criteria: { id: string; name: string; type: string }[] }) {
  const s = calc.sawDetails
  const names = (i: number) => alternatives[i]?.name ?? `Alt ${i + 1}`
  const ranking = calc.results
    .map((r, i) => ({ ...r, i }))
    .sort((a, b) => a.sawRank - b.sawRank)

  return (
    <div className="space-y-8">
      <div>
        <SectionHead title="Matriks Normalisasi SAW (R)" subtitle="Benefit: x/max · Cost: min/x" />
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Alternatif</th>
                {s.matrixR[0]?.map((_, j) => <th key={j} className="text-right sticky-head">{criteria[j]?.name ?? `C${j + 1}`}</th>)}
              </tr>
            </thead>
            <tbody>
              {s.matrixR.map((row, i) => (
                <tr key={i} className="even:bg-surface-2/40">
                  <td className="text-left font-medium">{names(i)}</td>
                  {row.map((v, j) => <td key={j} className="text-right tabular-nums">{v.toFixed(4)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div>
        <SectionHead title="Matriks Terbobot & Nilai Preferensi SAW" subtitle="Vᵢ = Σ (wⱼ × rᵢⱼ)" />
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Alternatif</th>
                {s.matrixWeighted[0]?.map((_, j) => <th key={j} className="text-right sticky-head">{criteria[j]?.name ?? `C${j + 1}`}</th>)}
                <th className="text-right sticky-head">Vᵢ</th>
                <th className="text-right sticky-head">Rank</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map(r => {
                const i = r.i
                return (
                  <tr key={r.alternativeId} className="even:bg-surface-2/40">
                    <td className="text-left font-medium">{r.alternativeName}</td>
                    {s.matrixWeighted[i].map((v, j) => <td key={j} className="text-right tabular-nums">{v.toFixed(4)}</td>)}
                    <td className="text-right tabular-nums font-semibold text-highlight">{r.sawScore.toFixed(4)}</td>
                    <td className="text-right"><Badge tone="neutral">#{r.sawRank}</Badge></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}