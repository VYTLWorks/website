import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';
import type { Ref } from 'vue';

/** Elements that use the arrow keys themselves. */
const OWNS_ARROW_KEYS =
	'input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="listbox"], [role="menu"], [role="slider"], video';

/** How close two positions must be, in pixels, to count as the same. */
const SNAP_TOLERANCE_PX = 4;

/**
 * How long a jump may take before a press counts from where the page is again. It covers the
 * browsers without a `scrollend` event, so a missed one never sends a later press astray.
 */
const JUMP_TIMEOUT_MS = 1200;

/**
 * Where an arrow key takes the page from `from`: the start of the next section down, or up to
 * the start of the current section, and from there to the one above. A section taller than the
 * screen is not paged through: Space and Page Down still read it a screen at a time.
 */
export function nextStop(
	stops: readonly number[],
	from: number,
	direction: 1 | -1,
	maxScroll: number,
): number {
	if (direction === 1) {
		const next = stops.find((top) => top > from + SNAP_TOLERANCE_PX) ?? maxScroll;

		return Math.min(next, maxScroll);
	}

	const previous = [...stops].reverse().find((top) => top < from - SNAP_TOLERANCE_PX) ?? 0;

	return Math.max(previous, 0);
}

/**
 * The blocks an arrow key stops at: the children of the page's `<main>`, the sections of its
 * Markdown, the headings of a blog post, and anything a page marks with `data-section`.
 */
const SECTION_SELECTOR = 'main > *, .prose > section, .prose > h2, [data-section]';

/**
 * Makes ArrowDown and ArrowUp jump from one section of `container` to the next, then to the
 * footer, however tall a section is. The keys keep their usual meaning inside a field, a list or with a modifier.
 */
export function useSectionKeys(container: Readonly<Ref<HTMLElement | null>>): void {
	const motionPreference = usePreferredReducedMotion();
	/** Where a jump that is still scrolling will end, so a quick second press goes one further. */
	let pending: number | null = null;
	let pendingTimer: ReturnType<typeof setTimeout> | undefined;

	function clearPending(): void {
		pending = null;
		clearTimeout(pendingTimer);
	}

	/** The strip at the top that the fixed navigation covers, from the page's `scroll-padding-top`. */
	function coveredTop(): number {
		return Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
	}

	function listStops(root: HTMLElement, covered: number): number[] {
		const footer = document.querySelector('footer');
		const sections = [...root.querySelectorAll(SECTION_SELECTOR), ...(footer ? [footer] : [])];
		const tops = sections
			.filter((section): section is HTMLElement => section instanceof HTMLElement)
			.filter((section) => section.offsetHeight > 0)
			// A sticky or fixed block moves with the scroll, so its top is never a place to stop.
			.filter((section) => !['sticky', 'fixed'].includes(getComputedStyle(section).position))
			.map((section) =>
				Math.max(Math.round(section.getBoundingClientRect().top + window.scrollY - covered), 0),
			);

		return [...new Set(tops)].sort((left, right) => left - right);
	}

	useEventListener(globalThis.window, 'keydown', (event: KeyboardEvent) => {
		const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
		const root = container.value;
		const focused = event.target instanceof Element ? event.target : null;

		if (
			direction === 0 ||
			!root ||
			event.defaultPrevented ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey ||
			focused?.closest(OWNS_ARROW_KEYS)
		) {
			return;
		}

		const covered = coveredTop();
		const from = pending ?? window.scrollY;
		const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
		const destination = nextStop(listStops(root, covered), from, direction, maxScroll);

		if (Math.abs(destination - from) < 1) {
			return;
		}

		event.preventDefault();
		clearPending();
		pending = destination;
		pendingTimer = setTimeout(clearPending, JUMP_TIMEOUT_MS);
		window.scrollTo({
			top: destination,
			behavior: motionPreference.value === 'reduce' ? 'auto' : 'smooth',
		});
	});

	useEventListener(globalThis.window, 'scrollend', clearPending);
}