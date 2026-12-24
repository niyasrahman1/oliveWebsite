import type { IOpeningHours } from "@/models/Branch";

/** Merges neighbouring days with equal hours, e.g. "Mon – Thu". */
export function summariseHours(openingHours: IOpeningHours[]) {
  const groups: { first: string; last: string; hours: string }[] = [];
  for (const { day, hours } of openingHours) {
    const current = groups.at(-1);
    if (current?.hours === hours) current.last = day;
    else groups.push({ first: day, last: day, hours });
  }

  return groups.map(({ first, last, hours }) => ({
    days:
      first === last
        ? first.slice(0, 3)
        : `${first.slice(0, 3)} – ${last.slice(0, 3)}`,
    hours,
  }));
}
