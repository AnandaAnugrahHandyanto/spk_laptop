'use client'

import { useState } from 'react'
import { Badge, Button, Card, Empty, Input, Modal, SectionHead, Select } from '@/components/ui'
import { AlertCircle, CheckCircle2, Plus, Trash2, Pencil } from 'lucide-react'
import type { Criteria } from '@/lib/spk'

type Draft = { id: string; name: string; type: 'benefit' | 'cost'; weight: string }

export function CriteriaSection({ criteria, onAdd, onUpdate, onDelete, totalWeight }: {
  criteria: Criteria[]
  onAdd: (c: Omit<Criteria, 'id'>) => void
  onUpdate: (id: string, u: Partial<Criteria>) => void
  onDelete: (id: string) => void
  totalWeight: number
}) {
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Draft>({ id: '', name: '', type: 'benefit', weight: '0.1' })
  const [err, setErr] = useState('')

  const weightOk = Math.abs(totalWeight - 1) < 0.001

  const openAdd = () => {
    setEditId(null)
    setDraft({ id: '', name: '', type: 'benefit', weight: '0.1' })
    setErr('')
    setOpen(true)
  }

  const openEdit = (c: Criteria) => {
    setEditId(c.id)
    setDraft({ id: c.id, name: c.name, type: c.type, weight: String(c.weight) })
    setErr('')
    setOpen(true)
  }

  const submit = () => {
    const name = draft.name.trim()
    const w = parseFloat(draft.weight)
    if (!name) return setErr('Nama kriteria wajib diisi.')
    if (Number.isNaN(w) || w < 0) return setErr('Bobot harus angka positif (≥ 0).')
    if (w > 1) return setErr('Bobot tidak boleh melebihi 1.')
    if (editId) onUpdate(editId, { name, type: draft.type, weight: w })
    else onAdd({ name, type: draft.type, weight: w })
    setOpen(false)
  }

  return (
    <div>
      <SectionHead
        title="Data Kriteria"
        subtitle="Tentukan atribut penilaian, tipe, dan bobot setiap kriteria"
        right={
          <>
            <Badge tone={weightOk ? 'success' : 'warning'}>
              Total bobot {totalWeight.toFixed(3)} {weightOk ? '✓' : '(harus 1.000)'}
            </Badge>
            <Button size="sm" onClick={openAdd}><Plus size={15} /> Tambah Kriteria</Button>
          </>
        }
      />

      <Card className="overflow-x-auto">
        {criteria.length === 0 ? (
          <Empty title="Belum ada kriteria" desc="Tambahkan kriteria pertama untuk memulai penilaian." />
        ) : (
          <table className="table-modern min-w-full">
            <thead>
              <tr>
                <th className="text-left sticky-head w-12">#</th>
                <th className="text-left sticky-head">Nama Kriteria</th>
                <th className="text-left sticky-head">Tipe</th>
                <th className="text-right sticky-head">Bobot</th>
                <th className="text-right sticky-head">Bobot Ternormalisasi</th>
                <th className="text-right sticky-head w-28">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((c, i) => {
                const norm = totalWeight > 0 ? c.weight / totalWeight : 0
                return (
                  <tr key={c.id} className="even:bg-surface-2/40">
                    <td className="text-left tabular-nums text-subtle">{i + 1}</td>
                    <td className="text-left font-medium text-ink">{c.name}</td>
                    <td className="text-left">
                      <Badge tone={c.type === 'cost' ? 'warning' : 'success'}>
                        {c.type === 'cost' ? 'Cost ↓' : 'Benefit ↑'}
                      </Badge>
                    </td>
                    <td className="text-right tabular-nums text-ink">{c.weight.toFixed(3)}</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-2">
                          <div className="h-full rounded-full bg-accent" style={{ width: `${norm * 100}%` }} />
                        </div>
                        <span className="tabular-nums text-xs text-subtle w-12 text-right">{(norm * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="inline-flex gap-1.5">
                        <Button variant="outline" size="sm" onClick={() => openEdit(c)} aria-label={`Edit ${c.name}`}>
                          <Pencil size={13} />
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => onDelete(c.id)} aria-label={`Hapus ${c.name}`}>
                          <Trash2 size={13} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </Card>

      <p className="mt-3 text-xs text-subtle">
        Bobot dinormalisasi otomatis saat perhitungan (total bobot tidak wajib tepat 1,00).
        <span className="ml-1 text-subtle/70">Cost = semakin kecil semakin baik · Benefit = semakin besar semakin baik.</span>
      </p>

      <Modal open={open} onClose={() => setOpen(false)} title={editId ? 'Edit Kriteria' : 'Tambah Kriteria'} width="max-w-lg">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-subtle">Nama Kriteria</label>
            <Input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} placeholder="Contoh: Kualitas Layar" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-subtle">Tipe Kriteria</label>
            <Select value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value as 'benefit' | 'cost' })}>
              <option value="benefit">Benefit — semakin besar semakin baik</option>
              <option value="cost">Cost — semakin kecil semakin baik</option>
            </Select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-subtle">Bobot (0.00 – 1.00)</label>
            <Input type="number" step="0.01" min="0" max="1" value={draft.weight} onChange={e => setDraft({ ...draft, weight: e.target.value })} />
          </div>

          {err && (
            <p className="flex items-center gap-1.5 rounded-lg border border-danger/25 bg-danger/5 px-3 py-2 text-xs text-danger">
              <AlertCircle size={14} /> {err}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Batal</Button>
            <Button size="sm" onClick={submit}>
              <CheckCircle2 size={15} /> {editId ? 'Simpan Perubahan' : 'Tambah Kriteria'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}