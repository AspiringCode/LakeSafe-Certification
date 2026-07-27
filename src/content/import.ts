import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { levels, topics, questions, questionSets } from "@/db/schema";
import { LevelSeedSchema } from "./types";
import { validateLevelSeed } from "./validate";

const CONTENT_DIR = path.join(process.cwd(), "content", "levels");

export async function importAllLevels(): Promise<void> {
  const files = readdirSync(CONTENT_DIR).filter(
    (f) => f.endsWith(".yaml") || f.endsWith(".yml"),
  );
  const seeds = files.map((f) =>
    LevelSeedSchema.parse(parse(readFileSync(path.join(CONTENT_DIR, f), "utf8"))),
  );

  const allErrors = seeds.flatMap((s) =>
    validateLevelSeed(s, { checkImages: true }),
  );
  if (allErrors.length) {
    console.error(`Seed validation failed:\n${allErrors.join("\n")}`);
    process.exit(1);
  }

  for (const seed of seeds) {
    const [lvl] = await db
      .insert(levels)
      .values({
        slug: seed.slug,
        levelNumber: seed.levelNumber,
        name: seed.name,
        numQuestions: seed.numQuestions,
        timeLimitMinutes: seed.timeLimitMinutes,
        passPct: seed.passPct,
        poolMultiplier: seed.poolMultiplier,
        windowed: seed.windowed ?? false,
        topicWeights: seed.topicWeights ?? null,
        active: true,
      })
      .onConflictDoUpdate({
        target: levels.slug,
        set: {
          levelNumber: seed.levelNumber,
          name: seed.name,
          numQuestions: seed.numQuestions,
          timeLimitMinutes: seed.timeLimitMinutes,
          passPct: seed.passPct,
          poolMultiplier: seed.poolMultiplier,
          windowed: seed.windowed ?? false,
          topicWeights: seed.topicWeights ?? null,
          active: true,
        },
      })
      .returning();

    await db.delete(questions).where(eq(questions.levelId, lvl.id));
    await db.delete(topics).where(eq(topics.levelId, lvl.id));

    const topicRows = await db
      .insert(topics)
      .values(seed.topics.map((name) => ({ levelId: lvl.id, name })))
      .returning();
    const topicId = new Map(topicRows.map((t) => [t.name, t.id]));

    let questionSetId: string | null = null;
    if (seed.windowed) {
      const [existingSet] = await db
        .select()
        .from(questionSets)
        .where(eq(questionSets.levelId, lvl.id));
      if (existingSet) {
        questionSetId = existingSet.id;
      } else {
        const [newSet] = await db
          .insert(questionSets)
          .values({ levelId: lvl.id, label: `${seed.name} - imported pool` })
          .returning();
        questionSetId = newSet.id;
      }
    }

    await db.insert(questions).values(
      seed.questions.map((q) => ({
        levelId: lvl.id,
        topicId: topicId.get(q.topic)!,
        questionSetId,
        externalKey: q.externalKey,
        type: q.type,
        prompt: q.prompt,
        imagePath: q.imagePath ?? null,
        options: q.options,
        correct: q.correct,
        sourceCitation: q.sourceCitation,
        active: true,
      })),
    );
  }

  console.log(`Imported ${seeds.length} levels.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  importAllLevels().then(() => process.exit(0));
}
