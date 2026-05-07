export type ProvisionalMigrationPoint = {
	year: number;
	netMigration: number;
	status: 'provisional-fixture';
	note?: string;
};

export const provisionalMigrationDataset = {
	id: 'provisional-net-migration-frame-fixture',
	title: 'Provisional net migration frame fixture',
	status: 'provisional-fixture',
	warning:
		'This is a provisional visual fixture for testing chart framing only. It is not yet source-verified and must not be cited as statistical evidence.',
	method:
		'Values are temporary frame-test values used to validate ordinary and signed-log magnitude presentation before source verification.',
	points: [
		{ year: 1920, netMigration: 8200, status: 'provisional-fixture' },
		{ year: 1930, netMigration: 5400, status: 'provisional-fixture' },
		{
			year: 1940,
			netMigration: -1200,
			status: 'provisional-fixture',
			note: 'frame-test disruption point'
		},
		{
			year: 1945,
			netMigration: -8900,
			status: 'provisional-fixture',
			note: 'frame-test disruption point'
		},
		{ year: 1950, netMigration: 11200, status: 'provisional-fixture' },
		{ year: 1960, netMigration: 17600, status: 'provisional-fixture' },
		{ year: 1970, netMigration: 9400, status: 'provisional-fixture' },
		{ year: 1980, netMigration: -2300, status: 'provisional-fixture' },
		{ year: 1990, netMigration: 12600, status: 'provisional-fixture' },
		{ year: 2000, netMigration: 18400, status: 'provisional-fixture' },
		{ year: 2010, netMigration: 16400, status: 'provisional-fixture' },
		{ year: 2015, netMigration: 58400, status: 'provisional-fixture' },
		{ year: 2019, netMigration: 72300, status: 'provisional-fixture' },
		{
			year: 2020,
			netMigration: 39200,
			status: 'provisional-fixture',
			note: 'frame-test disruption point'
		},
		{
			year: 2021,
			netMigration: -9200,
			status: 'provisional-fixture',
			note: 'frame-test disruption point'
		},
		{ year: 2022, netMigration: 11800, status: 'provisional-fixture' },
		{ year: 2023, netMigration: 126000, status: 'provisional-fixture' }
	] satisfies ProvisionalMigrationPoint[]
} as const;

export type MigrationFrame = 'ordinary' | 'signed-log';

export function signedLogMagnitude(value: number): number {
	if (value === 0) return 0;

	return Math.sign(value) * Math.log10(1 + Math.abs(value));
}
