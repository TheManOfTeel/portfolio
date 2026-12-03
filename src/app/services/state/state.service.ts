import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  constructor(private responsive: BreakpointObserver) {}

  public isMobilePortrait = signal(false);
  public isDarkMode = signal(false);

  /**
   * Tracks whether the handset portrait breakpoint currently matches.
   */
  isMobile(): void {
    this.responsive.observe([
      Breakpoints.HandsetPortrait
    ]).subscribe(result => {
      this.isMobilePortrait.set(result.matches);
    });
  }

  /**
   * Toggles the application theme and the matching body class.
   */
  toggleDarkTheme(): void {
    this.isDarkMode.update(value => !value);
    document.body.classList.toggle('dark-theme');
  }

  /**
   * Smoothly scrolls the viewport to the top.
   */
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
