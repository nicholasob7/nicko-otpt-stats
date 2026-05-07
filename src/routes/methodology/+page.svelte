<svelte:head>
	<title>Methodology | Nicko OTPT Stats</title>
	<meta
		name="description"
		content="Methodology notes for ordinary and signed-log migration frame comparison."
	/>
</svelte:head>

<section class="page-shell">
	<p class="eyebrow">Methodology</p>
	<h1>Frames expose and obscure.</h1>

	<div class="card">
		<h2>Ordinary scale</h2>
		<p>
			Ordinary scale preserves absolute size. It can make large movements immediately visible, but
			it can also compress smaller disruptions until they appear less significant than they may be
			within their own historical frame.
		</p>
	</div>

	<div class="card">
		<h2>Signed log magnitude</h2>
		<p>
			Net migration can be positive, zero, or negative. A normal logarithmic axis cannot directly
			represent negative values. This project therefore uses a signed-log magnitude frame for the
			visual proof:
		</p>
		<pre><code>sign(value) × log10(1 + abs(value))</code></pre>
		<p>
			This preserves direction while compressing magnitude. It is a comparison frame, not a neutral
			replacement for ordinary scale.
		</p>
	</div>

	<div class="card warning">
		<h2>Current evidence limit</h2>
		<p>
			The present chart is not a source-verified statistical finding. It is a test surface for
			comparing visual frames before raw Stats NZ source lineage and audit rules are added.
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

	pre {
		overflow-x: auto;
		border: 1px solid rgba(148, 163, 184, 0.22);
		border-radius: 0.8rem;
		background: rgba(2, 6, 23, 0.72);
		padding: 0.9rem;
	}

	code {
		color: rgba(191, 219, 254, 0.96);
		font:
			0.95rem/1.5 ui-monospace,
			SFMono-Regular,
			Menlo,
			Monaco,
			Consolas,
			monospace;
	}

	.warning {
		border-color: rgba(251, 191, 36, 0.34);
		background: rgba(120, 53, 15, 0.2);
		color: rgba(254, 243, 199, 0.92);
	}
</style>
