// Some content topic names are the literal, source-traceable curriculum
// wording used for authoring (see docs/superpowers/plans/2026-07-22-phase-b-competition-layer.md
// pre-flight resolution #1). Where that wording conflicts with the
// no-rescue/lifeguard/competition-wording constraint, this maps the
// internal topic name to what students actually see.
const DISPLAY_LABELS: Record<string, string> = {
  "Rescue priority chain and bystander action": "Response priority and bystander action",
};

export function topicDisplayLabel(topic: string): string {
  return DISPLAY_LABELS[topic] ?? topic;
}
