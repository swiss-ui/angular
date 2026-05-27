import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type GridAlign = 'start' | 'center' | 'end' | 'stretch';

@Component({
  selector: 'swiss-grid',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[style.display]': '"grid"',
    '[style.grid-template-columns]': 'gridTemplateColumns()',
    '[style.gap]': 'gap()',
    '[style.align-items]': 'align()',
  },
})
export class SwissGridComponent {
  cols = input<number>(12);
  gap = input<string>('0');
  align = input<GridAlign>('stretch');

  protected gridTemplateColumns(): string {
    return `repeat(${this.cols()}, minmax(0, 1fr))`;
  }
}
