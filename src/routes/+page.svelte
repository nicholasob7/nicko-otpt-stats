<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>nicko-otpt-stats</title>
	<meta
		name="description"
		content="A personally marked Ote Poti statistics and data-visualization project using SvelteKit, TypeScript, and later Zig."
	/>
</svelte:head>

<section class="hero">
	<p class="eyebrow">Ote Poti statistics lens</p>
	<h1>Different frames expose different facts.</h1>
	<p class="lede">
		nicko-otpt-stats is a small public data-visualization project for inspecting New Zealand
		demographic and economic time-series data without pretending that one chart frame is neutral or
		complete.
	</p>

	<div class="actions">
		<a href={resolve('/migration/net')}>Start with migration</a>
		<a href={resolve('/methodology')}>Read methodology</a>
	</div>
</section>

<section class="panel">
	<h2>Initial case study</h2>
	<p>
		The first analytical surface will revisit New Zealand migration over a long historical window,
		comparing ordinary and logarithmic presentation to test whether major disruptions such as World
		War II and COVID-era border disruption appear differently under different scales.
	</p>
</section>

<style>
	.hero,
	.panel {
		max-width: 880px;
		margin: 0 auto;
		padding: clamp(3rem, 8vw, 7rem) clamp(1rem, 4vw, 3rem);
	}

	.panel {
		padding-top: 0;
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
		font-size: clamp(3rem, 9vw, 6.8rem);
		line-height: 0.92;
		letter-spacing: -0.07em;
	}

	h2 {
		margin: 0 0 1rem;
		font-size: clamp(1.6rem, 4vw, 2.6rem);
		letter-spacing: -0.04em;
	}

	.lede,
	.panel p {
		max-width: 720px;
		color: rgb(244 241 234 / 0.76);
		font-size: clamp(1.05rem, 2vw, 1.28rem);
		line-height: 1.65;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: 2rem;
	}

	.actions a {
		border: 1px solid rgb(244 241 234 / 0.2);
		border-radius: 999px;
		padding: 0.8rem 1.05rem;
		text-decoration: none;
		background: rgb(244 241 234 / 0.06);
	}

	.actions a:hover {
		background: rgb(244 241 234 / 0.12);
	}
</style>
