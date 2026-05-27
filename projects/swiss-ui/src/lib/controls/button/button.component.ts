import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  computed,
} from '@angular/core';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonElement = 'button' | 'a';

@Component({
  selector: 'swiss-button',
  standalone: true,
  template: `
    @if (el() === 'a') {
      <a
        [attr.href]="href()"
        [attr.disabled]="disabled() || loading() ? '' : null"
        [attr.aria-disabled]="disabled() || loading()"
        [attr.aria-busy]="loading()"
        [attr.data-variant]="variant()"
        [attr.data-size]="size()"
        [attr.data-loading]="loading() || null"
      >
        <ng-content select="[swissButtonLeftIcon]" />
        <ng-content />
        <ng-content select="[swissButtonRightIcon]" />
      </a>
    } @else {
      <button
        [type]="type()"
        [disabled]="disabled() || loading()"
        [attr.aria-disabled]="disabled() || loading()"
        [attr.aria-busy]="loading()"
        [attr.data-variant]="variant()"
        [attr.data-size]="size()"
        [attr.data-loading]="loading() || null"
      >
        <ng-content select="[swissButtonLeftIcon]" />
        <ng-content />
        <ng-content select="[swissButtonRightIcon]" />
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissButtonComponent {
  el = input<ButtonElement>('button');
  variant = input<ButtonVariant>('solid');
  size = input<ButtonSize>('md');
  loading = input(false);
  disabled = input(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  href = input<string | null>(null);
}
