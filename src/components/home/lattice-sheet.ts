/**
 * Geometry of the hero: the wall of the metamaterial tube, unrolled into a flat sheet. The holes
 * follow Figure 1 of the publication: square holes turned 45°, in an aligned grid of rows and
 * columns, spanning 70% of the pitch. Shocks strike the far end of the sheet one after another and
 * pulse into it from outside, and the holes they pass fold as in panel b, the upper tip
 * dropping past the side corners into a thin chevron. Everything here is pure, so it can be tested.
 */

/** Holes across the sheet. The tube of the publication has 16 around; the hero shows more. */
export const SHEET_COLUMNS = 46;

/** Rows of holes along the sheet, from the far end (row 0) to the near end. */
export const SHEET_ROWS = 38;

/** Width of the sheet, the tube's circumference, in world units. */
export const SHEET_WIDTH = 6;

/** Distance between two holes, the same across and along the sheet. */
export const PITCH = SHEET_WIDTH / SHEET_COLUMNS;

/** Length of the sheet, from its far end to its near end. */
export const SHEET_LENGTH = SHEET_ROWS * PITCH;

/** Half the diagonal of a hole, as a share of the pitch: the holes span 70% of it. */
export const HOLE_REACH = 0.35;

/** Seconds between two shocks. */
export const SHOCK_INTERVAL = 3.6;

/**
 * Where the shocks come from, in turn: across the sheet, just beyond its far end, as the mass of
 * panel b strikes the end of the tube. Each pulse runs into the sheet from outside it.
 */
export const SHOCK_SITES: readonly (readonly [across: number, along: number])[] = [
	0.8, -0.4, 1.7, 0.2, 1.2,
].map((across) => [across, SHEET_LENGTH / 2 + 0.3] as const);

/** Speed of the shock ring, in world units per second. */
const RING_SPEED = 1.7;
/** Width of the shock ring, in world units. */
const RING_WIDTH = 0.24;
/** Seconds over which the ring fades. */
const RING_DECAY = 2.6;
/** Radius of the dent, in world units. */
const DENT_RADIUS = 0.32;
/** Seconds the dent takes to reach its deepest point. */
const DENT_PEAK = 0.22;

export type Vector3 = [x: number, y: number, z: number];

export interface Camera {
	/** Angle in radians at which the camera looks down onto the sheet. */
	tilt: number;
	/** Turn of the sheet about the vertical axis, in radians. */
	yaw: number;
	/** Distance from the camera to the centre of the sheet, in world units. */
	distance: number;
	/** Focal length in pixels. */
	focal: number;
	/** Screen position of the centre of the sheet, in pixels. */
	centreX: number;
	centreY: number;
}

export interface Projected {
	x: number;
	y: number;
	/** Distance in front of the camera, for depth fog. */
	depth: number;
}

export interface Shock {
	across: number;
	along: number;
	/** Seconds since the shock landed. */
	age: number;
}

export interface ShockResponse {
	/** How deep the dent is at this point, from 0 to 1. */
	dent: number;
	/** How strongly the ring lifts this point, from 0 to 1. */
	ring: number;
}

/** A hole as four corners: its left and right corners lie on its centre line. */
export interface Hole {
	halfWidth: number;
	/** Distance of the upper tip above the centre line; below it once the hole has folded. */
	top: number;
	/** Distance of the lower tip below the centre line, as a negative number. */
	bottom: number;
}

export function clamp(value: number, min = 0, max = 1): number {
	return Math.min(max, Math.max(min, value));
}

export function easeInOut(value: number): number {
	return value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;
}

function mix(from: number, to: number, share: number): number {
	return from + (to - from) * share;
}

/** The shocks that still move the sheet `seconds` after the first one landed: the last two. */
export function shocksAt(seconds: number): Shock[] {
	if (seconds < 0) {
		return [];
	}

	const latest = Math.floor(seconds / SHOCK_INTERVAL);
	const shocks: Shock[] = [];

	for (let index = Math.max(0, latest - 1); index <= latest; index++) {
		const [across, along] = SHOCK_SITES[index % SHOCK_SITES.length] ?? [0, 0];

		shocks.push({ across, along, age: seconds - index * SHOCK_INTERVAL });
	}

	return shocks;
}

/** How a shock of age `age` moves a point `distance` away from where it landed. */
export function shockResponse(distance: number, age: number): ShockResponse {
	if (age < 0) {
		return { dent: 0, ring: 0 };
	}

	const swing = age / DENT_PEAK;
	const radius = age * RING_SPEED;

	return {
		dent: swing * Math.exp(1 - swing) * Math.exp(-(distance ** 2) / (2 * DENT_RADIUS ** 2)),
		ring:
			Math.exp(-age / RING_DECAY) *
			clamp(age / 0.15) *
			Math.exp(-((distance - radius) ** 2) / (2 * RING_WIDTH ** 2)),
	};
}

/**
 * The shape of a hole that has folded by `fold`, from the photograph of panel b: the upper tip
 * folds down past the side corners and the hole closes into a thin chevron.
 */
export function holeShape(fold: number): Hole {
	return {
		halfWidth: PITCH * mix(HOLE_REACH, HOLE_REACH * 1.12, fold),
		top: PITCH * mix(HOLE_REACH, -0.06, fold),
		bottom: PITCH * mix(-HOLE_REACH, -0.21, fold),
	};
}

/** Position of row `row` along the sheet, from ½ of its length at the far end to -½ at the near. */
export function rowPosition(row: number): number {
	return SHEET_LENGTH / 2 - (row + 0.5) * PITCH;
}

/** Position of column `column` across the sheet, from -½ to ½ of its width. */
export function columnOffset(column: number): number {
	return ((column + 0.5) / SHEET_COLUMNS - 0.5) * SHEET_WIDTH;
}

/**
 * The curvature of the sheet as it unrolls: at 0 it is a closed tube, at 1 it lies flat.
 * A small floor keeps the bend formula away from a division by zero.
 */
export function unrollCurvature(unroll: number): number {
	const closed = (Math.PI * 2) / SHEET_WIDTH;

	return Math.max(closed * (1 - easeInOut(clamp(unroll))), 1e-4);
}

/**
 * Bends the point `offset` across the sheet around a cylinder of curvature `curvature` that rests
 * on the floor at offset 0, and lifts it by `lift` along the sheet's normal.
 * Returns the position across and above the floor.
 */
export function bend(
	offset: number,
	curvature: number,
	lift: number,
): [across: number, height: number] {
	const angle = offset * curvature;

	return [
		Math.sin(angle) / curvature - Math.sin(angle) * lift,
		(1 - Math.cos(angle)) / curvature + Math.cos(angle) * lift,
	];
}

/** Projects a world point (x across, y up, z away from the camera) onto the screen. */
export function project([x, y, z]: Vector3, camera: Camera): Projected {
	const cosYaw = Math.cos(camera.yaw);
	const sinYaw = Math.sin(camera.yaw);
	const turnedX = x * cosYaw + z * sinYaw;
	const turnedZ = -x * sinYaw + z * cosYaw;
	const cosTilt = Math.cos(camera.tilt);
	const sinTilt = Math.sin(camera.tilt);
	const up = y * cosTilt + turnedZ * sinTilt;
	const depth = camera.distance + turnedZ * cosTilt - y * sinTilt;

	return {
		x: camera.centreX + (camera.focal * turnedX) / depth,
		y: camera.centreY - (camera.focal * up) / depth,
		depth,
	};
}