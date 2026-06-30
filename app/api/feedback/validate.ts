type FeedbackInput = {
  message?: string;
  context?: string;
};

type FeedbackResult =
  | { ok: true; value: { message: string; context: string | null } }
  | { ok: false; error: string };

export function validateFeedback(input: FeedbackInput): FeedbackResult {
  const message = (input.message ?? "").trim();
  if (message.length === 0) {
    return { ok: false, error: "Message is required" };
  }
  if (message.length > 5000) {
    return { ok: false, error: "Message is too long" };
  }
  return {
    ok: true,
    value: { message, context: input.context?.trim() || null },
  };
}
