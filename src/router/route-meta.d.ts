import 'vue-router';

export {};

declare module 'vue-router' {
	interface RouteMeta {
		/** Hides the top navigation until the visitor scrolls. */
		revealNavOnScroll?: boolean;
	}
}