import {
  LayoutDashboard, SlidersHorizontal, Database, Grid3X3, Calculator, Scale, Trophy, Settings,
  type LucideIcon,
} from 'lucide-react'

export type Tab =
  | 'dashboard'
  | 'criteria'
  | 'alternatif'
  | 'matrix'
  | 'topsis'
  | 'saw'
  | 'compare'
  | 'ranking'
  | 'settings'

export const GROUPS = ['Utama', 'Data', 'Perhitungan', 'Hasil', 'Lainnya']

export const NAV: { id: Tab; label: string; group: string; icon: LucideIcon }[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Utama', icon: LayoutDashboard },
  { id: 'criteria', label: 'Data Kriteria', group: 'Data', icon: SlidersHorizontal },
  { id: 'alternatif', label: 'Data Alternatif', group: 'Data', icon: Database },
  { id: 'matrix', label: 'Matriks Keputusan', group: 'Perhitungan', icon: Grid3X3 },
  { id: 'topsis', label: 'Perhitungan TOPSIS', group: 'Perhitungan', icon: Calculator },
  { id: 'saw', label: 'Perhitungan SAW', group: 'Perhitungan', icon: Calculator },
  { id: 'compare', label: 'Perbandingan Hasil', group: 'Hasil', icon: Scale },
  { id: 'ranking', label: 'Ranking Laptop', group: 'Hasil', icon: Trophy },
  { id: 'settings', label: 'Pengaturan', group: 'Lainnya', icon: Settings },
]