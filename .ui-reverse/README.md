# premium-ui-reverse workspace

This directory is the only persistent write area for website analysis.
Keep the skill directory itself read-only during a run.

## Model

- A **site** is one reference website. It is only a stable grouping.
- A **run** is one complete execution: fresh analysis + one diverged product.
- Every run re-analyzes the site. Different models, agents, prompts, or reruns
  are separate runs; do not reuse another run's report or signature moments.
- The **library** holds one template card per run and cross-run pattern cards.

## Structure

```text
.ui-reverse/
├── README.md
├── config.json
├── index.json
├── index.html                         # workspace dashboard (open this first)
├── dashboard/
│   ├── dashboard.css
│   └── dashboard.js
├── sites/
│   └── <site-slug>/
│       ├── site.md
│       └── runs/
│           ├── README.md              # run comparison table
│           └── <product-slug>/        # one complete execution (product name first)
│               ├── run.md             # product name/model/agent/prompt/created/status
│               ├── source/            # immutable input evidence for this run
│               │   ├── original/
│               │   ├── derived/
│               │   └── manifest.json
│               ├── captures/          # this run's browser evidence
│               │   └── <YYYYMMDD-HHMMSS>/
│               ├── work/              # this run's analysis notes: 00-07
│               ├── analysis/          # this run's Chinese report + checklist
│               └── product/           # this run's diverged product
│                   ├── product.md
│                   ├── design/        # tokens + translation map
│                   ├── build/         # standalone HTML/CSS/JS
│                   └── evidence/      # screenshots + verification
├── library/
│   ├── index.json
│   ├── templates/                     # one card per run
│   └── patterns/                      # cross-run UX/UI pattern cards + demos
└── archive/                           # old runs, never silent deletes
```

## Dashboard

Open `index.html` for a workspace overview: every site, run, product, report,
preview, evidence link, template card, and pattern card. Markdown artifacts get
generated `.html` reader pages; pattern demos (`demo/index.html`) are embedded
in fixed live stages. The dashboard links readers and real demos; `.md` remains
the source of truth. Rebuild it with:

```bash
python scripts/workspace.py dashboard --root .
```

It is generated from `index.json` + `library/index.json`; do not edit it by hand.

## Rules

- Each run is self-contained: source, captures, work, analysis, product, and
  evidence all live under `sites/<site>/runs/<product-slug>/`.
- Raw source files in `source/original/` are immutable. Put transformations in
  `source/derived/` and record them in `source/manifest.json`.
- Every browser capture gets a new `captures/<YYYYMMDD-HHMMSS>/` directory.
  Never overwrite an earlier capture.
- `index.json` is the single source of truth for site/run status;
  `library/index.json` is the single source of truth for the library catalog.
- Run status: initialized → captured → analyzed → designed → built → verified
  → archived.
- Use kebab-case IDs. Site IDs name the reference site itself, not a page
  suffix: use `victorialavine`, not `victorialavine-home`; put the page scope in
  `site.md`. Run IDs/directories: product name first, e.g.
  `fieldnote-coffee`; append `-2`, a date, or a variant only when needed.
  Timestamp, model, agent, variant, prompt, and original ID live in `run.md`
  and `index.json`.
- If a decision only exists in chat, write it to the run's `work/decisions.md`
  or `run.md`; otherwise it did not happen.
