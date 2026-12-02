import type { MessageSchema } from '#/i18n/messages/en.ts';

declare module 'vue-i18n' {
	// Gives `t()` and `$t()` type-checked keys.
	// oxlint-disable-next-line typescript/no-empty-object-type
	export interface DefineLocaleMessage extends MessageSchema {}
}