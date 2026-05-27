import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type StackDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'between'
  | 'around'
  | 'evenly';

@Component({
  selector: 'swiss-stack',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[style.display]': '"flex"',
    '[style.flex-direction]': 'direction()',
    '[style.align-items]': 'alignItems()',
    '[style.justify-content]': 'justifyContent()',
    '[style.gap]': 'gap()',
    '[style.flex-wrap]': 'wrap() ? "wrap" : "nowrap"',
  },
})
export class SwissStackComponent {
  direction = input<StackDirection>('row');
  align = input<StackAlign>('start');
  justify = input<StackJustify>('start');
  gap = input<string>('0');
  wrap = input(false);

  protected alignItems(): string {
    return this.align();
  }

  protected justifyContent(): string {
    const map: Record<StackJustify, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      between: 'space-between',
      around: 'space-around',
      evenly: 'space-evenly',
    };
    return map[this.justify()];
  }
}
