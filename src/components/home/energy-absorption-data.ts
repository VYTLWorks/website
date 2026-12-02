/**
 * Specific energy absorption against relative density for the structures compared in Figure 1c
 * (public/assets/figures/dissipative-metamaterials-figure.png). Each value is measured from the
 * pixels of that figure against its axis ticks, so it is approximate: each pair is
 * [log10 relative density, log10 specific energy absorption in J/m³]. Snap-through materials have
 * no marker in the figure, so their point is the centre of their shaded area.
 */

export type SeriesKey =
	| 'sequentialLineModes'
	| 'metacrashcan'
	| 'ceramicNanolattices'
	| 'nickelMicrolattices'
	| 'nanospinodal'
	| 'tensegrity'
	| 'steelMicrolattices'
	| 'liquidMetal'
	| 'snapThrough'
	| 'honeycombInPlane'
	| 'metalFoams'
	| 'batteryBoxProtection';

export enum SeriesMarker {
	DOT = 'dot',
	CROSS = 'cross',
	RING = 'ring',
}

export interface AbsorptionSeries {
	key: SeriesKey;
	/** Structures built on our metamaterial, drawn in the highlight colour. */
	isOurs: boolean;
	marker: SeriesMarker;
	points: readonly (readonly [number, number])[];
}

export const DENSITY_DOMAIN = [-2.5, 0] as const;
export const ENERGY_DOMAIN = [4, 8] as const;

export const ABSORPTION_SERIES: readonly AbsorptionSeries[] = [
	{
		key: 'sequentialLineModes',
		isOurs: true,
		marker: SeriesMarker.DOT,
		points: [
			[-0.37, 6.91],
			[-0.36, 7.11],
			[-0.36, 7.3],
		],
	},
	{
		key: 'metacrashcan',
		isOurs: true,
		marker: SeriesMarker.CROSS,
		points: [
			[-0.92, 6.87],
			[-0.58, 7.25],
			[-0.53, 7.43],
		],
	},
	{
		key: 'ceramicNanolattices',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.88, 5.6],
			[-1.54, 6.38],
			[-1.31, 6.85],
			[-1.1, 7.33],
		],
	},
	{
		key: 'nickelMicrolattices',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-2, 6.17],
			[-1.85, 6.31],
		],
	},
	{
		key: 'nanospinodal',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-0.82, 7.5],
			[-0.72, 7.61],
			[-0.64, 7.65],
		],
	},
	{
		key: 'tensegrity',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.4, 5.15],
			[-1.1, 5.48],
			[-0.92, 5.65],
		],
	},
	{
		key: 'steelMicrolattices',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.01, 6.56],
			[-0.71, 6.91],
			[-0.57, 7.37],
			[-0.53, 7.12],
		],
	},
	{
		key: 'liquidMetal',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.01, 5.51],
			[-0.89, 5.61],
			[-0.7, 5.85],
			[-0.61, 5.97],
		],
	},
	{
		key: 'snapThrough',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [[-2.3, 7.49]],
	},
	{
		key: 'honeycombInPlane',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.58, 4.42],
			[-1.48, 4.65],
			[-1.39, 4.84],
		],
	},
	{
		key: 'metalFoams',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [
			[-1.16, 5.72],
			[-0.77, 6.2],
			[-0.52, 6.61],
		],
	},
	{
		key: 'batteryBoxProtection',
		isOurs: false,
		marker: SeriesMarker.RING,
		points: [[-1.01, 5.89]],
	},
];

/** Splits 10^`exponent` into a mantissa and a power of ten, for display as m × 10ⁿ. */
export function toScientific(exponent: number): { mantissa: number; power: number } {
	const power = Math.floor(exponent);

	return { mantissa: Math.round(10 ** (exponent - power) * 10) / 10, power };
}
/** Writes `value` in superscript digits, such as ⁻² for -2. */
export function superscript(value: number): string {
	const digits = '⁰¹²³⁴⁵⁶⁷⁸⁹';

	return String(value)
		.split('')
		.map((character) => (character === '-' ? '⁻' : digits[Number(character)]))
		.join('');
}

/** Formats the relative density 10^`exponent` in the conventions of `locale`. */
export function formatDensity(exponent: number, locale: string): string {
	return new Intl.NumberFormat(locale, { maximumSignificantDigits: 2 }).format(10 ** exponent);
}

/** Formats the absorbed energy 10^`exponent` as m × 10ⁿ, in the conventions of `locale`. */
export function formatEnergy(exponent: number, locale: string): string {
	const { mantissa, power } = toScientific(exponent);
	const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(mantissa);

	return `${formatted} × 10${superscript(power)}`;
}