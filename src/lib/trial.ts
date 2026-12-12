// The trial length in words, from `pricing.paid.trialHours` in site.config.ts:
// 168 → "7 days", 48 → "2 days", 36 → "1 day 12 hours", 12 → "12 hours".
// The license server's TRIAL_HOURS sets the real trial; keep the two in step.
export function trialLength(hours: number): string {
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  const part = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;
  if (days === 0) return part(rest, 'hour');
  return rest === 0 ? part(days, 'day') : `${part(days, 'day')} ${part(rest, 'hour')}`;
}
