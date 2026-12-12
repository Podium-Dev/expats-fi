const helsinki = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/Helsinki',
})

// A calendar day is independent of timezone. An instant belongs to the Helsinki day.
export function displayDate(value: Date | string): string {
  if (typeof value === 'string') {
    const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
    if (day) return day[3] + '-' + day[2] + '-' + day[1]
  }
  const instant = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(instant.getTime())) return 'Date unknown'
  return helsinki.format(instant).replaceAll('/', '-')
}

export function eventDates(event: { startDate: string; endDate: string; dateLabel: string }) {
  const start = displayDate(event.startDate)
  if (event.startDate === event.endDate) return start
  const frequency = event.dateLabel.match(/^[A-Za-z– -]+,\s*/)?.[0] ?? ''
  const join = /\band\b|&/.test(event.dateLabel) ? ' and ' : ' – '
  return frequency + start + join + displayDate(event.endDate)
}

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const monthName =
  '(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)'
const monthFirst = new RegExp(String.raw`\b${monthName} (\d{1,2}),? (\d{4})\b`, 'g')
const writtenDate = new RegExp(
  String.raw`\b(?:(\d{1,2})(?: ${monthName})?\s*(–|—|-|to|&|and)\s*)?(\d{1,2}) ${monthName} (\d{4})\b`,
  'g',
)
function monthNumber(name: string) {
  return months.indexOf(name.slice(0, 3).toLowerCase()) + 1
}
function calendarDay(day: string, month: number, year: number) {
  const date = new Date(Date.UTC(year, month - 1, Number(day)))
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === Number(day)
    ? day.padStart(2, '0') + '-' + String(month).padStart(2, '0') + '-' + year
    : null
}

// Format complete dates in editorial text only. Leave recurring days and URLs intact.
export function datesInText(text: string): string {
  return text
    .replace(monthFirst, (original, month, day, year) =>
      calendarDay(day, monthNumber(month), Number(year)) ?? original,
    )
    .replace(writtenDate, (original, first, firstMonth, separator, last, lastMonth, year) => {
      const endMonth = monthNumber(lastMonth)
      const end = calendarDay(last, endMonth, Number(year))
      if (!end) return original
      if (!first) return end
      const startMonth = firstMonth ? monthNumber(firstMonth) : endMonth
      const start = calendarDay(first, startMonth, Number(year) - (startMonth > endMonth ? 1 : 0))
      if (!start) return original
      return start + (separator === '&' || separator === 'and' ? ' and ' : ' – ') + end
    })
    .replace(/(?<![\w/=-])\d{4}-\d{2}-\d{2}(?![\w/-])/g, (date) => displayDate(date))
}

// Only touch visible Lexical text nodes, never link targets, timestamps or metadata.
export function formatRichDates<T>(node: T): T {
  if (!node || typeof node !== 'object') return node
  if ('type' in node && node.type === 'text' && 'text' in node && typeof node.text === 'string') {
    return { ...node, text: datesInText(node.text) }
  }
  if ('root' in node) return { ...node, root: formatRichDates(node.root) }
  if ('children' in node && Array.isArray(node.children))
    return { ...node, children: node.children.map(formatRichDates) }
  return node
}
