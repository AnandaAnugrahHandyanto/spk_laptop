'use client'

import { Card, SectionHead } from '@/components/ui'
import type { Alternative, SPKCalculationResult } from '@/lib/spk'

function NumCell({ v, highlight }: { v: number; highlight?: boolean }) {
  return (
    <td className={`text-right tabular-nums ${highlight ? 'text-accent font-semibold bg-accent/5' : ''}`}>
      {Number.isFinite(v) ? v.toFixed(4) : '—'}
    </td>
  )
}

export function MatrixSection({ calc, alternatives }: { calc: SPKCalculationResult; alternatives: Alternative[] }) {
  const t = calc.topsisDetails
  const names = (i: number) => alternatives[i]?.name ?? `Alt ${i + 1}`
  const tables = [
    { title: 'Matriks Keputusan (X)', sub: 'Nilai mentah tiap alternatif per kriteria', data: t.matrixX },
    { title: 'Matriks Normalisasi Euclidean (R)', sub: 'rᵢⱼ = xᵢⱼ / √Σxᵢⱼ²', data: t.matrixR },
    { title: 'Matriks Ternormalisasi Terbobot (Y)', sub: 'yᵢⱼ = wⱼ × rᵢⱼ', data: t.matrixY },
  ]
  return (
    <div className="space-y-8">
      {tables.map(tb => (
        <div key={tb.title}>
          <SectionHead title={tb.title} subtitle={tb.sub} />
          <Card className="overflow-x-auto">
            <table className="table-modern min-w-full">
              <thead>
                <tr>
                  <th className="text-left sticky-head">Alternatif</th>
                  {tb.data[0]?.map((_, j) => <th key={j} className="text-right sticky-head">C{j + 1}</th>)}
                </tr>
              </thead>
              <tbody>
                {tb.data.map((row, i) => (
                  <tr key={i} className={i % 2 ? 'bg-surface-2/40' : ''}>
                    <td className="text-left font-medium">{names(i)}</td>
                    {row.map((v, j) => <NumCell key={j} v={v} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      ))}
    </div>
  )
}