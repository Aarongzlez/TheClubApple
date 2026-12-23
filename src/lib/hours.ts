/** Club hours, always evaluated in Idaho Falls time. Minutes from midnight. */
type Range = readonly [open: number, close: number] | null;

const DAY = 1440;
const h = (hours: number, minutes = 0) => hours * 60 + minutes;

// Sunday first. A close of 24:00 followed by an open of 0:00 is one continuous stretch.
const WEEK: readonly Range[] = [
  [h(11), h(19)],
  [h(4, 30), DAY],
  [0, DAY],
  [0, DAY],
  [0, DAY],
  [0, DAY],
  [0, h(22)],
];

// Holiday hours published on the club's news page.
const EXCEPTIONS: Record<string, Range> = {
  "2026-12-24": [0, h(16)],
  "2026-12-25": null,
  "2026-12-26": [h(6), h(22)],
  "2026-12-31": [0, h(16)],
  "2027-01-01": [h(7), h(14)],
  "2027-01-02": [h(6), h(22)],
};

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Denver",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function clubClock(now: Date) {
  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]));
  return {
    // Calendar date held as UTC midnight, so adding days never crosses a DST change.
    date: Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function rangeOn(date: number): Range {
  const iso = new Date(date).toISOString().slice(0, 10);
  return iso in EXCEPTIONS ? EXCEPTIONS[iso] : WEEK[new Date(date).getUTCDay()];
}

function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  const rest = minutes % 60;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""} ${suffix}`;
}

export function clubMinutes(now: Date) {
  return clubClock(now).minutes;
}

export function clubStatus(now: Date): { open: boolean; detail: string } {
  const { date, minutes } = clubClock(now);
  const dayAt = (offset: number) => date + offset * DAY * 60_000;
  const when = (offset: number, at: number) =>
    offset === 0 ? formatTime(at) : `${DAY_NAMES[new Date(dayAt(offset)).getUTCDay()]} ${formatTime(at)}`;

  const today = rangeOn(date);
  if (today && minutes >= today[0] && minutes < today[1]) {
    let offset = 0;
    let close = today[1];
    while (close === DAY && offset < 7) {
      const next = rangeOn(dayAt(offset + 1));
      if (!next || next[0] !== 0) break;
      offset += 1;
      close = next[1];
    }
    return { open: true, detail: `until ${when(offset, close)}` };
  }

  for (let offset = 0; offset < 8; offset += 1) {
    const range = rangeOn(dayAt(offset));
    if (range && (offset > 0 || minutes < range[0])) {
      return { open: false, detail: `opens ${when(offset, range[0])}` };
    }
  }
  return { open: false, detail: "call for hours" };
}
