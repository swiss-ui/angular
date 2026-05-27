import { Directive, ElementRef, OnDestroy, inject, input, effect } from '@angular/core';

@Directive({
  selector: '[swissFocusTrap]',
  standalone: true,
})
export class SwissFocusTrapDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);

  active = input(false, { alias: 'swissFocusTrap' });

  private savedFocus: HTMLElement | null = null;
  private readonly focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  constructor() {
    effect(() => {
      if (this.active()) {
        this.trapFocus();
      } else {
        this.releaseFocus();
      }
    });
  }

  private trapFocus(): void {
    this.savedFocus = document.activeElement as HTMLElement;
    const first = this.getFirstFocusable();
    if (first) first.focus();
    this.el.nativeElement.addEventListener('keydown', this.handleKeydown);
  }

  private releaseFocus(): void {
    this.el.nativeElement.removeEventListener('keydown', this.handleKeydown);
    if (this.savedFocus) {
      this.savedFocus.focus();
      this.savedFocus = null;
    }
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab') return;
    const focusable = this.getFocusableElements();
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  private getFocusableElements(): HTMLElement[] {
    return Array.from(
      this.el.nativeElement.querySelectorAll<HTMLElement>(this.focusableSelectors)
    );
  }

  private getFirstFocusable(): HTMLElement | null {
    return this.el.nativeElement.querySelector<HTMLElement>(this.focusableSelectors);
  }

  ngOnDestroy(): void {
    this.releaseFocus();
  }
}
