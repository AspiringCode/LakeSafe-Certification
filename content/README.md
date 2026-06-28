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

Every question needs `sourceCitation`. Safety claims must trace to LakeSafe partner or authority sources such as King County Public Health, WA State Parks, Seattle Children's, National Safe Boating Council, or the American Red Cross.

Non-technical contributors can draft in CSV or a spreadsheet with matching columns; convert that sheet to this YAML format before import. The committed seed bank is a development starter and should receive partner review before public launch.
