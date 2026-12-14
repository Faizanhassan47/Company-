/** Keep meta descriptions inside a practical SERP range (default 155). */
export const clipMetaDescription = (value: string, max = 155): string => {
  const cleaned = value.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= max) return cleaned;
  const sliced = cleaned.slice(0, max - 1);
  const boundary = Math.max(sliced.lastIndexOf(' '), sliced.lastIndexOf(','));
  const base = boundary > max * 0.6 ? sliced.slice(0, boundary) : sliced;
  return `${base.trimEnd()}…`;
};
