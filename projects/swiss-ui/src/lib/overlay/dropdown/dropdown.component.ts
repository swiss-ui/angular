import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  inject,
  model,
  signal,
  computed,
  effect,
  Provider,
  ElementRef,
} from '@angular/core';
import { SwissClickOutsideDirective } from '../../directives/click-outside.directive';
import { SwissEscapeKeyDirective } from '../../directives/escape-key.directive';
import { SWISS_DROPDOWN_TOKEN, SwissDropdownContext } from '../../tokens/injection-tokens';

function provideDropdown(): Provider {
  return {
    provide: SWISS_DROPDOWN_TOKEN,
    useFactory: (comp: SwissDropdownComponent) => comp.context,
    deps: [SwissDropdownComponent],
  };
}

@Component({
  selector: 'swiss-dropdown',
  standalone: true,
  imports: [SwissClickOutsideDirective, SwissEscapeKeyDirective],
  template: `
    <div
      [attr.data-open]="isOpen() || null"
      (swissClickOutside)="close()"
      (swissEscapeKey)="close()"
      (keydown)="onKeydown($event)"
    >
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [provideDropdown()],
})
export class SwissDropdownComponent {
  open = model(false);

  private readonly _activeIndex = signal(-1);
  private readonly _items: HTMLElement[] = [];

  protected readonly isOpen = computed(() => this.open());

  readonly context: SwissDropdownContext = {
    isOpen: () => this.open(),
    open: () => this.open.set(true),
    close: () => this.close(),
    toggle: () => this.toggle(),
    activeIndex: () => this._activeIndex(),
    setActiveIndex: (i: number) => this._activeIndex.set(i),
    registerItem: (el: HTMLElement) => {
      if (!this._items.includes(el)) this._items.push(el);
    },
  };

  protected toggle(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      this._activeIndex.set(-1);
    }
  }

  protected close(): void {
    this.open.set(false);
    this._activeIndex.set(-1);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!this.open()) return;
    const items = this._items.filter(
      (el) => !el.hasAttribute('data-disabled') && el.offsetParent !== null
    );
    const current = this._activeIndex();

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        const next = current < items.length - 1 ? current + 1 : 0;
        this._activeIndex.set(next);
        items[next]?.focus();
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        const prev = current > 0 ? current - 1 : items.length - 1;
        this._activeIndex.set(prev);
        items[prev]?.focus();
        break;
      }
      case 'Home': {
        event.preventDefault();
        this._activeIndex.set(0);
        items[0]?.focus();
        break;
      }
      case 'End': {
        event.preventDefault();
        const last = items.length - 1;
        this._activeIndex.set(last);
        items[last]?.focus();
        break;
      }
      case 'Escape': {
        this.close();
        break;
      }
    }
  }
}
