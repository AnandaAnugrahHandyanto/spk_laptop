export type CriteriaType = 'benefit' | 'cost'

export interface Criteria {
  id: string
  name: string
  type: CriteriaType
  weight: number
}

export interface Alternative {
  id: string
  name: string
  values: Record<string, number>
}

export interface TOPSISDetails {
  matrixX: number[][]
  matrixR: number[][]
  matrixY: number[][]
  idealPositive: number[]
  idealNegative: number[]
  dPlus: number[]
  dMinus: number[]
  v: number[]
}

export interface SAWDetails {
  matrixX: number[][]
  matrixR: number[][]
  matrixWeighted: number[][]
  v: number[]
}

export interface SPKResultItem {
  alternativeId: string
  alternativeName: string
  topsisScore: number
  sawScore: number
  topsisRank: number
  sawRank: number
  deltaRank: number
}

export interface SPKCalculationResult {
  results: SPKResultItem[]
  topsisDetails: TOPSISDetails
  sawDetails: SAWDetails
}

export const DEFAULT_CRITERIA: Criteria[] = [
  { id: 'c1', name: 'Harga', type: 'cost', weight: 0.25 },
  { id: 'c2', name: 'Performa CPU & GPU', type: 'benefit', weight: 0.30 },
  { id: 'c3', name: 'Kapasitas RAM', type: 'benefit', weight: 0.20 },
  { id: 'c4', name: 'Daya Tahan Baterai', type: 'benefit', weight: 0.15 },
  { id: 'c5', name: 'Portabilitas / Bobot Fisik', type: 'cost', weight: 0.10 },
]

export const DEFAULT_ALTERNATIVES: Alternative[] = [
  { id: 'a1', name: 'Lenovo Yoga Slim 7i', values: { c1: 16.5, c2: 86, c3: 16, c4: 12, c5: 1.39 } },
  { id: 'a2', name: 'ASUS Vivobook Pro 15 OLED', values: { c1: 15.0, c2: 90, c3: 16, c4: 8.5, c5: 1.80 } },
  { id: 'a3', name: 'MacBook Air M3 13"', values: { c1: 17.5, c2: 88, c3: 16, c4: 15, c5: 1.24 } },
  { id: 'a4', name: 'Acer Aspire 5 Slim', values: { c1: 9.5, c2: 68, c3: 16, c4: 7.5, c5: 1.70 } },
  { id: 'a5', name: 'HP Pavilion Aero 13', values: { c1: 12.5, c2: 76, c3: 16, c4: 10, c5: 0.97 } },
]

function normalizeWeights(criteria: Criteria[]): number[] {
  const total = criteria.reduce((sum, c) => sum + c.weight, 0)
  if (total === 0) return criteria.map(() => 1 / criteria.length)
  return criteria.map((c) => c.weight / total)
}

function getColumn(matrix: number[][], colIdx: number): number[] {
  return matrix.map((row) => row[colIdx])
}

function sqrtSumSquares(col: number[]): number {
  return Math.sqrt(col.reduce((sum, v) => sum + v * v, 0))
}

function rankScores(scores: number[]): number[] {
  const sorted = [...scores].sort((a, b) => b - a)
  return scores.map((s) => sorted.indexOf(s) + 1)
}

export function calculateSPK(
  criteria: Criteria[],
  alternatives: Alternative[]
): SPKCalculationResult {
  const n = alternatives.length
  const m = criteria.length

  if (n === 0) {
    return {
      results: [],
      topsisDetails: {
        matrixX: [], matrixR: [], matrixY: [],
        idealPositive: [], idealNegative: [], dPlus: [], dMinus: [], v: [],
      },
      sawDetails: { matrixX: [], matrixR: [], matrixWeighted: [], v: [] },
    }
  }

  const weights = normalizeWeights(criteria)

  const matrixX: number[][] = alternatives.map((alt) =>
    criteria.map((c) => alt.values[c.id] ?? 0)
  )

  // ---------- TOPSIS ----------
  const matrixR: number[][] = matrixX.map((row, i) =>
    row.map((val, j) => {
      const col = getColumn(matrixX, j)
      const denom = sqrtSumSquares(col)
      return denom === 0 ? 0 : val / denom
    })
  )

  const matrixY: number[][] = matrixR.map((row) =>
    row.map((val, j) => weights[j] * val)
  )

  const idealPositive: number[] = []
  const idealNegative: number[] = []
  for (let j = 0; j < m; j++) {
    const col = matrixY.map((row) => row[j])
    const maxVal = Math.max(...col)
    const minVal = Math.min(...col)
    if (criteria[j].type === 'benefit') {
      idealPositive.push(maxVal)
      idealNegative.push(minVal)
    } else {
      idealPositive.push(minVal)
      idealNegative.push(maxVal)
    }
  }

  const dPlus: number[] = []
  const dMinus: number[] = []
  for (let i = 0; i < n; i++) {
    let sumPlus = 0
    let sumMinus = 0
    for (let j = 0; j < m; j++) {
      sumPlus += Math.pow(matrixY[i][j] - idealPositive[j], 2)
      sumMinus += Math.pow(matrixY[i][j] - idealNegative[j], 2)
    }
    dPlus.push(Math.sqrt(sumPlus))
    dMinus.push(Math.sqrt(sumMinus))
  }

  const topsisV: number[] = []
  for (let i = 0; i < n; i++) {
    const denom = dPlus[i] + dMinus[i]
    topsisV.push(denom === 0 ? 0 : dMinus[i] / denom)
  }

  // ---------- SAW ----------
  const sawR: number[][] = matrixX.map((row, i) =>
    row.map((val, j) => {
      const col = getColumn(matrixX, j)
      const maxVal = Math.max(...col)
      const minVal = Math.min(...col)
      if (criteria[j].type === 'benefit') {
        return maxVal === 0 ? 0 : val / maxVal
      } else {
        return val === 0 ? 0 : minVal / val
      }
    })
  )

  const sawWeighted: number[][] = sawR.map((row) =>
    row.map((val, j) => weights[j] * val)
  )

  const sawV: number[] = sawWeighted.map((row) =>
    row.reduce((sum, val) => sum + val, 0)
  )

  // ---------- Ranking ----------
  const topsisRanks = rankScores(topsisV)
  const sawRanks = rankScores(sawV)

  const results: SPKResultItem[] = alternatives.map((alt, i) => ({
    alternativeId: alt.id,
    alternativeName: alt.name,
    topsisScore: topsisV[i],
    sawScore: sawV[i],
    topsisRank: topsisRanks[i],
    sawRank: sawRanks[i],
    deltaRank: sawRanks[i] - topsisRanks[i],
  }))

  return {
    results,
    topsisDetails: { matrixX, matrixR, matrixY, idealPositive, idealNegative, dPlus, dMinus, v: topsisV },
    sawDetails: { matrixX, matrixR: sawR, matrixWeighted: sawWeighted, v: sawV },
  }
}
