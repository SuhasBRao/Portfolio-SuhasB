import { Injectable, computed, effect, signal } from '@angular/core';

const STORAGE_KEY = 'suhas-portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isLight = signal<boolean>(this.readInitialTheme());

  readonly label = computed(() => (this.isLight() ? 'Dark mode' : 'Light mode'));
  readonly ariaLabel = computed(() =>
    this.isLight() ? 'Switch to dark mode' : 'Switch to light mode'
  );

  constructor() {
    // Valid effect(): synchronize reactive signal state with the DOM and localStorage
    effect(() => {
      const light = this.isLight();
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('light', light);
      }
      try {
        localStorage.setItem(STORAGE_KEY, light ? 'light' : 'dark');
      } catch {
        // Ignore storage errors (e.g., restricted browsing contexts)
      }
    });
  }

  toggle(): void {
    this.isLight.update((current) => !current);
  }

  private readInitialTheme(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'dark';
    } catch {
      return true;
    }
  }
}
