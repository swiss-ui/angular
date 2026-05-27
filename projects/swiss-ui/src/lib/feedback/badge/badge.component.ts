import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type BadgeVariant = 'solid' | 'outline' | 'subtle';
export type BadgeColor = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'swiss-badge',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-color]': 'color()',
  },
})
export class SwissBadgeComponent {
  variant = input<BadgeVariant>('subtle');
  color = input<BadgeColor>('default');
}
