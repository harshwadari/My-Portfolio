// Score panel supplied by Harsh on 16 Dec 2026. Update these together.
export const gfg = {
  score: 857, rank: 5, potd: 23, streak: 1, best: 4,
  difficulty: [
    {name:"School",value:0}, {name:"Basic",value:74}, {name:"Easy",value:106},
    {name:"Medium",value:121}, {name:"Hard",value:9},
  ],
  verified: "16 Dec 2026",
}

// Separate source: Codolio's GeeksforGeeks-only daily submission tooltips.
// June 15 to December 15, 2026, inclusive.
const daily = [
  2, 1, 0, 6, 1, 2, 1, 0, 3, 0, 2, 6, 1, 1,
  1, 1, 7, 2, 1, 6, 1, 0, 1, 1, 2, 0, 8, 2,
  2, 0, 6, 0, 0, 0, 3, 0, 2, 0, 0, 0, 2, 4,
  4, 1, 0, 5, 0, 0, 0, 0, 0, 1, 2, 2, 0, 0,
  0, 0, 1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0,
  0, 1, 0, 0, 3, 0, 0, 0, 1, 0, 0, 0, 0, 0,
  3, 0, 1, 0, 0, 0, 0, 0, 7, 0, 0, 2, 1, 0,
  0, 6, 0, 3, 1, 0, 3, 1, 1, 1, 0, 1, 5, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0,
  0, 0, 0, 3, 2, 0, 0, 1, 1, 1, 3, 1, 0, 1,
  0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 3, 0,
  9, 0, 1, 0, 1, 32, 9, 3, 0, 2, 0, 0, 1, 0,
  0, 0,
]
export const gfgDays = daily.map((count,i) => {
  return { count, date:new Date(Date.UTC(2026,5,15+i)).toISOString().slice(0,10),
    level:count >= 10 ? 4 : count >= 5 ? 3 : count >= 2 ? 2 : count }
})
