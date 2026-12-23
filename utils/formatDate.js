import { DateTime } from 'luxon'

export function formatDate(value) {
  return DateTime.fromISO(value).toFormat('yyyy.MM.dd')
}
