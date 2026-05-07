<script lang="ts">
	import type { MigrationFrame, ProvisionalMigrationPoint } from '$lib/data/provisionalMigration';
	import { signedLogMagnitude } from '$lib/data/provisionalMigration';

	let {
		points,
		frame = 'ordinary'
	}: {
		points: readonly ProvisionalMigrationPoint[];
		frame?: MigrationFrame;
	} = $props();

	const width = 920;
	const height = 420;
	const padding = {
		top: 28,
		right: 28,
		bottom: 54,
		left: 76
	};

	const values = $derived(
		points.map((point) =>
			frame === 'ordinary' ? point.netMigration : signedLogMagnitude(point.netMigration)
		)
	);

	const years = $derived(points.map((point) => point.year));

	const minYear = $derived(Math.min(...years));
	const maxYear = $derived(Math.max(...years));

	const minValue = $derived(Math.min(...values, 0));
	const maxValue = $derived(Math.max(...values, 0));

	const valueRange = $derived(maxValue - minValue || 1);
	const yearRange = $derived(maxYear - minYear || 1);

	const plotWidth = $derived(width - padding.left - padding.right);
	const plotHeight = $derived(height - padding.top - padding.bottom);

	function xForYear(year: number): number {
		return padding.left + ((year - minYear) / yearRange) * plotWidth;
	}

	function yForValue(value: number): number {
		return padding.top + ((maxValue - value) / valueRange) * plotHeight;
	}

	const pathData = $derived(
		points
			.map((point, index) => {
				const value =
					frame === 'ordinary' ? point.netMigration : signedLogMagnitude(point.netMigration);
				const command = index === 0 ? 'M' : 'L';

				return `${command} ${xForYear(point.year).toFixed(2)} ${yForValue(value).toFixed(2)}`;
			})
			.join(' ')
	);

	const zeroY = $derived(yForValue(0));

	function formatValue(value: number): string {
		if (frame === 'ordinary') {
			return new Intl.NumberFormat('en-NZ').format(Math.round(value));
		}

		return value.toFixed(2);
	}

	function displayValue(point: ProvisionalMigrationPoint): string {
		if (frame === 'ordinary') {
			return `${new Intl.NumberFormat('en-NZ').format(point.netMigration)} net migration`;
		}

		return `${signedLogMagnitude(point.netMigration).toFixed(2)} signed-log magnitude`;
	}

	const axisLabel = $derived(
		frame === 'ordinary'
			? 'Net migration fixture value'
			: 'Signed log magnitude: sign(value) × log10(1 + abs(value))'
	);

	const minLabel = $derived(formatValue(minValue));
	const maxLabel = $derived(formatValue(maxValue));
</script>

<div class="chart-shell">
	<div class="chart-meta">
		<p class="eyebrow">Frame: {frame === 'ordinary' ? 'ordinary scale' : 'signed log magnitude'}</p>
		<p>
			{axisLabel}
		</p>
	</div>

	<svg
		viewBox={`0 0 ${width} ${height}`}
		role="img"
		aria-label="Provisional net migration frame comparison chart"
	>
		<line class="axis-line" x1={padding.left} x2={width - padding.right} y1={zeroY} y2={zeroY} />

		<line
			class="axis-stem"
			x1={padding.left}
			x2={padding.left}
			y1={padding.top}
			y2={height - padding.bottom}
		/>

		<line
			class="axis-stem"
			x1={padding.left}
			x2={width - padding.right}
			y1={height - padding.bottom}
			y2={height - padding.bottom}
		/>

		<text class="axis-label y-max" x="16" y={padding.top + 6}>{maxLabel}</text>
		<text class="axis-label y-zero" x="16" y={zeroY + 4}>0</text>
		<text class="axis-label y-min" x="16" y={height - padding.bottom}>{minLabel}</text>

		<text class="axis-label" x={padding.left} y={height - 18}>{minYear}</text>
		<text class="axis-label end" x={width - padding.right} y={height - 18}>{maxYear}</text>

		<path class="data-path" d={pathData} />

		{#each points as point (point.year)}
			{@const transformedValue =
				frame === 'ordinary' ? point.netMigration : signedLogMagnitude(point.netMigration)}
			<circle
				class:negative={point.netMigration < 0}
				class="data-point"
				cx={xForYear(point.year)}
				cy={yForValue(transformedValue)}
				r="4.5"
			>
				<title>{point.year}: {displayValue(point)}</title>
			</circle>
		{/each}
	</svg>
</div>

<style>
	.chart-shell {
		overflow: hidden;
		border: 1px solid rgba(148, 163, 184, 0.24);
		border-radius: 1.25rem;
		background:
			linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.92)),
			radial-gradient(circle at top left, rgba(56, 189, 248, 0.08), transparent 34rem);
		padding: 1rem;
	}

	.chart-meta {
		display: grid;
		gap: 0.25rem;
		margin-bottom: 0.75rem;
		color: rgba(226, 232, 240, 0.8);
		font-size: 0.92rem;
	}

	.chart-meta p {
		margin: 0;
	}

	.eyebrow {
		color: rgba(125, 211, 252, 0.92);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	svg {
		display: block;
		inline-size: 100%;
		block-size: auto;
	}

	.axis-line {
		stroke: rgba(248, 250, 252, 0.28);
		stroke-width: 1.5;
		stroke-dasharray: 6 8;
	}

	.axis-stem {
		stroke: rgba(148, 163, 184, 0.34);
		stroke-width: 1;
	}

	.axis-label {
		fill: rgba(203, 213, 225, 0.74);
		font-size: 0.82rem;
	}

	.axis-label.end {
		text-anchor: end;
	}

	.data-path {
		fill: none;
		stroke: rgba(125, 211, 252, 0.95);
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.data-point {
		fill: rgb(191, 219, 254);
		stroke: rgb(15, 23, 42);
		stroke-width: 2;
	}

	.data-point.negative {
		fill: rgb(253, 186, 116);
	}
</style>
