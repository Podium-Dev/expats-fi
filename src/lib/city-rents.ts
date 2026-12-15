import { monthlyBalance, type MonthlyInputs } from './moving-budget'

// StatFin 15fc, 2026Q3, asvu_mediaani. Columns: 1h, 2h, 3h+.
export const rents = [
  ['Helsinki', 730, 950, 1292],
  ['Espoo–Kauniainen', 715, 895, 1250],
  ['Tampere', 605, 780, 1025],
  ['Turku', 568, 720, 950],
  ['Oulu', 530, 665, 849],
] as const

export function compareRents(inputs: MonthlyInputs, rooms: 1 | 2 | 3) {
  return rents.map(row => {
    const rent = String(row[rooms])
    return { city: row[0], rent, result: monthlyBalance({ ...inputs, rent }) }
  })
}
