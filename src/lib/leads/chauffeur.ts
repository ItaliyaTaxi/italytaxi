/* ────────────────────────────────────────────────────────────────────────────
 * Chauffeur-hire record shape — the single source of truth.
 *
 * A chauffeur booking has no drop-off: the customer hires the car and driver
 * for a number of hours and sets their own stops. Nothing downstream was
 * changed to accommodate that — the itinerary travels in `service_type` and
 * `customer_message`, which already exist, are already shown in the CRM and in
 * both emails, and are read by nothing that branches on their value.
 *
 * `trip_selection` must stay 'outbound' for a chauffeur lead: crm.ts treats
 * any other value as "has a return leg" and would render an empty return block
 * in the customer's confirmation email.
 *
 * Both entry points call buildChauffeurRecord, so a chauffeur lead typed into
 * the CRM by hand is indistinguishable from one submitted on the website:
 *   - the public form's action, src/app/actions/booking.ts
 *   - the CRM's manual entry, src/components/crm/AddLeadModal.tsx
 * ──────────────────────────────────────────────────────────────────────────── */

export interface ChauffeurStop {
    location: string;
    hours: string;
}

/** Hour choices offered for the hire itself. Values are stored verbatim. */
export const CHAUFFEUR_HOUR_OPTIONS: { value: string; label: string }[] = [
    ...['2', '3', '4', '5', '6', '7', '8', '9', '10'].map((h) => ({
        value: h,
        label: `${h} hours`,
    })),
    { value: 'Full day (10+)', label: 'Full day (10+ hours)' },
    { value: 'Not sure yet', label: 'Not sure yet' },
];

/** Time-at-stop choices. Values are stored verbatim. */
export const CHAUFFEUR_STOP_TIME_OPTIONS: string[] = [
    '30 minutes',
    ...['1', '2', '3', '4', '5'].map((h) => `${h} hour${h === '1' ? '' : 's'}`),
    'Just passing through',
];

/** Most stops accepted on one itinerary. */
export const MAX_CHAUFFEUR_STOPS = 8;

/* Field caps. These are the figures the public action has always applied: a
 * Server Action is a public endpoint, so a direct POST can carry any length.
 * `finish` matches antiSpam's own 300-character location limit. */
export const CHAUFFEUR_FIELD_LIMITS = {
    hours: 40,
    finish: 300,
    stopLocation: 200,
    stopHours: 40,
} as const;

/** Trim, then cap — in that order, so padding never eats the allowance. */
function capField(value: unknown, max: number): string {
    return ((value as string) || '').toString().trim().slice(0, max);
}

/** "4" reads as "4 hours"; "Full day (10+)" and "Not sure yet" read as-is. */
export function chauffeurHoursLabel(raw: unknown): string {
    const value = capField(raw, CHAUFFEUR_FIELD_LIMITS.hours);
    return /^\d+$/.test(value) ? `${value} hours` : value;
}

/** Goes into `service_type`, where the CRM lists and searches it. */
export function chauffeurServiceType(hoursLabel: string): string {
    return hoursLabel ? `Chauffeur service — ${hoursLabel}` : 'Chauffeur service';
}

/**
 * Whether a stored booking is a chauffeur hire.
 *
 * `trip_selection` cannot say so — it has to stay 'outbound' — so `service_type`
 * is the marker, and chauffeurServiceType above is the only thing that writes
 * it. Kept beside that function so the two cannot drift apart.
 *
 * Matches the prefix rather than the whole value because the hours are
 * appended ("Chauffeur service — 8 hours"), and ignores case so a value an
 * admin has retyped by hand in the CRM's edit modal still registers.
 */
export function isChauffeurServiceType(serviceType: string | null | undefined): boolean {
    return (serviceType || '').trim().toLowerCase().startsWith('chauffeur service');
}

/** Drops blank rows, caps each field and caps the list. */
export function normaliseChauffeurStops(stops: readonly ChauffeurStop[]): ChauffeurStop[] {
    return stops
        .map((s) => ({
            location: capField(s?.location, CHAUFFEUR_FIELD_LIMITS.stopLocation),
            hours: capField(s?.hours, CHAUFFEUR_FIELD_LIMITS.stopHours),
        }))
        .filter((s) => s.location.length > 0)
        .slice(0, MAX_CHAUFFEUR_STOPS);
}

/** Goes into `customer_message`, which both the CRM and the client email
 *  render with whitespace preserved, so the line breaks survive. */
export function composeChauffeurSummary(input: {
    hoursLabel: string;
    start: string;
    stops: readonly ChauffeurStop[];
    finish: string;
}): string {
    const lines = ['Chauffeur hire — car and driver at disposal, no fixed drop-off.'];
    if (input.hoursLabel) lines.push(`Hours requested: ${input.hoursLabel}`);
    if (input.start) lines.push(`Starts at: ${input.start}`);
    if (input.stops.length > 0) {
        lines.push('Stops:');
        input.stops.forEach((s, i) => {
            lines.push(`  ${i + 1}. ${s.location}${s.hours ? ` — ${s.hours}` : ''}`);
        });
    }
    lines.push(input.finish ? `Finishes at: ${input.finish}` : 'Finishes back at the start.');
    return lines.join('\n');
}

/* Stands in for the missing drop-off, for validation and for the record.
 *
 * Deliberately "Back at X" rather than a bare repeat of the start. antiSpam's
 * `nameLooksDerived` refuses a booking when pickup and drop-off are identical,
 * a single bare word, and equal to the passenger's name — narrow, but a
 * chauffeur day that starts and ends in one city would make that the normal
 * shape, and a customer actually called Florence hiring a car in Florence
 * would have been told to "provide the passenger's name". The prefix keeps the
 * two ends distinct, and reads correctly under the "Finishes" label.
 *
 * `start` is used as the caller supplies it. The public action passes the raw
 * pickup field, which it does not trim anywhere else either; a pickup that is
 * blank or whitespace-only is rejected by checkBooking before any of this is
 * stored. */
export function chauffeurDropoff(start: string, finish: string): string {
    const end = capField(finish, CHAUFFEUR_FIELD_LIMITS.finish);
    if (end) return end;
    return start ? `Back at ${start}` : '';
}

export interface ChauffeurRecord {
    /** Normalised hours, e.g. "8 hours". Empty when none was chosen. */
    hoursLabel: string;
    /** Blank rows dropped, fields capped, list capped. */
    stops: ChauffeurStop[];
    /** Trimmed and capped finish location; empty means "back at the start". */
    finish: string;
    /** Stands in for the absent drop-off. */
    dropoffLocation: string;
    /** For `service_type`. */
    serviceType: string;
    /** For `customer_message`. */
    summary: string;
}

/**
 * Everything a chauffeur lead needs, derived in one place from the raw inputs.
 *
 * Takes unknown rather than string so the public action can hand it FormData
 * values straight from `formData.get`/`getAll` without casting first.
 */
export function buildChauffeurRecord(input: {
    hours: unknown;
    finish: unknown;
    start: string;
    stops: readonly ChauffeurStop[];
}): ChauffeurRecord {
    const hoursLabel = chauffeurHoursLabel(input.hours);
    const finish = capField(input.finish, CHAUFFEUR_FIELD_LIMITS.finish);
    const stops = normaliseChauffeurStops(input.stops);

    return {
        hoursLabel,
        stops,
        finish,
        dropoffLocation: chauffeurDropoff(input.start, finish),
        serviceType: chauffeurServiceType(hoursLabel),
        summary: composeChauffeurSummary({ hoursLabel, start: input.start, stops, finish }),
    };
}

/** Pairs the `stop_location` / `stop_hours` fields a form posts, by position. */
export function chauffeurStopsFromFields(
    locations: readonly unknown[],
    hours: readonly unknown[],
): ChauffeurStop[] {
    return locations.map((location, i) => ({
        location: (location as string) ?? '',
        hours: (hours[i] as string) ?? '',
    }));
}
