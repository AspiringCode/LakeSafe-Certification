import { eq, inArray } from "drizzle-orm";
import { db } from "@/db/client";
import { levels, questionSets, testingWindows } from "@/db/schema";

type AdminSession = { user?: { id?: string; role?: string } } | null;

export function assertAdmin(session: AdminSession): void {
  if (session?.user?.role !== "admin") throw new Error("Not authorized");
}

type WindowInput = {
  name: string;
  levelId: string;
  questionSetId: string;
  opensAt: string;
  closesAt: string;
};
type WindowResult = { ok: true; value: WindowInput } | { ok: false; error: string };

export function validateWindowInput(input: WindowInput): WindowResult {
  if (!input.name.trim()) return { ok: false, error: "Name is required" };
  if (!input.levelId) return { ok: false, error: "Level is required" };
  if (!input.questionSetId) return { ok: false, error: "A question set must be attached" };
  if (new Date(input.closesAt) <= new Date(input.opensAt)) {
    return { ok: false, error: "Close date must be after the open date" };
  }
  return { ok: true, value: input };
}

export async function listWindows(session: AdminSession, levelId?: string) {
  assertAdmin(session);

  const windowRows = levelId
    ? await db.select().from(testingWindows).where(eq(testingWindows.levelId, levelId))
    : await db.select().from(testingWindows);

  const levelRows = await db.select().from(levels);
  const questionSetRows = windowRows.length
    ? await db
        .select()
        .from(questionSets)
        .where(
          inArray(
            questionSets.id,
            windowRows
              .map((w) => w.questionSetId)
              .filter((id): id is string => id !== null),
          ),
        )
    : [];

  const levelById = new Map(levelRows.map((l) => [l.id, l]));
  const questionSetById = new Map(questionSetRows.map((qs) => [qs.id, qs]));

  return windowRows.map((w) => ({
    id: w.id,
    name: w.name,
    levelId: w.levelId,
    levelName: levelById.get(w.levelId)?.name ?? "Unknown level",
    questionSetId: w.questionSetId,
    questionSetLabel: w.questionSetId
      ? (questionSetById.get(w.questionSetId)?.label ?? "Unknown set")
      : null,
    opensAt: w.opensAt,
    closesAt: w.closesAt,
    status: w.status,
    createdAt: w.createdAt,
  }));
}

export async function listLevelsAndQuestionSets(session: AdminSession) {
  assertAdmin(session);
  const levelRows = await db.select().from(levels);
  const questionSetRows = await db.select().from(questionSets);
  return {
    levels: levelRows.map((l) => ({ id: l.id, name: l.name })),
    questionSets: questionSetRows.map((qs) => ({
      id: qs.id,
      levelId: qs.levelId,
      label: qs.label,
    })),
  };
}

export async function createWindow(session: AdminSession, input: WindowInput) {
  assertAdmin(session);

  const validated = validateWindowInput(input);
  if (!validated.ok) {
    throw new Error(validated.error);
  }

  const [questionSet] = await db
    .select()
    .from(questionSets)
    .where(eq(questionSets.id, validated.value.questionSetId));
  if (!questionSet || questionSet.levelId !== validated.value.levelId) {
    throw new Error("The selected question set does not belong to the selected level");
  }

  const [row] = await db
    .insert(testingWindows)
    .values({
      levelId: validated.value.levelId,
      questionSetId: validated.value.questionSetId,
      name: validated.value.name,
      opensAt: new Date(validated.value.opensAt),
      closesAt: new Date(validated.value.closesAt),
    })
    .returning();

  return row;
}

export async function setWindowStatus(
  session: AdminSession,
  windowId: string,
  status: "scheduled" | "open" | "closed",
) {
  assertAdmin(session);

  const [window] = await db
    .select()
    .from(testingWindows)
    .where(eq(testingWindows.id, windowId));
  if (!window) {
    throw new Error("Window not found");
  }
  if (status === "open" && !window.questionSetId) {
    throw new Error("Cannot open a window with no question set attached");
  }

  const [row] = await db
    .update(testingWindows)
    .set({ status })
    .where(eq(testingWindows.id, windowId))
    .returning();

  return row;
}
