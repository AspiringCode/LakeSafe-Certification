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

  return errors;
}
