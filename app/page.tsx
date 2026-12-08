'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Alternative, Criteria } from '@/lib/spk'
import { AppShell, useTheme } from '@/components/AppShell'
import { calculateSPK } from '@/lib/spk'
import { loadData, saveData, getDefaults, type AppData } from '@/lib/storage'
import type { Tab } from '@/lib/nav'
import { Dashboard } from '@/components/Dashboard'
import { CriteriaSection } from '@/components/CriteriaSection'
import { AlternativesSection } from '@/components/AlternativesSection'
import { MatrixSection } from '@/components/MatrixSection'
import { TopsisSection } from '@/components/TopsisSection'
import { SawSection } from '@/components/SawSection'
import { CompareSection } from '@/components/CompareSection'
import { RankingSection } from '@/components/RankingSection'
import { SettingsSection } from '@/components/SettingsSection'
import { Toast } from '@/components/ui'

export default function Page() {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [data, setData] = useState<AppData>({ criteria: [], alternatives: [] })
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => { setData(loadData()); setLoaded(true) }, [])
  useEffect(() => { if (loaded) saveData(data) }, [data, loaded])

  const calc = useMemo(() => calculateSPK(data.criteria, data.alternatives), [data])

  const totalWeight = useMemo(() => data.criteria.reduce((s, c) => s + c.weight, 0), [data.criteria])

  const show = (text: string, tone: 'ok' | 'err' = 'ok') => setToast({ text, tone })

  const addCriteria = useCallback((c: Omit<Criteria, 'id'>) => {
    const id = 'c' + (data.criteria.length + 1)
    setData({ ...data, criteria: [...data.criteria, { ...c, id }] })
    show('Kriteria berhasil ditambahkan')
  }, [data])

  const updateCriteria = useCallback((id: string, u: Partial<Criteria>) => {
    setData({ ...data, criteria: data.criteria.map((c) => (c.id === id ? { ...c, ...u } : c)) })
  }, [data])

  const deleteCriteria = useCallback((id: string) => {
    setData({
      ...data,
      criteria: data.criteria.filter((c) => c.id !== id),
      alternatives: data.alternatives.map((a) => {
        const { [id]: removed, ...rest } = a.values
        return { ...a, values: rest }
      }),
    })
    show('Kriteria dihapus')
  }, [data])

  const addAlternative = useCallback(() => {
    const id = 'a' + (data.alternatives.length + 1)
    const values: Record<string, number> = {}
    data.criteria.forEach((c) => { values[c.id] = 0 })
    setData({ ...data, alternatives: [...data.alternatives, { id, name: 'Laptop Baru', values }] })
    show('Alternatif berhasil ditambahkan')
  }, [data])

  const updateAlternative = useCallback((id: string, u: Partial<Alternative>) => {
    setData({ ...data, alternatives: data.alternatives.map((a) => (a.id === id ? { ...a, ...u } : a)) })
  }, [data])

  const deleteAlternative = useCallback((id: string) => {
    setData({ ...data, alternatives: data.alternatives.filter((a) => a.id !== id) })
    show('Alternatif dihapus')
  }, [data])

  const updateCell = useCallback((altId: string, critId: string, value: number) => {
    setData({ ...data, alternatives: data.alternatives.map((a) =>
      a.id === altId ? { ...a, values: { ...a.values, [critId]: value } } : a
    ) })
  }, [data])

  const resetData = useCallback(() => {
    setData(getDefaults())
    show('Data dikembalikan ke bawaan')
  }, [])

  const exportJSON = useCallback(() => {
    const json = JSON.stringify(data, null, 2)
    navigator.clipboard.writeText(json).then(() => show('Data JSON disalin ke clipboard'))
  }, [data])

  const importJSON = useCallback((text: string) => {
    try {
      const parsed = JSON.parse(text)
      if (!Array.isArray(parsed.criteria) || !Array.isArray(parsed.alternatives)) throw new Error('Format tidak dikenal')
      setData(parsed)
      show('Data berhasil diimport')
    } catch (e) {
      show((e instanceof Error ? e.message : 'JSON tidak valid'), 'err')
    }
  }, [])

  if (!loaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg text-subtle">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent" />
      </div>
    )
  }

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      collapsed={collapsed}
      onCollapseChange={() => setCollapsed(!collapsed)}
      theme={theme}
      toggleTheme={toggleTheme}
      query={search}
      onQueryChange={setSearch}
      mobileOpen={mobileOpen}
      onCloseMobile={() => setMobileOpen(false)}
      onMenuClick={() => setMobileOpen(true)}
    >
      {activeTab === 'dashboard' && (
        <Dashboard calc={calc} criteria={data.criteria} alternatives={data.alternatives} onNavigate={setActiveTab} />
      )}
      {activeTab === 'criteria' && (
        <CriteriaSection
          criteria={data.criteria}
          onAdd={addCriteria}
          onUpdate={updateCriteria}
          onDelete={deleteCriteria}
          totalWeight={totalWeight}
        />
      )}
      {activeTab === 'alternatif' && (
        <AlternativesSection
          alternatives={data.alternatives}
          criteria={data.criteria}
          onAdd={addAlternative}
          onUpdate={updateAlternative}
          onDelete={deleteAlternative}
          onUpdateCell={updateCell}
        />
      )}
      {activeTab === 'matrix' && <MatrixSection calc={calc} alternatives={data.alternatives} />}
      {activeTab === 'topsis' && <TopsisSection calc={calc} alternatives={data.alternatives} criteria={data.criteria} />}
      {activeTab === 'saw' && <SawSection calc={calc} alternatives={data.alternatives} criteria={data.criteria} />}
      {activeTab === 'compare' && <CompareSection calc={calc} />}
      {activeTab === 'ranking' && <RankingSection calc={calc} criteria={data.criteria} alternatives={data.alternatives} />}
      {activeTab === 'settings' && (
        <SettingsSection
          onReset={resetData}
          onExport={exportJSON}
          onImport={importJSON}
          theme={theme}
          onToggleTheme={toggleTheme}
          countCriteria={data.criteria.length}
          countAlternatives={data.alternatives.length}
        />
      )}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </AppShell>
  )
}