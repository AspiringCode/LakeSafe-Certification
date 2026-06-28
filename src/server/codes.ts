const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".replace(/[ILO]/g, "");

export function generateAccessCode(rng: () => number = Math.random): string {
  return Array.from(
    { length: 6 },
    () => ALPHABET[Math.floor(rng() * ALPHABET.length)],
  ).join("");
}
