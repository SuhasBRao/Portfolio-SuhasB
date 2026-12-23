import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import {
  CAPABILITY_GROUPS,
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE_ROLES,
  HERO_STATS,
  PROFILE,
  PROJECT_CATEGORIES,
  RECOGNITIONS,
} from './data/portfolio.data';
import { ProjectCategory } from './models/portfolio.model';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly theme = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly profile = PROFILE;
  protected readonly stats = HERO_STATS;
  protected readonly categories = PROJECT_CATEGORIES;
  protected readonly experience = EXPERIENCE_ROLES;
  protected readonly recognitions = RECOGNITIONS;
  protected readonly education = EDUCATION;
  protected readonly capabilities = CAPABILITY_GROUPS;

  // Lesson #1 (Signals): reactive UI state without manual DOM juggling
  protected readonly selectedCategory = signal<ProjectCategory>('All');
  protected readonly expandedStudyId = signal<string | null>(CASE_STUDIES[0].id);
  protected readonly focusIndex = signal(0);
  protected readonly emailCopied = signal(false);
  protected readonly mobileMenuOpen = signal(false);

  protected readonly currentFocus = computed(
    () => this.profile.rotatingFocus[this.focusIndex()]
  );

  protected readonly filteredStudies = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return CASE_STUDIES;
    }
    return CASE_STUDIES.filter((study) => study.tags.includes(category));
  });

  protected readonly resultsLabel = computed(() => {
    const shown = this.filteredStudies().length;
    const total = CASE_STUDIES.length;
    return shown === total
      ? `Showing all ${total} case studies`
      : `Showing ${shown} of ${total} case studies`;
  });

  constructor() {
    const timer = setInterval(() => {
      this.focusIndex.update((i) => (i + 1) % this.profile.rotatingFocus.length);
    }, 3600);

    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  protected selectCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
    const matching = this.filteredStudies();
    if (matching.length > 0 && !matching.some((s) => s.id === this.expandedStudyId())) {
      this.expandedStudyId.set(matching[0].id);
    }
  }

  protected toggleStudy(id: string): void {
    this.expandedStudyId.update((current) => (current === id ? null : id));
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2400);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
