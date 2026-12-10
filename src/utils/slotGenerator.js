export function formatHour(hour24) {
  const normalized = ((hour24 % 24) + 24) % 24;
  const period = normalized >= 12 ? 'PM' : 'AM';
  const h12 = normalized % 12 === 0 ? 12 : normalized % 12;
  return `${String(h12).padStart(2, '0')}:00 ${period}`;
}

export function formatHourRange(startHour, endHour) {
  const sNorm = ((startHour % 24) + 24) % 24;
  const eNorm = ((endHour % 24) + 24) % 24;
  const sPeriod = sNorm >= 12 ? 'PM' : 'AM';
  const ePeriod = eNorm >= 12 ? 'PM' : 'AM';
  const s12 = String(sNorm % 12 === 0 ? 12 : sNorm % 12).padStart(2, '0');
  const e12 = String(eNorm % 12 === 0 ? 12 : eNorm % 12).padStart(2, '0');

  if (sPeriod === ePeriod) {
    return `${s12}:00–${e12}:00 ${ePeriod}`;
  }
  return `${s12}:00 ${sPeriod}–${e12}:00 ${ePeriod}`;
}

/**
 * Generates compact 1-hour appointment slots for a doctor's total shift,
 * excluding configured lunch break hours and doctor-blocked hours.
 */
export function generateHourlySchedule({
  startHour = 9,
  endHour = 17,
  hasLunch = true,
  lunchStartHour = 13,
  lunchEndHour = 14,
  blockedHours = [],
}) {
  const blockedSet = new Set(blockedHours || []);
  const slots = [];
  const timeline = [];

  for (let h = startHour; h < endHour; h += 1) {
    const label = formatHourRange(h, h + 1);
    const isLunch = hasLunch && h >= lunchStartHour && h < lunchEndHour;
    const isBlocked = !isLunch && blockedSet.has(h);

    timeline.push({ startHour: h, endHour: h + 1, label, isLunch, isBlocked });
    if (!isLunch && !isBlocked) {
      slots.push(label);
    }
  }

  const lunchLabel =
    hasLunch && lunchEndHour > lunchStartHour
      ? formatHourRange(lunchStartHour, lunchEndHour)
      : 'None';

  return { slots, timeline, lunchLabel };
}
