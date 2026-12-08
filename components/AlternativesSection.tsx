'use client'

import { useState } from 'react'
import { Badge, Button, Card, Empty, Input, Modal, SectionHead } from '@/components/ui'
import { CheckCircle2, Plus, Trash2, Cpu, Battery, Weight, MemoryStick, Eye } from 'lucide-react'
import type { Alternative, Criteria } from '@/lib/spk'

export function AlternativesSection({ alternatives, criteria, onAdd, onUpdate, onDelete, onUpdateCell }: {
  alternatives: Alternative[]
  criteria: Criteria[]
  onAdd: () => void
  onUpdate: (id: string, u: Partial<Alternative>) => void
  onDelete: (id: string) => void
  onUpdateCell: (altId: string, critId: string, v: number) => void
}) {
  const [view, setView] = useState<'grid' | 'table'>('grid')
  const [detail, setDetail] = useState<Alternative | null>(null)

  const label = (id: string) => criteria.find(c => c.id === id)?.name ?? id
  const typeOf = (id: string) => criteria.find(c => c.id === id)?.type ?? 'benefit'
  const val = (a: Alternative, id: string) => a.values[id] ?? 0

  return (
    <div>
      <SectionHead
        title="Data Alternatif"
        subtitle="Kelola laptop yang dinilai dan nilai setiap kriteria"
        right={
          <>
            <div className="flex rounded-lg border border-line p-0.5">
              <button onClick={() => setView('grid')} className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${view === 'grid' ? 'bg-accent text-white' : 'text-subtle hover:text-ink'}`}>Katalog</button>
              <button onClick={() => setView('table')} className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${view === 'table' ? 'bg-accent text-white' : 'text-subtle hover:text-ink'}`}>Tabel</button>
            </div>
            <Button size="sm" onClick={onAdd}><Plus size={15} /> Tambah Laptop</Button>
          </>
        }
      />

      {alternatives.length === 0 ? (
        <Card><Empty title="Belum ada alternatif" desc="Tambahkan laptop pertama untuk memulai penilaian." /></Card>
      ) : view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {alternatives.map(alt => (
            <Card key={alt.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold leading-snug text-ink">{alt.name}</h3>
                <Badge tone="neutral">{alt.id.toUpperCase()}</Badge>
              </div>

              <dl className="mt-4 space-y-2.5">
                {criteria.map(c => {
                  const Icon = c.name.toLowerCase().includes('harga') ? Cpu
                    : c.name.toLowerCase().includes('ram') ? MemoryStick
                    : c.name.toLowerCase().includes('baterai') ? Battery
                    : c.name.toLowerCase().includes('portabilitas') || c.name.toLowerCase().includes('berat') ? Weight
                    : Cpu
                  return (
                    <div key={c.id} className="flex items-center gap-2.5">
                      <Icon size={14} className="shrink-0 text-subtle" />
                      <dt className="min-w-0 flex-1 truncate text-xs text-subtle">{c.name}</dt>
                      <dd className="tabular-nums text-sm font-medium text-ink">{val(alt, c.id)}</dd>
                    </div>
                  )
                })}
              </dl>

              <div className="mt-5 flex gap-2 border-t border-line pt-4">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => setDetail(alt)}>
                  <Eye size={14} /> Detail
                </Button>
                <Button variant="danger" size="sm" onClick={() => onDelete(alt.id)} aria-label={`Hapus ${alt.name}`}>
                  <Trash2 size={14} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-x-auto">
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head">Nama Laptop</th>
                {criteria.map(c => (
                  <th key={c.id} className="text-right sticky-head">
                    <span className="inline-flex flex-col items-end gap-1">
                      {c.name}
                      <Badge tone={c.type === 'cost' ? 'warning' : 'success'}>{c.type === 'cost' ? '↓ Cost' : '↑ Benefit'}</Badge>
                    </span>
                  </th>
                ))}
                <th className="text-right sticky-head w-20">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {alternatives.map((alt, i) => (
                <tr key={alt.id} className="even:bg-surface-2/40">
                  <td className="text-left">
                    <Input
                      value={alt.name}
                      onChange={e => onUpdate(alt.id, { name: e.target.value })}
                      className="text-sm font-medium"
                      aria-label={`Nama laptop baris ${i + 1}`}
                    />
                  </td>
                  {criteria.map(c => (
                    <td key={c.id} className="text-right">
                      <Input
                        type="number"
                        step="0.01"
                        min={0}
                        value={alt.values[c.id] ?? 0}
                        onChange={e => onUpdateCell(alt.id, c.id, parseFloat(e.target.value) || 0)}
                        className="ml-auto w-24 text-right tabular-nums"
                        aria-label={`${alt.name} ${c.name}`}
                      />
                    </td>
                  ))}
                  <td className="text-right">
                    <Button variant="danger" size="sm" onClick={() => onDelete(alt.id)} aria-label={`Hapus ${alt.name}`}>
                      <Trash2 size={13} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name ?? ''} width="max-w-xl">
        {detail && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {criteria.map(c => {
                const best = criteria.length
                  ? (() => {
                      const vals = alternatives.map(a => a.values[c.id] ?? 0)
                      const b = c.type === 'cost' ? Math.min(...vals) : Math.max(...vals)
                      return (detail.values[c.id] ?? 0) === b
                    })()
                  : false
                return (
                  <div key={c.id} className="rounded-xl border border-line bg-surface-2/40 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-subtle">{c.name}</p>
                      {best && <Badge tone="success">Terbaik</Badge>}
                    </div>
                    <p className="mt-1.5 text-xl font-bold tabular-nums text-ink">{val(detail, c.id)}</p>
                    <p className="text-[11px] text-subtle">{c.type === 'cost' ? 'Cost — nilai lebih kecil lebih baik' : 'Benefit — nilai lebih besar lebih baik'}</p>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setDetail(null)}>Tutup</Button>
              <Button size="sm" onClick={() => { setDetail(null) }}><CheckCircle2 size={15} /> Selesai</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}