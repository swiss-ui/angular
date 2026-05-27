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

export type SelectSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'swiss-select',
  standalone: true,
  template: `
    <select
      [value]="value()"
      [disabled]="isDisabled()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-describedby]="describedBy()"
      [attr.data-size]="size()"
      [attr.data-invalid]="invalid() || null"
      (change)="onChange($event)"
      (blur)="onTouched()"
    >
      <ng-content />
    </select>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissSelectComponent),
      multi: true,
    },
  ],
})
export class SwissSelectComponent implements ControlValueAccessor {
  size = input<SelectSize>('md');
  disabled = input(false);
  invalid = input(false);
  describedBy = input<string | null>(null);

  value = model<unknown>(null);

  protected readonly isDisabled = signal(false);

  private onChangeFn: (value: unknown) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  protected onChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.value.set(val);
    this.onChangeFn(val);
  }

  writeValue(value: unknown): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
