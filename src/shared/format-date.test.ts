import { describe, expect, it } from 'vitest';
import { Locale } from '#/i18n/locales.ts';
import { formatDay } from '#/shared/format-date.ts';

describe('formatDay', () => {
	it('writes the day out in each language, whatever the time zone', () => {
		expect(formatDay('2026-02-27', Locale.EN)).toBe('27 February 2026');
		expect(formatDay('2026-02-27', Locale.DE)).toBe('27. Februar 2026');
		expect(formatDay('2026-02-27', Locale.NL)).toBe('27 februari 2026');
		expect(formatDay('2026-02-27', Locale.FR)).toBe('27 février 2026');
	});
});