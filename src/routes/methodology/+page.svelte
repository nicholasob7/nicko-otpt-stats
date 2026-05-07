<svelte:head>
	<title>Methodology | nicko-otpt-stats</title>
</svelte:head>

<section class="page">
	<h1>Methodology</h1>
	<p>
		The project treats data presentation as interpretive. Ordinary scale, logarithmic scale,
		trailing windows, event annotations, and overlays can reveal patterns while also hiding others.
		The method is to make those frames explicit.
	</p>
	<p>
		The later Zig layer will function as a deterministic pre-audit stage for raw data: parse,
		validate, normalize, reject malformed records, and emit chart-ready generated data for the
		Svelte interface.
	</p>
</section>

<style>
	.page {
		max-width: 760px;
		margin: 0 auto;
		padding: clamp(3rem, 8vw, 7rem) clamp(1rem, 4vw, 3rem);
	}

	h1 {
		margin: 0 0 1rem;
		font-size: clamp(2.4rem, 7vw, 5rem);
		letter-spacing: -0.06em;
	}

	p {
		color: rgb(244 241 234 / 0.76);
		font-size: clamp(1.05rem, 2vw, 1.22rem);
		line-height: 1.65;
	}
</style>
