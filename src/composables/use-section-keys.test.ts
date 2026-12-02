import { describe, expect, it } from 'vitest';
import { nextStop } from '#/composables/use-section-keys.ts';

const STOPS = [0, 800, 1600, 3600, 4400];
const MAX_SCROLL = 4600;

describe('nextStop', () => {
	it('jumps down to the start of the next section', () => {
		expect(nextStop(STOPS, 0, 1, MAX_SCROLL)).toBe(800);
		expect(nextStop(STOPS, 800, 1, MAX_SCROLL)).toBe(1600);
	});

	it('jumps over a section taller than the screen to the start of the next one', () => {
		expect(nextStop(STOPS, 1600, 1, MAX_SCROLL)).toBe(3600);
	});

	it('jumps down to the next section from the middle of one', () => {
		expect(nextStop(STOPS, 2500, 1, MAX_SCROLL)).toBe(3600);
	});

	it('counts a position a few pixels short of a section as that section', () => {
		expect(nextStop(STOPS, 798, 1, MAX_SCROLL)).toBe(1600);
	});

	it('jumps up to the start of the current section, then to the one above', () => {
		expect(nextStop(STOPS, 2500, -1, MAX_SCROLL)).toBe(1600);
		expect(nextStop(STOPS, 1600, -1, MAX_SCROLL)).toBe(800);
	});

	it('stops at the ends of the page', () => {
		expect(nextStop(STOPS, 4400, 1, MAX_SCROLL)).toBe(MAX_SCROLL);
		expect(nextStop(STOPS, MAX_SCROLL, 1, MAX_SCROLL)).toBe(MAX_SCROLL);
		expect(nextStop(STOPS, 0, -1, MAX_SCROLL)).toBe(0);
	});

	it('never goes past the end of the page', () => {
		expect(nextStop([0, 800, 5000], 800, 1, MAX_SCROLL)).toBe(MAX_SCROLL);
	});
});