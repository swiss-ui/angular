import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

@Component({
  selector: 'swiss-container',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-size]': 'size()',
    '[style.width]': '"100%"',
    '[style.margin-left]': '"auto"',
    '[style.margin-right]': '"auto"',
  },
})
export class SwissContainerComponent {
  size = input<ContainerSize>('lg');
}
