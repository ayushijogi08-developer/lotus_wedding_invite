import { INVITE_CONTENT, INVITE_META, type InviteEvent } from '../data/invite';

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function downloadWeddingIcs(ev?: InviteEvent) {
  const en = INVITE_CONTENT.en;
  const start = new Date(ev?.startIso ?? INVITE_META.countdownTargetIso);
  const end = new Date(start.getTime() + (ev ? 4 : 10) * 60 * 60 * 1000);
  const dtStart = toIcsUtc(start);
  const dtEnd = toIcsUtc(end);

  const summary = ev?.name ?? `Wedding of ${en.groom} & ${en.bride}`;
  const location = ev?.address ?? en.events[1]?.address ?? en.city;
  const uid = `${ev?.id ?? 'wedding'}-rohan-kritika-2027@wedding.local`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${en.groom} and ${en.bride}//Wedding Invitation//EN`,
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStart}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${en.introLine} ${en.groom} & ${en.bride}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ev ? ev.id : `${en.groom}-and-${en.bride}-Wedding`}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
