import { TestBed } from '@angular/core/testing';
import { SwissThemeService } from './theme.service';

describe('SwissThemeService', () => {
  let service: SwissThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SwissThemeService);
  });

  it('provides a theme signal', () => {
    expect(['light', 'dark']).toContain(service.theme());
  });

  it('setTheme updates the signal', () => {
    service.setTheme('dark');
    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBe(true);
    expect(service.isLight()).toBe(false);
  });

  it('toggle switches between light and dark', () => {
    service.setTheme('light');
    service.toggle();
    expect(service.theme()).toBe('dark');
    service.toggle();
    expect(service.theme()).toBe('light');
  });

  it('setTheme sets data-theme on document.documentElement', () => {
    service.setTheme('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    service.setTheme('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });
});
