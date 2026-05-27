import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type TextElement = 'p' | 'span' | 'label' | 'small' | 'strong' | 'em' | 'div';
export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type TextColor =
  | 'default'
  | 'muted'
  | 'subtle'
  | 'disabled'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error';

@Component({
  selector: 'swiss-text',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-size]': 'size()',
    '[attr.data-weight]': 'weight()',
    '[attr.data-align]': 'align()',
    '[attr.data-color]': 'color()',
    '[style.overflow]': 'truncate() ? "hidden" : null',
    '[style.text-overflow]': 'truncate() ? "ellipsis" : null',
    '[style.white-space]': 'truncate() ? "nowrap" : null',
  },
})
export class SwissTextComponent {
  el = input<TextElement>('p');
  size = input<TextSize | null>(null);
  weight = input<TextWeight | null>(null);
  align = input<TextAlign | null>(null);
  color = input<TextColor | null>(null);
  truncate = input(false);
}
