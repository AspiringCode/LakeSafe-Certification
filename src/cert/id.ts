const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generatePublicId(rng: () => number = Math.random): string {
  const block = () =>
    Array.from(
      { length: 4 },
      () => ALPHABET[Math.floor(rng() * ALPHABET.length)],
    ).join("");

  return `LS-${block()}-${block()}`;
}
