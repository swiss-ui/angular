import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'swiss-grid-item',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[style.grid-column]': 'colSpan() ? "span " + colSpan() : null',
    '[style.grid-row]': 'rowSpan() ? "span " + rowSpan() : null',
  },
})
export class SwissGridItemComponent {
  colSpan = input<number | null>(null);
  rowSpan = input<number | null>(null);
}
