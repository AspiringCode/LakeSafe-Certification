import { existsSync } from "node:fs";
import path from "node:path";
import type { LevelSeed } from "./types";

export function validateLevelSeed(
  seed: LevelSeed,
  opts: { checkImages?: boolean } = {},
): string[] {
  const errors: string[] = [];
  const minPool = Math.ceil(seed.poolMultiplier * seed.numQuestions);
  if (seed.questions.length < minPool) {
    errors.push(
      `Level ${seed.slug}: pool too small (${seed.questions.length} < required ${minPool})`,
    );
  }

  const topicSet = new Set(seed.topics);
  const keys = new Set<string>();

  for (const q of seed.questions) {
    if (!topicSet.has(q.topic)) {
      errors.push(
        `Level ${seed.slug}: question ${q.externalKey} has topic "${q.topic}" not in level topics`,
      );
    }
    if (keys.has(q.externalKey)) {
      errors.push(`Level ${seed.slug}: duplicate externalKey ${q.externalKey}`);
    }
    keys.add(q.externalKey);

    if (opts.checkImages && q.imagePath) {
      const p = path.join(
        process.cwd(),
        "public",
        q.imagePath.replace(/^\//, ""),
      );
      if (!existsSync(p)) {
        errors.push(
          `Level ${seed.slug}: question ${q.externalKey} imagePath not found: ${q.imagePath}`,
        );
      }
    }
  }

  if (seed.windowed) {
    if (!seed.topicWeights) {
      errors.push(`Level ${seed.slug}: windowed levels require topicWeights`);
    } else {
      const total = Object.values(seed.topicWeights).reduce((a, b) => a + b, 0);
      if (total !== seed.numQuestions) {
        errors.push(
          `Level ${seed.slug}: topicWeights sum to ${total} but numQuestions is ${seed.numQuestions}`,
        );
      }
      const counts = new Map<string, number>();
      for (const q of seed.questions) counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1);
      for (const [topic, weight] of Object.entries(seed.topicWeights)) {
        if (!topicSet.has(topic)) {
          errors.push(`Level ${seed.slug}: topicWeights references undeclared topic "${topic}"`);
          continue;
        }
        const have = counts.get(topic) ?? 0;
        if (have < weight) {
          errors.push(
            `Level ${seed.slug}: topic "${topic}" needs at least ${weight} questions, has ${have}`,
          );
        }
      }
    }
  }

  return errors;
}
