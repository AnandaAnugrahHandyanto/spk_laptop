'use client'

import { Card, SectionHead, Badge } from '@/components/ui'
import type { Alternative, SPKCalculationResult } from '@/lib/spk'

function Cell({ v, best }: { v: number; best?: boolean }) {
  return (
    <td className={`text-right tabular-nums ${best ? 'text-success font-semibold bg-success/5' : ''}`}>
      {Number.isFinite(v) ? v.toFixed(4) : '—'}
    </td>
  )
}

export function TopsisSection({ calc, alternatives, criteria }: { calc: SPKCalculationResult; alternatives: Alternative[]; criteria: { id: string; name: string; type: string }[] }) {
  const t = calc.topsisDetails
  const names = (i: number) => alternatives[i]?.name ?? `Alt ${i + 1}`
  const ranking = calc.results
    .map((r, i) => ({ ...r, i }))
    .sort((a, b) => a.topsisRank - b.topsisRank)

  return (
    <div className="space-y-8">
      <div>
        <SectionHead title="Solusi Ideal Positif & Negatif (TOPSIS)" subtitle="Dihitung dari matriks Y ternormalisasi terbobot" />
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Kriteria</th>
                {criteria.map(c => <th key={c.id} className="text-right sticky-head">{c.name} <Badge tone={c.type as 'benefit' | 'cost'}>{c.type === 'cost' ? '↓' : '↑'}</Badge></th>)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left font-medium">Ideal Positif (A⁺)</td>
                {t.idealPositive.map((v, j) => <Cell key={j} v={v} best />)}
              </tr>
              <tr className="bg-surface-2/40">
                <td className="text-left font-medium">Ideal Negatif (A⁻)</td>
                {t.idealNegative.map((v, j) => <Cell key={j} v={v} />)}
              </tr>
            </tbody>
          </table>
        </Card>
      </div>

      <div>
        <SectionHead title="Jarak ke Solusi Ideal & Nilai Preferensi" subtitle="D⁺, D⁻, dan Vᵢ = D⁻ / (D⁺ + D⁻)" />
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Alternatif</th>
                <th className="text-right sticky-head">D⁺</th>
                <th className="text-right sticky-head">D⁻</th>
                <th className="text-right sticky-head">Vᵢ (Preferensi)</th>
                <th className="text-right sticky-head">Rank</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map(r => (
                <tr key={r.alternativeId} className="even:bg-surface-2/40">
                  <td className="text-left font-medium">{r.alternativeName}</td>
                  <td className="text-right tabular-nums">{t.dPlus[r.i].toFixed(4)}</td>
                  <td className="text-right tabular-nums">{t.dMinus[r.i].toFixed(4)}</td>
                  <td className="text-right tabular-nums font-semibold text-accent">{r.topsisScore.toFixed(4)}</td>
                  <td className="text-right"><Badge tone="neutral">#{r.topsisRank}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}