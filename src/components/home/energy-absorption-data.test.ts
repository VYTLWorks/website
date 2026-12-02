import { describe, expect, it } from 'vitest';
import {
	ABSORPTION_SERIES,
	DENSITY_DOMAIN,
	ENERGY_DOMAIN,
	toScientific,
} from '#/components/home/energy-absorption-data.ts';

describe('ABSORPTION_SERIES', () => {
	it('keeps every point inside the plotted domain', () => {
		for (const series of ABSORPTION_SERIES) {
			for (const [density, energy] of series.points) {
				expect(density).toBeGreaterThanOrEqual(DENSITY_DOMAIN[0]);
				expect(density).toBeLessThanOrEqual(DENSITY_DOMAIN[1]);
				expect(energy).toBeGreaterThanOrEqual(ENERGY_DOMAIN[0]);
				expect(energy).toBeLessThanOrEqual(ENERGY_DOMAIN[1]);
			}
		}
	});

	it('marks exactly our two structures as ours', () => {
		expect(ABSORPTION_SERIES.filter((series) => series.isOurs).map((series) => series.key)).toEqual(
			['sequentialLineModes', 'metacrashcan'],
		);
	});
});

describe('toScientific', () => {
	it('splits a power of ten into mantissa and exponent', () => {
		expect(toScientific(7.34)).toEqual({ mantissa: 2.2, power: 7 });
		expect(toScientific(-0.27)).toEqual({ mantissa: 5.4, power: -1 });
	});
});