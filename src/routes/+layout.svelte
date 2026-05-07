<script lang="ts">
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<div class="site-shell">
	<header class="site-header">
		<a class="site-title" href={resolve('/')}>nicko-otpt-stats</a>
		<nav aria-label="Primary navigation">
			<a href={resolve('/migration/net')}>Migration</a>
			<a href={resolve('/sources')}>Sources</a>
			<a href={resolve('/methodology')}>Methodology</a>
		</nav>
	</header>

	<main>
		{@render children()}
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family:
			Inter,
			ui-sans-serif,
			system-ui,
			-apple-system,
			BlinkMacSystemFont,
			'Segoe UI',
			sans-serif;
		background: #101113;
		color: #f4f1ea;
	}

	:global(a) {
		color: inherit;
	}

	.site-shell {
		min-height: 100vh;
	}

	.site-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1.25rem clamp(1rem, 4vw, 3rem);
		border-bottom: 1px solid rgb(244 241 234 / 0.14);
	}

	.site-title {
		font-weight: 700;
		letter-spacing: 0.02em;
		text-decoration: none;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		font-size: 0.95rem;
		color: rgb(244 241 234 / 0.76);
	}

	nav a {
		text-decoration: none;
	}

	nav a:hover {
		color: #f4f1ea;
	}
</style>
