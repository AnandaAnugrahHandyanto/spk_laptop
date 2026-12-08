'use client'

import { useState } from 'react'
import { Card, SectionHead, Button, Badge } from '@/components/ui'
import { Download, Upload, RefreshCw, Sun, Moon, AlertCircle } from 'lucide-react'

export function SettingsSection({ onReset, onExport, onImport, theme, onToggleTheme, countCriteria, countAlternatives }: {
  onReset: () => void
  onExport: () => void
  onImport: (json: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  countCriteria: number
  countAlternatives: number
}) {
  const [raw, setRaw] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <SectionHead title="Pengaturan Tampilan" subtitle="Preferensi tema aplikasi" />
        <Card className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <div>
              <p className="font-medium text-ink">Tema {theme === 'dark' ? 'Gelap' : 'Terang'}</p>
              <p className="text-sm text-subtle">Ganti tampilan aplikasi</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onToggleTheme}>
            Beralih ke mode {theme === 'dark' ? 'terang' : 'gelap'}
          </Button>
        </Card>
      </div>

      <div>
        <SectionHead title="Manajemen Data" subtitle="Ekspor, import, atau kembalikan ke data bawaan" />
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-5">
            <h3 className="font-semibold text-ink">Ekspor JSON</h3>
            <p className="mt-1 text-sm text-subtle">Salin seluruh data kriteria, alternatif, dan bobot ke clipboard.</p>
            <div className="mt-4 flex items-center gap-2">
              <Badge tone="neutral">{countCriteria} kriteria</Badge>
              <Badge tone="neutral">{countAlternatives} alternatif</Badge>
            </div>
            <Button size="sm" className="mt-4" onClick={onExport}><Download size={15} /> Ekspor</Button>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-ink">Reset ke Data Bawaan</h3>
            <p className="mt-1 text-sm text-subtle">Kembalikan seluruh data ke kondisi awal aplikasi.</p>
            {confirmReset ? (
              <div className="mt-4 flex items-center gap-2">
                <Button variant="danger" size="sm" onClick={() => { onReset(); setConfirmReset(false) }}>Ya, reset sekarang</Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>Batal</Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" className="mt-4" onClick={() => setConfirmReset(true)}>
                <RefreshCw size={15} /> Reset Data
              </Button>
            )}
          </Card>
        </div>
      </div>

      <div>
        <SectionHead title="Import JSON" subtitle="Tempel data JSON hasil ekspor untuk memulihkan state" />
        <Card className="p-5">
          <textarea
            value={raw}
            onChange={e => setRaw(e.target.value)}
            rows={5}
            placeholder='{ "criteria": [...], "alternatives": [...] }'
            className="input w-full font-mono text-xs"
          />
          <div className="mt-3 flex items-center gap-3">
            <Button size="sm" disabled={!raw.trim()} onClick={() => onImport(raw)}><Upload size={15} /> Import</Button>
            {raw.trim() && <span className="flex items-center gap-1 text-xs text-subtle"><AlertCircle size={13} /> Data lama akan ditimpa</span>}
          </div>
        </Card>
      </div>
    </div>
  )
}