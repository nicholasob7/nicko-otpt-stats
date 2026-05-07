<script lang="ts">
	import MigrationFrameChart from '$lib/components/MigrationFrameChart.svelte';
	import { provisionalMigrationDataset, type MigrationFrame } from '$lib/data/provisionalMigration';

	let frame = $state<MigrationFrame>('ordinary');
</script>

<svelte:head>
	<title>Net migration frame comparison | Nicko OTPT Stats</title>
	<meta
		name="description"
		content="A provisional visual proof comparing ordinary and signed-log magnitude frames for net migration data."
	/>
</svelte:head>

<section class="page-shell">
	<div class="hero">
		<p class="eyebrow">Migration / net</p>
		<h1>Net migration, frame comparison.</h1>
		<p class="lede">
			This page tests how the same provisional net-migration fixture behaves under ordinary scale
			and signed-log magnitude framing.
		</p>
	</div>

	<div class="warning" role="note">
		<strong>Provisional visual fixture.</strong>
		<span>{provisionalMigrationDataset.warning}</span>
	</div>

	<div class="controls" aria-label="Chart frame controls">
		<button class:active={frame === 'ordinary'} type="button" onclick={() => (frame = 'ordinary')}>
			Ordinary scale
		</button>
		<button
			class:active={frame === 'signed-log'}
			type="button"
			onclick={() => (frame = 'signed-log')}
		>
			Signed log magnitude
		</button>
	</div>

	<MigrationFrameChart points={provisionalMigrationDataset.points} {frame} />

	<div class="notes">
		<h2>Reading discipline</h2>
		<p>
			The purpose here is to compare frames, not to assert findings. Ordinary scale can expose large
			absolute movements while obscuring smaller disruptions. Signed-log magnitude can make
			disruption-shapes easier to inspect while compressing absolute size.
		</p>
		<p>
			The World War II and COVID-era comparison remains unverified. It should not be stated as a
			finding until source lineage, raw values, and transformation rules are sealed.
		</p>
	</div>
</section>

<style>
	.page-shell {
		display: grid;
		gap: 1.5rem;
		max-width: 1120px;
		margin: 0 auto;
		padding: 4rem 1.25rem;
		color: rgb(226, 232, 240);
	}

	.hero {
		display: grid;
		gap: 0.75rem;
		max-width: 760px;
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
		font-size: clamp(2.2rem, 7vw, 4.6rem);
		line-height: 0.96;
		letter-spacing: -0.06em;
	}

	h2 {
		font-size: 1.2rem;
	}

	.lede {
		color: rgba(203, 213, 225, 0.82);
		font-size: 1.08rem;
		line-height: 1.7;
	}

	.warning {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.55rem;
		border: 1px solid rgba(251, 191, 36, 0.34);
		border-radius: 1rem;
		background: rgba(120, 53, 15, 0.22);
		padding: 1rem;
		color: rgba(254, 243, 199, 0.92);
		line-height: 1.55;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	button {
		border: 1px solid rgba(148, 163, 184, 0.34);
		border-radius: 999px;
		background: rgba(15, 23, 42, 0.72);
		color: rgba(226, 232, 240, 0.88);
		cursor: pointer;
		font: inherit;
		font-weight: 700;
		padding: 0.72rem 1rem;
	}

	button:hover,
	button:focus-visible,
	button.active {
		border-color: rgba(125, 211, 252, 0.82);
		background: rgba(14, 116, 144, 0.28);
		color: rgb(240, 249, 255);
	}

	.notes {
		display: grid;
		gap: 0.8rem;
		max-width: 820px;
		color: rgba(203, 213, 225, 0.82);
		line-height: 1.7;
	}
</style>
