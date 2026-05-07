# nicko-otpt-stats project brief

## Project identity

`nicko-otpt-stats` is a personally marked statistics and data-visualization project rooted from Ote Poti/Dunedin identity. It is not an official New Zealand statistics platform and should not present itself as one.

The project began from an older GoCloud job-application-era React demo that compared New Zealand migration data across roughly a century using different chart scales. The old implementation is not the foundation of this project. The useful inheritance is the analytical idea: different ways of framing the same data can expose or conceal historical facts.

## First thesis

Data does not speak from one neutral angle.

Different analytical frames, such as ordinary scale, logarithmic scale, trailing windows, event annotations, and economic overlays, can expose facts that are hidden in ordinary presentation. The inverse is also true: every frame can conceal or distort something.

The site should examine how subjective analytical choices can reveal real patterns without pretending that visualization is pure objectivity.

## First case study

The first case study will revisit New Zealand migration over a roughly 100-year window.

The remembered anomaly from the original app is that ordinary-scale presentation made World War II-era disruption appear muted or normal, while COVID-era border disruption appeared dominant. In logarithmic scale, World War II and COVID may have produced more similar disruption-shapes.

This claim must be revalidated against the actual source data before being stated as a finding.

Initial working formulation:

The first case study will test whether scale choice changes the apparent historical significance of New Zealand migration disruptions, especially around World War II and COVID-era border disruption.

## Data model philosophy

The project should use foundational national statistics as baseline surfaces. Narrower datasets can then be compared against those baselines to inspect alignment, divergence, distortion, or hidden structure.

Examples of later comparison layers may include:

- migration composition;
- education level and training pathways;
- labour and occupational categories;
- construction-sector capacity;
- housing indicators;
- wages, CPI, productivity, and unemployment;
- historical and policy event annotations.

The project should not begin with causal claims. It should use disciplined comparative language: compare, coincide, align, diverge, suggest, expose, obscure.

## Public and machine-readable layers

The project has two first-class consumers.

Human-facing layer:

- fast;
- minimal;
- readable;
- source-forward;
- not a wall of statistics;
- focused on selected trends and interpretive frames.

Machine-facing layer:

- structured metadata;
- dataset manifests;
- source lineage;
- normalized generated data;
- methodology notes;
- API/source pointers where appropriate.

The visible site should explain selected trends. The machine-readable surfaces should make deeper inspection possible for AI assistants, parsers, and technical readers.

## Technical stack

SvelteKit owns the public web surface:

- routes;
- pages;
- chart views;
- source and methodology pages;
- fast presentation.

TypeScript owns the app contract:

- chart-facing types;
- route data types;
- generated-data validation at the app boundary;
- UI state correctness.

Zig owns the later data pre-audit layer:

- raw data ingestion from checked-in or downloaded source files;
- strict parsing;
- numeric validation;
- year/date normalization;
- rejected-record reporting;
- compact chart-ready JSON generation;
- reproducible audit summaries.

Zig is not decorative. Its role is to make the data-preparation layer explicit, inspectable, and resistant to silent transformation.

## Initial route plan

Initial routes:

- `/`
- `/migration/net`
- `/sources`
- `/methodology`

This is intentionally narrow. The project should not pretend to be a complete national statistics platform at the first milestone.

## Milestone sequence

### Milestone 1: project shell

Create the public surface and conceptual structure.

Scope:

- scaffold SvelteKit with TypeScript;
- create landing page;
- create initial routes;
- add README;
- add this project brief;
- no serious charting yet;
- no live API yet;
- no Zig pipeline yet.

### Milestone 2: first visual proof

Create the first migration visualization.

Scope:

- add one static or manually prepared provisional dataset;
- render the first migration chart;
- add ordinary/logarithmic scale toggle;
- add concise explanatory copy about analytical frames;
- label the dataset as provisional until source verification is complete.

### Milestone 3: data discipline layer

Introduce the pre-audit pipeline.

Scope:

- add Zig tool;
- read raw source data from `data/raw/`;
- validate and normalize source records;
- emit generated chart-ready JSON;
- add generated-data validation in TypeScript;
- render Svelte chart from generated data, not hand-shaped data.

### Milestone 4: reputable source ingestion

Introduce official or reputable external data sources.

Scope:

- identify Stats NZ, RBNZ, World Bank, or other reputable source pathways;
- avoid committing API keys;
- document refresh process;
- preserve raw-source and generated-output distinction.

## Repository policy

This is a fresh project. It should not import the old React implementation.

The older `visual-gocloud-data-app` repo may be made private as temporary historical reference and deleted later once this project has captured the useful analytical idea.

No API keys, tokens, or secrets should be committed.

## Local shell verification

The initial SvelteKit public shell has been locally verified with the following routes rendering successfully:

- `/`
- `/migration/net`
- `/sources`
- `/methodology`

This verification confirms Milestone 1 as a working public surface before the introduction of charting, generated data, live APIs, or the Zig pre-audit pipeline.
