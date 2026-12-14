export const budgetFields = [
  ['rent', 'Rent per payment', '900'],
  ['payments', 'Rent payments before payday', '1'],
  ['deposit', 'Refundable deposit', '900'],
  ['stay', 'Temporary accommodation', '250'],
  ['moving', 'Travel, shipping and fees', '300'],
  ['weeks', 'Weeks until payday', '4'],
  ['food', 'Groceries per week', '80'],
  ['transport', 'Local transport in total', '60'],
  ['setup', 'Bills and household essentials', '120'],
  ['reserve', 'Just-in-case money', '250'],
] as const

type Field = typeof budgetFields[number][0]
export type Budget = Record<Field, string>

export function budgetInputs(example: boolean): Budget {
  return Object.fromEntries(budgetFields.map(([key, , amount]) => [key, example ? amount : '0'])) as Budget
}

export function parseBudgetValue(key: Field, input: string) {
  const count = key === 'payments' || key === 'weeks'
  const value = input.trim().replace(',', '.')
  if (!(count ? /^\d{1,3}$/ : /^\d{1,8}(?:\.\d{1,2})?$/).test(value)) return null
  return count ? Number(value) : Math.round(Number(value) * 100)
}

// Money stays in cents. Count actual rent due dates, not calendar months.
export function movingBudget(input: Budget) {
  const values = {} as Record<Field, number>
  for (const [key] of budgetFields) {
    const value = parseBudgetValue(key, input[key])
    if (value === null) return null
    values[key] = value
  }
  const { rent, payments, deposit, stay, moving, weeks, food, transport, setup, reserve } = values
  const spending = rent * payments + stay + moving + weeks * food + transport + setup
  return { spending, deposit, reserve, total: spending + deposit + reserve }
}
