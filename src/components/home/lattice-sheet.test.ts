import { describe, expect, it } from 'vitest';
import {
	HOLE_REACH,
	PITCH,
	SHEET_COLUMNS,
	SHEET_LENGTH,
	SHEET_ROWS,
	SHEET_WIDTH,
	SHOCK_INTERVAL,
	SHOCK_SITES,
	bend,
	columnOffset,
	holeShape,
	project,
	rowPosition,
	shockResponse,
	shocksAt,
	unrollCurvature,
	type Camera,
} from '#/components/home/lattice-sheet.ts';

describe('shocksAt', () => {
	it('lands nothing before the first shock', () => {
		expect(shocksAt(-1)).toEqual([]);
	});

	it('keeps the latest shock and the one before it, at their sites', () => {
		const shocks = shocksAt(SHOCK_INTERVAL * 2 + 0.5);

		expect(shocks).toHaveLength(2);
		expect(shocks.map(({ age }) => age)).toEqual([SHOCK_INTERVAL + 0.5, 0.5]);
		expect(shocks[1]?.across).toBe(SHOCK_SITES[2]?.[0]);
	});

	it('strikes from just beyond the far end of the sheet', () => {
		for (const [, along] of SHOCK_SITES) {
			expect(along).toBeGreaterThan(SHEET_LENGTH / 2);
		}
	});
});

describe('shockResponse', () => {
	it('dents the sheet where the shock lands, then lets it recover', () => {
		expect(shockResponse(0, 0).dent).toBe(0);
		expect(shockResponse(0, 0.22).dent).toBeCloseTo(1);
		expect(shockResponse(0, 3).dent).toBeLessThan(0.01);
		expect(shockResponse(2, 0.22).dent).toBeLessThan(0.01);
	});

	it('sends a ring outward that fades as it travels', () => {
		const early = shockResponse(0.6, 0.4);
		const late = shockResponse(2.4, 1.6);

		expect(early.ring).toBeGreaterThan(0.5);
		expect(late.ring).toBeGreaterThan(0);
		expect(late.ring).toBeLessThan(early.ring);
		expect(shockResponse(2.4, 0.4).ring).toBeLessThan(0.01);
	});
});

describe('layout', () => {
	it('places the holes in an aligned grid of one pitch, centred on the sheet', () => {
		expect(columnOffset(0)).toBeCloseTo(-SHEET_WIDTH / 2 + PITCH / 2);
		expect(columnOffset(1) - columnOffset(0)).toBeCloseTo(PITCH);
		expect(columnOffset(SHEET_COLUMNS - 1)).toBeCloseTo(-columnOffset(0));
		expect(rowPosition(0) - rowPosition(1)).toBeCloseTo(PITCH);
	});

	it('runs the rows from the far edge to the near edge', () => {
		expect(rowPosition(0)).toBeLessThan(SHEET_LENGTH / 2);
		expect(rowPosition(0)).toBeGreaterThan(0);
		expect(rowPosition(SHEET_ROWS - 1)).toBeCloseTo(-rowPosition(0));
	});
});

describe('holeShape', () => {
	it('is a square turned 45° that spans 70% of the pitch when open', () => {
		const hole = holeShape(0);

		expect(hole.top).toBeCloseTo(HOLE_REACH * PITCH);
		expect(hole.bottom).toBeCloseTo(-HOLE_REACH * PITCH);
		expect(hole.halfWidth).toBeCloseTo(hole.top);
		expect(2 * hole.halfWidth).toBeCloseTo(0.7 * PITCH);
	});

	it('folds into a chevron, its upper tip below the side corners', () => {
		const hole = holeShape(1);

		expect(hole.top).toBeLessThan(0);
		expect(hole.bottom).toBeLessThan(hole.top);
		expect(hole.halfWidth).toBeGreaterThan(holeShape(0).halfWidth);
	});
});

describe('bend', () => {
	it('lies flat once unrolled', () => {
		const [across, height] = bend(1.2, unrollCurvature(1), 0);

		expect(across).toBeCloseTo(1.2, 3);
		expect(height).toBeCloseTo(0, 3);
	});

	it('closes the sheet into a tube when rolled up', () => {
		const curvature = unrollCurvature(0);
		const [leftAcross, leftHeight] = bend(-SHEET_WIDTH / 2, curvature, 0);
		const [rightAcross, rightHeight] = bend(SHEET_WIDTH / 2, curvature, 0);

		expect(leftAcross).toBeCloseTo(rightAcross);
		expect(leftHeight).toBeCloseTo(rightHeight);
		expect(leftHeight).toBeCloseTo((2 * SHEET_WIDTH) / (Math.PI * 2));
	});
});

describe('project', () => {
	const camera: Camera = {
		tilt: 0.9,
		yaw: 0,
		distance: 5,
		focal: 800,
		centreX: 400,
		centreY: 300,
	};

	it('puts the origin at the centre of the screen', () => {
		const { x, y } = project([0, 0, 0], camera);

		expect(x).toBeCloseTo(400);
		expect(y).toBeCloseTo(300);
	});

	it('draws far points higher on the screen and further away', () => {
		const near = project([0, 0, -1], camera);
		const far = project([0, 0, 1], camera);

		expect(far.y).toBeLessThan(near.y);
		expect(far.depth).toBeGreaterThan(near.depth);
	});
});