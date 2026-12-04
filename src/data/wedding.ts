export const WEDDING = {
  groom: 'DISMEN',
  bride: 'LAUREN',
  groomDisplay: 'Dismen',
  brideDisplay: 'Lauren',
  occasion: 'Christian Holy Matrimony',
  dateDisplay: '28 December 2026',
  dateUpper: '28 DECEMBER 2026',
  dayOfWeek: 'Monday',
  timeDisplay: '9:00 AM',
  timeZoneLabel: 'IST · Asia/Kolkata (UTC+05:30)',
  seatingNote: 'Guests are warmly invited to be seated by 8:45 AM',
  churchName: 'King Revival Church',
  location: 'Uvari',
  fullVenue: 'King Revival Church, Uvari',
  // Exact Asia/Kolkata (UTC+05:30) timestamps
  targetIsoIst: '2026-12-28T09:00:00+05:30',
  ceremonyEndIsoIst: '2026-12-28T15:00:00+05:30',
  venueGeo: {
    lat: 8.284762,
    lng: 77.889838,
  },
  directionsUrl:
    'https://www.google.com/maps/dir//8.284762,77.889838/@8.2847633,77.8891943,19z/data=!4m6!1m5!3m4!2zOMKwMTcnMDUuMSJOIDc3wrA1MycyMy40IkU!8m2!3d8.284762!4d77.889838?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  scripture: {
    quote:
      'Then Laban and Bethuel answered and said, “The thing has come from the LORD; we cannot speak to you bad or good.”',
    reference: 'Genesis 24:50',
    translation: 'Holy Bible (ESV)',
  },
  blessing: {
    quote:
      'The LORD bless you and keep you; the LORD make His face shine upon you and be gracious to you; the LORD lift up His countenance upon you and give you peace.',
    reference: 'Numbers 6:24–26',
  },
} as const;

export function downloadWeddingCalendarIcs(): void {
  // 28 Dec 2026 09:00 IST = 28 Dec 2026 03:30 UTC
  // 28 Dec 2026 12:00 IST = 28 Dec 2026 06:30 UTC
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dismen and Lauren Wedding//Holy Matrimony//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:dismen-lauren-20261228@holy-matrimony',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261228T033000Z',
    'DTEND:20261228T063000Z',
    `SUMMARY:${WEDDING.occasion} of ${WEDDING.groomDisplay} & ${WEDDING.brideDisplay}`,
    `DESCRIPTION:Join us to celebrate the ${WEDDING.occasion} of ${WEDDING.groomDisplay} and ${WEDDING.brideDisplay}. Scripture: ${WEDDING.scripture.reference}. Directions: ${WEDDING.directionsUrl}`,
    `LOCATION:${WEDDING.fullVenue}`,
    `GEO:${WEDDING.venueGeo.lat};${WEDDING.venueGeo.lng}`,
    `URL:${WEDDING.directionsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Dismen-Lauren-Wedding-28Dec2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function copyWeddingDetailsToClipboard(): Promise<boolean> {
  const detailsText = [
    `${WEDDING.occasion} of ${WEDDING.groomDisplay} & ${WEDDING.brideDisplay}`,
    `Date: ${WEDDING.dateDisplay} (${WEDDING.dayOfWeek})`,
    `Time: ${WEDDING.timeDisplay} (${WEDDING.timeZoneLabel})`,
    `Venue: ${WEDDING.fullVenue}`,
    `Directions: ${WEDDING.directionsUrl}`,
    `Scripture: ${WEDDING.scripture.reference} — ${WEDDING.scripture.quote}`,
  ].join('\n');

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(detailsText);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = detailsText;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
