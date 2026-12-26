export function calendarText(value: string) {
  return value
    .replaceAll('\\', '\\\\')
    .replace(/\r\n?|\n/g, '\\n')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replace(/\p{Cc}/gu, ' ')
}

function folded(line: string) {
  let total = 0
  let result = ''
  for (const character of line) {
    const bytes = Buffer.byteLength(character)
    if (total + bytes > 75) {
      result += '\r\n '
      total = 1
    }
    total += bytes
    result += character
  }
  return result
}

export function timestamp(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
}

export function iCalendar(events: string[][]) {
  return [
    'BEGIN:VCALENDAR',
    'PRODID:-//Expats.fi//Finland calendars//EN',
    'VERSION:2.0',
    'CALSCALE:GREGORIAN',
    ...events.flat(),
    'END:VCALENDAR',
    '',
  ]
    .map(folded)
    .join('\r\n')
}
