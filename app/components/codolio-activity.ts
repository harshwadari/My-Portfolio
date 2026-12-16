// Public Codolio calendar snapshot: https://codolio.com/profile/harshwadari
// Daily submissions in chronological order, starting 26 August 2026.
const counts = [
  1, 3, 1, 5, 11, 1, 2,
  10, 7, 3, 1, 1, 1, 5,
  9, 10, 10, 10, 1, 8, 2,
  3, 5, 3, 2, 4, 4, 2,
  7, 2, 5, 3, 1, 3, 20,
  2, 7, 3, 3, 1, 3, 10,
  8, 5, 2, 1, 6, 3, 2,
  73, 9, 5, 87, 2, 12, 6,
  2, 1, 7, 2, 5, 1, 7,
  1, 1, 1, 3, 16, 6, 1,
  5, 7, 10, 5, 1, 11, 8,
  2, 16, 7, 1, 2, 1, 1,
  1, 1, 1, 1, 6, 2, 1,
  1, 4, 1, 8, 1, 11, 1,
  4, 1, 5, 34, 13, 18, 1,
  3, 1, 1, 3, 3, 1, 1,
]

export const activity = counts.map((count, i) => ({
  date: new Date(Date.UTC(2026, 7, 26 + i)).toISOString().slice(0, 10),
  count,
  level: count > 8 ? 4 : count > 5 ? 3 : count > 3 ? 2 : count ? 1 : 0,
}))
export type ActivityDay = typeof activity[number]
