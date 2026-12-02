import { describe, expect, it } from 'vitest';
import { de } from '#/i18n/messages/de.ts';
import { en } from '#/i18n/messages/en.ts';
import { fr } from '#/i18n/messages/fr.ts';
import { nl } from '#/i18n/messages/nl.ts';

function collectKeys(value: unknown, prefix = ''): string[] {
	if (typeof value !== 'object' || value === null) {
		return [prefix];
	}

	return Object.entries(value).flatMap(([key, child]) =>
		collectKeys(child, prefix ? `${prefix}.${key}` : key),
	);
}

describe('messages', () => {
	const englishKeys = collectKeys(en).sort();

	it.each([
		['de', de],
		['nl', nl],
		['fr', fr],
	])('%s has the same keys as English', (_locale, messages) => {
		expect(collectKeys(messages).sort()).toEqual(englishKeys);
	});

	it.each([
		['en', en],
		['de', de],
		['nl', nl],
		['fr', fr],
	])('%s has no empty message', (_locale, messages) => {
		const empty = collectKeys(messages).filter((key) => {
			const value = key.split('.').reduce<unknown>((node, part) => {
				return (node as Record<string, unknown>)[part];
			}, messages);

			return typeof value === 'string' && value.trim() === '';
		});

		expect(empty).toEqual([]);
	});
});