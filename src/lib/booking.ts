// Booking seam for "Book a demo". Two functions: getAvailability and submitBooking.
// Today both run on sample data. When PUBLIC_BOOKING_ENDPOINT is set (a Google Apps
// Script web app), they call it instead. Never hardcode URLs, keys, or calendar IDs.
// Times are shown in WIB (Asia/Jakarta, UTC+7).

const ENDPOINT = import.meta.env.PUBLIC_BOOKING_ENDPOINT;

export interface Slot {
  hour: number;   // 9, 10, 11, 13, 14, 15, 16
  taken: boolean;
}

export interface DayAvailability {
  iso: string;      // "YYYY-MM-DD" (WIB calendar date)
  weekday: string;  // "Mon"
  day: number;      // 12
  month: string;    // "Mar"
  slots: Slot[];
}

export interface Availability {
  days: DayAvailability[];
  tz: string;
  sample: boolean;
}

export interface BookingInput {
  date: string;   // iso of the chosen day
  hour: number;
  name: string;
  email: string;
  company: string;
  format: string;
  topic: string;
  notes: string;
}

export interface BookingResult {
  ok: boolean;
  calendarUrl?: string;
  message: string;
  sample: boolean;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HOURS = [9, 10, 11, 13, 14, 15, 16];
const TZ = "Asia/Jakarta";
const MS_PER_DAY = 86_400_000;

const pad = (n: number): string => String(n).padStart(2, "0");

// "Today" at midnight in WIB, expressed as a UTC Date so day arithmetic is simple.
function todayWIB(): Date {
  const cal = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
  return new Date(`${cal}T00:00:00Z`);
}

function sampleAvailability(): Availability {
  const base = todayWIB();
  const days: DayAvailability[] = [];
  for (let i = 1; days.length < 10; i++) {
    const d = new Date(base.getTime() + i * MS_PER_DAY);
    const dow = d.getUTCDay();
    if (dow > 0 && dow < 6) {
      days.push({
        iso: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`,
        weekday: WEEKDAYS[dow],
        day: d.getUTCDate(),
        month: MONTHS[d.getUTCMonth()],
        slots: HOURS.map((h) => ({ hour: h, taken: (d.getUTCDate() * 7 + h * 3) % 5 === 0 })),
      });
    }
  }
  return { days, tz: TZ, sample: true };
}

export async function getAvailability(): Promise<Availability> {
  if (ENDPOINT) {
    try {
      const res = await fetch(`${ENDPOINT}?action=availability`);
      if (res.ok) return (await res.json()) as Availability;
    } catch {
      /* fall through to sample data */
    }
  }
  return sampleAvailability();
}

export async function submitBooking(input: BookingInput): Promise<BookingResult> {
  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (res.ok) return (await res.json()) as BookingResult;
    } catch {
      /* fall through to sample behaviour */
    }
  }
  // Sample: build a Google Calendar "add to my calendar" link and pretend it worked.
  const ds = input.date.replace(/-/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Klaudsense demo",
    dates: `${ds}T${pad(input.hour)}0000/${ds}T${pad(input.hour + 1)}0000`,
    ctz: TZ,
    details: `Topic: ${input.topic}\nFormat: ${input.format}`,
  });
  return {
    ok: true,
    calendarUrl: `https://calendar.google.com/calendar/render?${params.toString()}`,
    message: "Prototype: nothing was actually booked.",
    sample: true,
  };
}
