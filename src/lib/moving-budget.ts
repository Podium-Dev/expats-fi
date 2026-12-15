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

export function parseBudgetValue(key: Field | MonthlyField, input: string) {
  const count = key === 'payments' || key === 'weeks'
  const value = input.trim().replace(',', '.')
  if (!(count ? /^\d{1,3}$/ : /^\d{1,8}(?:\.\d{1,2})?$/).test(value)) return null
  return count ? Number(value) : Math.round(Number(value) * 100)
}

export const monthlyFields = [
  ['income', 'Household take-home pay', '2642.32'],
  ['rent', 'Rent or mortgage payment', '900'],
  ['food', 'Groceries', '350'],
  ['transport', 'Travel and commuting', '70'],
  ['bills', 'Utilities, phone and insurance', '130'],
  ['care', 'Childcare and health', '0'],
  ['other', 'Other spending and repayments', '200'],
  ['savings', 'Savings goal', '300'],
] as const

type MonthlyField = typeof monthlyFields[number][0]
export type MonthlyInputs = Record<MonthlyField, string>

export function monthlyInputs(example: boolean): MonthlyInputs {
  return Object.fromEntries(monthlyFields.map(([key, , amount]) => [key, example ? amount : '0'])) as MonthlyInputs
}

export function monthlyBalance(input: MonthlyInputs) {
  const amounts = {} as Record<MonthlyField, number>
  for (const [key] of monthlyFields) {
    const value = parseBudgetValue(key, input[key])
    if (value === null) return null
    amounts[key] = value
  }
  const { income, savings, ...expenses } = amounts
  const spending = Object.values(expenses).reduce((sum, value) => sum + value, 0)
  return { spending, savings, balance: income - spending - savings }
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
