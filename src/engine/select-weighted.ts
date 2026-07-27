import type { PoolItem } from "./select";
import { shuffle } from "./select";

export function selectWeightedQuestions(
  pool: PoolItem[],
  weights: Record<string, number>,
  rng: () => number,
): string[] {
  const byTopic = new Map<string, PoolItem[]>();
  for (const item of pool) {
    if (!byTopic.has(item.topicId)) byTopic.set(item.topicId, []);
    byTopic.get(item.topicId)!.push(item);
  }

  const picked: string[] = [];
  for (const topicId of Object.keys(weights).sort()) {
    const need = weights[topicId];
    const available = byTopic.get(topicId) ?? [];
    if (available.length < need) {
      throw new Error(
        `Insufficient questions for topic "${topicId}": need ${need}, have ${available.length}`,
      );
    }
    picked.push(...shuffle(available, rng).slice(0, need).map((q) => q.id));
  }
  return shuffle(picked, rng);
}
