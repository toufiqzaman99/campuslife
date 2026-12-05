/* ============================================================
 * CampusEase — small shared utilities
 * GPA maths, distance, calendar (.ics) export and download.
 * ============================================================ */

const GPA_POINTS = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'D': 1.0, 'F': 0,
};

const GPA_GRADES = Object.keys(GPA_POINTS);

/* Whole calendar days from today to a YYYY-MM-DD date (0 = today) */
function daysUntilDate(dateStr) {
  if (!dateStr) return 0;
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length < 3 || parts.some(n => !Number.isFinite(n))) return 0;
  const due = new Date(parts[0], parts[1] - 1, parts[2]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((due - today) / 86400000);
}

/* Weighted GPA over the courses that have a grade */
function computeGpa(grades, courses) {
  let points = 0;
  let credits = 0;
  (courses || []).forEach(c => {
    const g = grades && grades[c.code];
    if (g != null && GPA_POINTS[g] != null) {
      points += GPA_POINTS[g] * (c.credits || 0);
      credits += c.credits || 0;
    }
  });
  return credits ? Math.round((points / credits) * 100) / 100 : null;
}

/* Great-circle distance in metres between [lat, lng] points */
function haversineMeters(a, b) {
  if (!a || !b) return null;
  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const s = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/* Format a YYYY-MM-DD date as a compact YYYYMMDD (iCalendar) */
function icsDate(dateStr, addDays = 0) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + addDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

function icsEscape(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/* Download an all-day event as an .ics file */
function downloadIcs({ uid, title, description, date, location }) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CampusEase//Taizhou University//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + icsEscape(uid || title) + '@campusease',
    'DTSTAMP:' + stamp,
    'DTSTART;VALUE=DATE:' + icsDate(date),
    'DTEND;VALUE=DATE:' + icsDate(date, 1),
    'SUMMARY:' + icsEscape(title),
    'DESCRIPTION:' + icsEscape(description),
    'LOCATION:' + icsEscape(location || 'Taizhou University'),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = String(title || 'event').replace(/[^\w一-龥]+/g, '-').slice(0, 60) + '.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
