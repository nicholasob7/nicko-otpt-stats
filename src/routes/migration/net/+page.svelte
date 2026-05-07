<svelte:head>
	<title>Net migration | nicko-otpt-stats</title>
	<meta name="description" content="Initial route for the New Zealand net migration case study." />
</svelte:head>

<section class="page">
	<p class="eyebrow">Case study 01</p>
	<h1>Net migration as a baseline surface.</h1>
	<p>
		This route will hold the first migration chart: a long-window comparison of ordinary and
		logarithmic presentation. The first task is not to prove a causal claim. The first task is to
		test how scale choice changes the apparent shape of historical disruption.
	</p>

	<div class="placeholder">
		<p>Chart surface pending verified source data.</p>
	</div>
</section>

<style>
	.page {
		max-width: 880px;
		margin: 0 auto;
		padding: clamp(3rem, 8vw, 7rem) clamp(1rem, 4vw, 3rem);
	}

	.eyebrow {
		margin: 0 0 1rem;
		color: rgb(244 241 234 / 0.62);
		text-transform: uppercase;
		letter-spacing: 0.14em;
		font-size: 0.78rem;
	}

	h1 {
		max-width: 760px;
		margin: 0;
		font-size: clamp(2.6rem, 7vw, 5.4rem);
		line-height: 0.96;
		letter-spacing: -0.06em;
	}

	p {
		max-width: 720px;
		color: rgb(244 241 234 / 0.76);
		font-size: clamp(1.05rem, 2vw, 1.22rem);
		line-height: 1.65;
	}

	.placeholder {
		margin-top: 2.5rem;
		border: 1px solid rgb(244 241 234 / 0.16);
		border-radius: 1.25rem;
		padding: 2rem;
		background: rgb(244 241 234 / 0.04);
	}
</style>
