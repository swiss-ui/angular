import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  inject,
  computed,
} from '@angular/core';
import { SWISS_MODAL_TOKEN } from '../../tokens/injection-tokens';

@Component({
  selector: 'swiss-modal-overlay',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"overlay"',
    '[attr.aria-hidden]': '"true"',
  },
})
export class SwissModalOverlayComponent {}

@Component({
  selector: 'swiss-modal-content',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"content"',
    '[attr.role]': '"document"',
  },
})
export class SwissModalContentComponent {}

@Component({
  selector: 'swiss-modal-header',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"header"',
  },
})
export class SwissModalHeaderComponent {}

@Component({
  selector: 'swiss-modal-body',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"body"',
  },
})
export class SwissModalBodyComponent {}

@Component({
  selector: 'swiss-modal-footer',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"footer"',
  },
})
export class SwissModalFooterComponent {}

@Component({
  selector: 'swiss-modal-close-button',
  standalone: true,
  template: `
    <button
      type="button"
      [attr.aria-label]="'Close'"
      (click)="close()"
    >
      <ng-content />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.data-part]': '"close-button"',
  },
})
export class SwissModalCloseButtonComponent {
  private readonly modal = inject(SWISS_MODAL_TOKEN, { optional: true });

  protected close(): void {
    this.modal?.close();
  }
}
