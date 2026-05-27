import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'swiss-switch',
  standalone: true,
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-describedby]="describedBy()"
      [disabled]="isDisabled()"
      [attr.data-checked]="checked() || null"
      [attr.data-disabled]="isDisabled() || null"
      (click)="toggle()"
      (blur)="onTouched()"
    >
      <span aria-hidden="true"></span>
      <ng-content />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissSwitchComponent),
      multi: true,
    },
  ],
})
export class SwissSwitchComponent implements ControlValueAccessor {
  disabled = input(false);
  ariaLabel = input<string | null>(null);
  describedBy = input<string | null>(null);

  checked = model(false);

  protected readonly isDisabled = signal(false);

  private onChangeFn: (value: boolean) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  protected toggle(): void {
    const next = !this.checked();
    this.checked.set(next);
    this.onChangeFn(next);
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
