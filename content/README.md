# LakeSafe Certification Content

Seed files live in `content/levels/*.yaml` and are imported with:

```bash
npm run db:seed
```

Each level file contains:

- `slug`, `levelNumber`, `name`, `numQuestions`, `timeLimitMinutes`, `passPct`, `poolMultiplier`
- `topics`: declared topic names used for result breakdown and resource anchors
- `questions`: the reviewed question bank

Question shapes:

- `mc`, `scenario`, `signage`: `options` is a string array, `correct: { index }`. `signage` also requires `imagePath`.
- `tf_justify`: `options: { verdict: ["True", "False"], reasons: [...] }`, `correct: { verdict, reasonIndex }`.
- `ordering`: `options: { items: [...] }`, `correct: { order: [...] }`.
- Options, reasons, and ordering items are displayed in a shuffled order per attempt. `correct` refers to the order written here. Do not write options that depend on position, such as "All of the above".

Every question needs `sourceCitation`. Safety claims must trace to LakeSafe partner or authority sources such as King County Public Health, WA State Parks, Seattle Children's, National Safe Boating Council, or the American Red Cross.

Non-technical contributors can draft in CSV or a spreadsheet with matching columns; convert that sheet to this YAML format before import. The committed seed bank is a development starter and should receive partner review before public launch.

## Windowed levels

Some levels (for example `content/levels/level-3.yaml`) are gated behind scheduled testing windows rather than being available on demand. These add two fields on top of the base shape above:

- `windowed: true` — marks the level as window-gated.
- `topicWeights` — a map of topic name to the number of questions drawn from that topic in a single generated exam (must sum to `numQuestions`). The `questions` pool for a windowed level must contain at least `poolMultiplier` (default 3) times each topic's weight, so a fresh, non-repeating question set can be assembled per window.

**Each testing window needs its own non-repeating question set.** The committed pool for a windowed level (e.g. Level 3's 120 questions across 3x the per-topic weight) covers exactly one testing window's worth of freshly-generatable exams. If a second testing window is ever added for a windowed level, it must get its own `questionSets` row and its own pool of questions tagged to that set — reusing the same question pool across two windows would let questions repeat between windows, which the certification format (see the LakeSafe Level 3 source document, Section 2, "Question generation") explicitly prohibits. Do not extend an existing window's pool to cover a second window; author a new, separate pool instead.
