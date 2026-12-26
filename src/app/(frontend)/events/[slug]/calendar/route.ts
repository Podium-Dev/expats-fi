import { getEvent } from '@/lib/content'
import { calendarFile, reminderDays } from '@/lib/event-calendar'
import { helsinkiDateKey, validDay } from '@/lib/events'

export const dynamic = 'force-dynamic'

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const day = new URL(request.url).searchParams.get('date') || ''
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  const now = new Date()
  const event = validDay(day) ? await getEvent(slug) : null
  if (!event || !reminderDays(event, helsinkiDateKey(now)).includes(day)) {
    return new Response('No upcoming event on this date.', { status: 404, headers })
  }
  const filename = slug.replace(/[^a-zA-Z0-9-]/g, '-').slice(0, 100) + '-' + day + '.ics'
  return new Response(calendarFile(event, day, now), {
    headers: {
      ...headers,
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="' + filename + '"',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
