/** Sentence-case ALL-CAPS headlines for corporate display without mutating source data. */
export function toDisplayHeadline(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;

  const letters = trimmed.replace(/[^A-Za-z]/g, '');
  const isAllCaps = letters.length > 0 && letters === letters.toUpperCase() && /[A-Z]/.test(letters);
  if (!isAllCaps) return trimmed;

  const lower = trimmed.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** Match contact `type` query values to a known need option. */
export function matchContactNeed(typeParam: string | null, needs: readonly string[]): string {
  if (!typeParam) return '';
  const normalized = typeParam.trim().toLowerCase();
  const exact = needs.find(need => need.toLowerCase() === normalized);
  if (exact) return exact;

  const aliases: Record<string, string> = {
    'custom software': 'Custom software or web application',
    'web application': 'Custom software or web application',
    'web app': 'Custom software or web application',
    mobile: 'Mobile application',
    'mobile app': 'Mobile application',
    saas: 'SaaS product',
    'ui/ux': 'UI/UX design',
    design: 'UI/UX design',
    integration: 'Existing system or integration',
    integrations: 'Existing system or integration',
    'not sure': 'Not sure yet',
    general: 'Not sure yet'
  };

  for (const [alias, need] of Object.entries(aliases)) {
    if (normalized.includes(alias) && needs.includes(need)) return need;
  }

  return '';
}
