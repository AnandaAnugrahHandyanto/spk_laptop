import { Criteria, Alternative } from '@/lib/spk'

export interface AppData {
  criteria: Criteria[]
  alternatives: Alternative[]
}

export const STORAGE_KEY = 'spk_laptop_data_v1'

export function loadData(): AppData {
  if (typeof window === 'undefined') return getDefaults()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaults()
    const parsed = JSON.parse(raw)
    return {
      criteria: parsed.criteria || getDefaults().criteria,
      alternatives: parsed.alternatives || getDefaults().alternatives,
    }
  } catch {
    return getDefaults()
  }
}

export function saveData(data: AppData) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {}
}

export function getDefaults() {
  return {
    criteria: [
      { id: 'c1', name: 'Harga', type: 'cost' as const, weight: 0.25 },
      { id: 'c2', name: 'Performa CPU & GPU', type: 'benefit' as const, weight: 0.30 },
      { id: 'c3', name: 'Kapasitas RAM', type: 'benefit' as const, weight: 0.20 },
      { id: 'c4', name: 'Daya Tahan Baterai', type: 'benefit' as const, weight: 0.15 },
      { id: 'c5', name: 'Portabilitas / Bobot Fisik', type: 'cost' as const, weight: 0.10 },
    ],
    alternatives: [
      { id: 'a1', name: 'Lenovo Yoga Slim 7i', values: { c1: 16.5, c2: 86, c3: 16, c4: 12, c5: 1.39 } },
      { id: 'a2', name: 'ASUS Vivobook Pro 15 OLED', values: { c1: 15.0, c2: 90, c3: 16, c4: 8.5, c5: 1.80 } },
      { id: 'a3', name: 'MacBook Air M3 13"', values: { c1: 17.5, c2: 88, c3: 16, c4: 15, c5: 1.24 } },
      { id: 'a4', name: 'Acer Aspire 5 Slim', values: { c1: 9.5, c2: 68, c3: 16, c4: 7.5, c5: 1.70 } },
      { id: 'a5', name: 'HP Pavilion Aero 13', values: { c1: 12.5, c2: 76, c3: 16, c4: 10, c5: 0.97 } },
    ],
  }
}
