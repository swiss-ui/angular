import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_MAP: Record<SpinnerSize, number> = {
  xs: 12,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
};

@Component({
  selector: 'swiss-spinner',
  standalone: true,
  template: `
    <svg
      [attr.width]="svgSize()"
      [attr.height]="svgSize()"
      viewBox="0 0 24 24"
      fill="none"
      [attr.aria-label]="label()"
      role="status"
      aria-live="polite"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="60"
        stroke-dashoffset="20"
      >
        @if (!reducedMotion()) {
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 12 12"
            to="360 12 12"
            dur="0.8s"
            repeatCount="indefinite"
          />
        }
      </circle>
    </svg>
    <span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;">
      {{ label() }}
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-size]': 'size()',
    '[attr.aria-hidden]': '"true"',
  },
})
export class SwissSpinnerComponent {
  size = input<SpinnerSize>('md');
  label = input('Loading...');
  color = input<string | null>(null);

  protected readonly reducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  protected svgSize(): number {
    return SIZE_MAP[this.size()];
  }
}
