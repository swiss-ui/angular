import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  PLATFORM_ID,
  inject,
  input,
  model,
  signal,
  computed,
  effect,
  OnDestroy,
  Provider,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';
import { SwissFocusTrapDirective } from '../../directives/focus-trap.directive';
import { SwissEscapeKeyDirective } from '../../directives/escape-key.directive';
import { SWISS_MODAL_TOKEN, SwissModalContext } from '../../tokens/injection-tokens';

function provideModal(): Provider {
  return {
    provide: SWISS_MODAL_TOKEN,
    useFactory: (comp: SwissModalComponent) => comp.context,
    deps: [SwissModalComponent],
  };
}

let modalIdCounter = 0;

@Component({
  selector: 'swiss-modal',
  standalone: true,
  imports: [SwissFocusTrapDirective, SwissEscapeKeyDirective],
  template: `
    @if (open()) {
      <div
        [attr.role]="'dialog'"
        [attr.aria-modal]="'true'"
        [attr.aria-labelledby]="labelledById()"
        [attr.aria-describedby]="describedById()"
        [attr.data-open]="''"
        [swissFocusTrap]="true"
        (swissEscapeKey)="onEscape()"
        @modalAnimation
      >
        <ng-content />
      </div>
    }
  `,
  animations: [
    trigger('modalAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('150ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
      transition(':leave', [
        animate('100ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' })),
      ]),
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [provideModal()],
})
export class SwissModalComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly id = ++modalIdCounter;

  open = model(false);
  closeOnEscape = input(true);
  closeOnBackdrop = input(true);

  readonly labelledById = computed(() => `swiss-modal-label-${this.id}`);
  readonly describedById = computed(() => `swiss-modal-desc-${this.id}`);

  readonly context: SwissModalContext = {
    close: () => this.open.set(false),
    labelledById: () => this.labelledById(),
    describedById: () => this.describedById(),
  };

  constructor() {
    effect(() => {
      if (!this.isBrowser) return;
      if (this.open()) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  protected onEscape(): void {
    if (this.closeOnEscape()) {
      this.open.set(false);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }
}
