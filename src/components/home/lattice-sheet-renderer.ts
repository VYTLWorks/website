import {
	SHEET_COLUMNS,
	SHEET_ROWS,
	bend,
	clamp,
	columnOffset,
	holeShape,
	project,
	rowPosition,
	shockResponse,
	unrollCurvature,
	type Camera,
	type Projected,
	type Shock,
} from '#/components/home/lattice-sheet.ts';

export interface SheetPalette {
	ink: string;
	highlight: string;
}

export interface SheetPointer {
	/** Position in CSS pixels, relative to the canvas. */
	x: number;
	y: number;
	/** How hard the pointer presses, from 0 to 1. */
	strength: number;
}

export interface SheetScene {
	/** 0 is a closed tube, 1 a flat sheet. */
	unroll: number;
	shocks: readonly Shock[];
	/** Seconds since the scene started, for the slow swell of the surface. */
	time: number;
	pointer: SheetPointer | null;
}

/** Steps of opacity that shapes are grouped into, so a frame needs only a few draw calls. */
const ALPHA_STEPS = 12;
/** Depth of a dent, in world units. */
const DENT_DEPTH = 0.16;
/** Height of the shock ring, in world units. */
const RING_HEIGHT = 0.07;
/** Height of the slow swell that keeps the surface alive, in world units. */
const SWELL_HEIGHT = 0.025;
/** Points closer to the camera than this are not drawn. */
const NEAR_PLANE = 0.3;

/** Turn of the settled sheet about its vertical axis, in radians. */
const SETTLED_YAW = -0.16 - 0.175;
/** How much closer than its frame the camera frames the sheet, so it fills more of the hero. */
const SHEET_SCALE = 1.15;

/** Where the camera sits: it dollies in from afar while the tube unrolls. */
function cameraFor(width: number, height: number, unroll: number): Camera {
	const isWide = width / height > 1.1;
	const approach = 1 - unroll;

	return {
		tilt: (isWide ? 0.6 : 0.7) + approach * 0.25,
		yaw: SETTLED_YAW - approach * 0.55,
		distance: (isWide ? 3.3 : 4.3) + approach * approach * 5,
		focal: (isWide ? width * 0.62 : height * 0.5) * SHEET_SCALE * (1 + approach * 0.2),
		centreX: width * (isWide ? 0.56 : 0.5),
		// On a tall screen the copy sits at the top, so the sheet lies low, clear of the text.
		centreY: height * (isWide ? 0.66 : 0.8),
	};
}

function swell(offset: number, along: number, time: number): number {
	return (
		SWELL_HEIGHT *
		Math.sin(offset * 1.5 + time * 0.4) *
		Math.sin(along * 1.1 - time * 0.28 + offset * 0.35)
	);
}

function pressAt(pointer: SheetPointer | null, point: Projected, radius: number): number {
	if (!pointer || pointer.strength <= 0) {
		return 0;
	}

	const dx = point.x - pointer.x;
	const dy = point.y - pointer.y;

	return pointer.strength * Math.exp(-(dx * dx + dy * dy) / (2 * radius * radius));
}

/** Draws the sheet. The canvas transform must already map CSS pixels to device pixels. */
export function drawSheet(
	context: CanvasRenderingContext2D,
	width: number,
	height: number,
	scene: SheetScene,
	palette: SheetPalette,
): void {
	context.clearRect(0, 0, width, height);

	const camera = cameraFor(width, height, scene.unroll);
	const curvature = unrollCurvature(scene.unroll);
	const radius = Math.min(width, height) * 0.12;
	const settle = clamp((scene.unroll - 0.6) / 0.4);
	const inkLines = Array.from({ length: ALPHA_STEPS }, () => new Path2D());
	const redLines = Array.from({ length: ALPHA_STEPS }, () => new Path2D());

	function place(offset: number, along: number, lift: number): Projected {
		const [x, y] = bend(offset, curvature, lift);

		return project([x, y, along], camera);
	}

	for (let row = 0; row < SHEET_ROWS; row++) {
		const along = rowPosition(row);

		for (let column = 0; column < SHEET_COLUMNS; column++) {
			const offset = columnOffset(column);
			let dent = 0;
			let ring = 0;

			for (const shock of scene.shocks) {
				const response = shockResponse(
					Math.hypot(offset - shock.across, along - shock.along),
					shock.age,
				);

				dent += response.dent;
				ring += response.ring;
			}

			const rest = swell(offset, along, scene.time) * settle + ring * RING_HEIGHT;
			const centre = place(offset, along, rest - dent * DENT_DEPTH);
			const pressed = pressAt(scene.pointer, centre, radius) * settle;
			const heat = clamp(Math.max(dent, ring, pressed * 0.9));
			const lift = rest - (dent + pressed) * DENT_DEPTH;
			const hole = holeShape(heat);
			const corners = [
				place(offset - hole.halfWidth, along, lift),
				place(offset, along + hole.top, lift),
				place(offset + hole.halfWidth, along, lift),
				place(offset, along + hole.bottom, lift),
			] as const;

			if (corners.some((corner) => corner.depth < NEAR_PLANE)) {
				continue;
			}

			const fog = clamp(1.3 - (centre.depth - 1.2) / 4.2) ** 1.4;
			const inkStep = Math.round(fog * (1 - heat) * (ALPHA_STEPS - 1));
			// The shock stays visible through the fog, so a pulse can be followed from the far end.
			const redStep = Math.round((0.45 + 0.55 * fog) * heat * (ALPHA_STEPS - 1));

			for (const [paths, step] of [
				[inkLines, inkStep],
				[redLines, redStep],
			] as const) {
				const path = paths[step];

				if (step <= 0 || !path) {
					continue;
				}

				path.moveTo(corners[0].x, corners[0].y);
				path.lineTo(corners[1].x, corners[1].y);
				path.lineTo(corners[2].x, corners[2].y);
				path.lineTo(corners[3].x, corners[3].y);
				path.closePath();
			}
		}
	}

	context.lineJoin = 'round';

	for (let step = 1; step < ALPHA_STEPS; step++) {
		const alpha = step / (ALPHA_STEPS - 1);

		context.globalAlpha = alpha * 0.1;
		context.fillStyle = palette.highlight;
		context.fill(redLines[step] ?? new Path2D());

		context.globalAlpha = alpha * 0.7;
		context.strokeStyle = palette.ink;
		context.lineWidth = 0.6;
		context.stroke(inkLines[step] ?? new Path2D());

		context.globalAlpha = alpha;
		context.strokeStyle = palette.highlight;
		context.lineWidth = 0.9;
		context.stroke(redLines[step] ?? new Path2D());
	}

	context.globalAlpha = 1;
}