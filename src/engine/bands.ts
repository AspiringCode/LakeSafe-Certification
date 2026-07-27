export type Band = 1 | 2 | 3 | 4 | 5;

export function computeBand(percentage: number): Band {
  if (percentage >= 90) return 5;
  if (percentage >= 80) return 4;
  if (percentage >= 75) return 3;
  if (percentage >= 60) return 2;
  return 1;
}

export function bandLabel(band: Band): string {
  switch (band) {
    case 5: return "Distinguished";
    case 4: return "Proficient";
    case 3: return "Certified";
    default: return "Not yet certified";
  }
}

export function certifies(band: Band): boolean {
  return band >= 3;
}
