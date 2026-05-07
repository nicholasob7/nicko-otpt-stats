<svelte:head>
	<title>Sources | Nicko OTPT Stats</title>
	<meta
		name="description"
		content="Source status and lineage notes for the Nicko OTPT Stats public data-visualization project."
	/>
</svelte:head>

<section class="page-shell">
	<p class="eyebrow">Sources</p>
	<h1>Source lineage is not sealed yet.</h1>

	<div class="card">
		<h2>Current migration fixture</h2>
		<p>
			The current net-migration chart uses a provisional visual fixture. It exists to test chart
			framing, route shape, and transformation language before source verification is complete.
		</p>
		<p>
			It must not be cited as official New Zealand migration data. Stats NZ source retrieval,
			raw-data capture, and audit lineage remain pending.
		</p>
	</div>

	<div class="card muted">
		<h2>Next source step</h2>
		<p>
			The next source milestone is to retrieve the appropriate Stats NZ migration series, preserve
			the raw source reference, and compare the imported values against the fixture before replacing
			it.
		</p>
	</div>
</section>

<style>
	.page-shell {
		display: grid;
		gap: 1.25rem;
		max-width: 920px;
		margin: 0 auto;
		padding: 4rem 1.25rem;
		color: rgb(226, 232, 240);
	}

	.eyebrow {
		margin: 0;
		color: rgba(125, 211, 252, 0.92);
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	h1,
	h2,
	p {
		margin: 0;
	}

	h1 {
		font-size: clamp(2.1rem, 6vw, 4rem);
		line-height: 1;
		letter-spacing: -0.055em;
	}

	.card {
		display: grid;
		gap: 0.75rem;
		border: 1px solid rgba(148, 163, 184, 0.24);
		border-radius: 1.25rem;
		background: rgba(15, 23, 42, 0.66);
		padding: 1.25rem;
		color: rgba(203, 213, 225, 0.86);
		line-height: 1.7;
	}

	.card h2 {
		color: rgb(248, 250, 252);
		font-size: 1.15rem;
	}

	.card.muted {
		background: rgba(15, 23, 42, 0.38);
	}
</style>
