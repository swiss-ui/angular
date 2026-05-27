import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

@Component({
  selector: 'swiss-alert',
  standalone: true,
  template: `
    <div
      role="alert"
      [attr.data-variant]="variant()"
    >
      <ng-content select="[swissAlertIcon]" />
      <div>
        <ng-content select="[swissAlertTitle]" />
        <ng-content select="[swissAlertDescription]" />
      </div>
      <ng-content select="[swissAlertActions]" />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissAlertComponent {
  variant = input<AlertVariant>('info');
}
