import type { ClientQuestion } from "@/server/attempts";
import { shuffle } from "./select";

// FNV-1a hash feeding mulberry32: small, deterministic, not for security.
function seededRng(seed: string): () => number {
  let state = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    state = Math.imul(state ^ seed.charCodeAt(i), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Authored option indices in the order this attempt displays them. Responses
 * keep using authored indices, so scoring does not depend on display order.
 */
export function optionOrder(
  attemptId: string,
  question: Pick<ClientQuestion, "id" | "type" | "options">,
): number[] {
  const options = question.options as
    | string[]
    | { reasons: string[] }
    | { items: string[] };
  const list = Array.isArray(options)
    ? options
    : "reasons" in options
      ? options.reasons
      : options.items;
  const authored = list.map((_, i) => i);
  const order = shuffle(authored, seededRng(`${attemptId}:${question.id}`));

  // Most ordering items are authored in the answer order, so never start there.
  if (question.type === "ordering" && order.every((v, i) => v === i)) {
    order.push(order.shift()!);
  }
  return order;
}
