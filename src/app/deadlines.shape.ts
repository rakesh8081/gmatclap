// Pure date logic for MBA deadlines (no Angular), so it can be tested on its own.

export interface Round {
  id: number; school_id: string; programme: string; intake: string; applicant_group: string;
  round: string; date: string; time: string; tz: string; source_url: string; verified_at: string;
}

export interface ShownRound extends Round {
  local: string;        // "5 Jan 2027, 12:00 pm EST" or "17 Jan 2027"
  ist: string;          // "10:30 pm IST, 5 Jan" when the school published a time
  checkCutoff: boolean; // date-only entry on its last day
  checked: string;      // "Checked 2 Jan 2027"
  sortKey: number;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function fmtDate(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** UTC milliseconds for a wall-clock time in an IANA time zone. */
function zonedToUtc(ymd: string, hm: string, tz: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  const [hh, mm] = hm.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
    .formatToParts(new Date(guess)).reduce((a, p) => ({ ...a, [p.type]: p.value }), {} as Record<string, string>);
  const asIfUtc = Date.UTC(+parts['year'], +parts['month'] - 1, +parts['day'], +parts['hour'] % 24, +parts['minute']);
  return guess - (asIfUtc - guess);
}

function clock(ms: number, tz: string, withDate: boolean): string {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', day: 'numeric', month: 'numeric', timeZoneName: 'short' })
    .formatToParts(new Date(ms)).reduce((a, p) => ({ ...a, [p.type]: p.value }), {} as Record<string, string>);
  const zone = tz === 'Asia/Kolkata' ? 'IST' : parts['timeZoneName'];
  const time = `${parts['hour']}:${parts['minute']} ${(parts['dayPeriod'] || '').toLowerCase()} ${zone}`;
  return withDate ? `${time}, ${parts['day']} ${MONTHS[+parts['month'] - 1]}` : time;
}

/** Today's date in India as YYYY-MM-DD. */
function todayIst(now: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(now));
}

/** Turns stored rounds into what visitors see. Exported for tests. */
export function shape(rounds: Round[], now = Date.now()): ShownRound[] {
  const today = todayIst(now);
  const out: ShownRound[] = [];
  for (const r of rounds) {
    let local = fmtDate(r.date), ist = '', checkCutoff = false, sortKey: number;
    if (r.time && r.tz) {
      const cutoff = zonedToUtc(r.date, r.time, r.tz);
      if (cutoff <= now) continue; // closed
      local = `${fmtDate(r.date)}, ${clock(cutoff, r.tz, false)}`;
      ist = clock(cutoff, 'Asia/Kolkata', true);
      sortKey = cutoff;
    } else {
      if (r.date < today) continue; // a date-only round is shown through its own day, never with an assumed midnight
      checkCutoff = r.date === today;
      sortKey = Date.parse(r.date + 'T23:59:59Z');
    }
    const checked = r.verified_at ? 'Checked ' + fmtDate(r.verified_at.slice(0, 10)) : '';
    out.push({ ...r, local, ist, checkCutoff, checked, sortKey });
  }
  return out.sort((a, b) => a.sortKey - b.sortKey);
}

