import { useDark, useToggle } from '@vueuse/core';
import type { Ref } from 'vue';

/** Kept in step with the inline script in index.html, which applies the theme before paint. */
export const THEME_STORAGE_KEY = 'vytl-theme';

export function useTheme(): { isDark: Ref<boolean>; toggleTheme: () => boolean } {
	const isDark = useDark({ storageKey: THEME_STORAGE_KEY, disableTransition: false });
	const toggleTheme = useToggle(isDark);

	return { isDark, toggleTheme };
}