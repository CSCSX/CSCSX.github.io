const color = (light: string, dark: string, isDark: boolean) => isDark ? dark : light

const palette = {
  blue: {
    fg: (isDark: boolean) => color('#2a769c', '#88c0d0', isDark),
    bg: (isDark: boolean) => color('rgba(42, 118, 156, 0.08)', 'rgba(136, 192, 208, 0.14)', isDark),
    border: (isDark: boolean) => color('rgba(42, 118, 156, 0.22)', 'rgba(136, 192, 208, 0.30)', isDark),
  },
  cyan: {
    fg: (isDark: boolean) => color('#1d7f8c', '#7dd3fc', isDark),
    bg: (isDark: boolean) => color('rgba(29, 127, 140, 0.08)', 'rgba(125, 211, 252, 0.12)', isDark),
    border: (isDark: boolean) => color('rgba(29, 127, 140, 0.22)', 'rgba(125, 211, 252, 0.28)', isDark),
  },
  purple: {
    fg: (isDark: boolean) => color('#7a4aa0', '#c4a7e7', isDark),
    bg: (isDark: boolean) => color('rgba(122, 74, 160, 0.08)', 'rgba(196, 167, 231, 0.12)', isDark),
    border: (isDark: boolean) => color('rgba(122, 74, 160, 0.22)', 'rgba(196, 167, 231, 0.28)', isDark),
  },
  gray: {
    fg: (isDark: boolean) => color('#53606d', '#a0aec0', isDark),
    bg: (isDark: boolean) => color('rgba(83, 96, 109, 0.07)', 'rgba(160, 174, 192, 0.10)', isDark),
    border: (isDark: boolean) => color('rgba(83, 96, 109, 0.18)', 'rgba(160, 174, 192, 0.22)', isDark),
  },
}

type BadgeKind = 'venue' | 'venueType' | 'special'

const getSpecialBadgeRank = (label: string) => {
  const normalized = label.toLowerCase()
  if (
    normalized.includes('co-first') ||
    normalized.includes('first author') ||
    label.includes('\u5171\u540c\u4e00\u4f5c')
  ) return 0
  if (
    normalized.includes('collaboration') ||
    label.includes('\u5408\u4f5c\u8bba\u6587')
  ) return 1
  if (normalized.includes('poster')) return 2
  if (normalized.includes('oral') || normalized.includes('spotlight')) return 3
  return 4
}

const getPalette = (label: string, kind: BadgeKind) => {
  const normalized = label.toLowerCase()
  if (kind === 'venue' || kind === 'venueType') return palette.blue
  if (
    normalized.includes('co-first') ||
    normalized.includes('first author') ||
    normalized.includes('collaboration') ||
    label.includes('\u5171\u540c\u4e00\u4f5c') ||
    label.includes('\u5408\u4f5c\u8bba\u6587')
  ) return palette.cyan
  if (normalized.includes('poster') || normalized.includes('oral') || normalized.includes('spotlight')) return palette.purple
  return palette.gray
}

export const sortPublicationBadges = (badges: readonly string[] = []) =>
  [...badges].sort((a, b) => {
    const byRank = getSpecialBadgeRank(a) - getSpecialBadgeRank(b)
    return byRank !== 0 ? byRank : a.localeCompare(b)
  })

export const getPublicationBadgeStyle = (label: string, kind: BadgeKind, isDark: boolean) => {
  const p = getPalette(label, kind)
  return {
    px: 2,
    py: 0.5,
    borderRadius: 'sm',
    border: '1px solid',
    borderColor: p.border(isDark),
    bg: p.bg(isDark),
    color: p.fg(isDark),
    fontSize: '2xs',
    fontFamily: 'mono',
    fontWeight: 'semibold',
    letterSpacing: '0.02em',
    textTransform: 'none' as const,
  }
}
