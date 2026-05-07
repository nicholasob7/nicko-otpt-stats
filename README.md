# nicko-otpt-stats

A small SvelteKit/TypeScript statistics and data-visualization project for inspecting New Zealand demographic and economic time-series data.

The project begins with migration as its first case study: how ordinary and logarithmic chart scales can change the apparent significance of historical disruption, especially across long time windows.

This is not an official statistics platform. It is a personally marked analytical project rooted from Ote Poti/Dunedin identity.

## Project status

Initial planning and scaffold stage.

The first implementation target is a narrow public surface:

- home page;
- net migration page;
- sources page;
- methodology page.

The first technical target is a clean SvelteKit shell. Later milestones will add charting, generated data, and a Zig-based pre-audit layer for deterministic data normalization.

## Technical direction

- SvelteKit for routes and presentation.
- TypeScript for app-facing data contracts.
- Zig for later raw-data validation, normalization, and generated chart data.

## Project brief

See `docs/project-brief.md`.
