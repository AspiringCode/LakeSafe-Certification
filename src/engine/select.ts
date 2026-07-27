export type PoolItem = { id: string; topicId: string };

export function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function selectQuestions(
  pool: PoolItem[],
  count: number,
  rng: () => number,
): string[] {
  const byTopic = new Map<string, PoolItem[]>();
  for (const item of pool) {
    if (!byTopic.has(item.topicId)) byTopic.set(item.topicId, []);
    byTopic.get(item.topicId)!.push(item);
  }

  const buckets = [...byTopic.values()].map((items) => shuffle(items, rng));
  const order = shuffle(buckets, rng);

  const picked: string[] = [];
  let progress = true;
  while (picked.length < count && progress) {
    progress = false;
    for (const bucket of order) {
      if (picked.length >= count) break;
      const next = bucket.shift();
      if (next) {
        picked.push(next.id);
        progress = true;
      }
    }
  }

  return picked.slice(0, count);
}
