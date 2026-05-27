import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  model,
  forwardRef,
  signal,
  computed,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'
  | 'time';

@Component({
  selector: 'swiss-input',
  standalone: true,
  template: `
    <ng-content select="[swissInputLeftAddon]" />
    <input
      [type]="type()"
      [value]="value()"
      [disabled]="isDisabled()"
      [attr.placeholder]="placeholder()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-describedby]="describedBy()"
      [attr.aria-label]="ariaLabel()"
      [attr.autocomplete]="autocomplete()"
      [attr.data-size]="size()"
      [attr.data-invalid]="invalid() || null"
      (input)="onInput($event)"
      (blur)="onTouched()"
    />
    <ng-content select="[swissInputRightAddon]" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissInputComponent),
      multi: true,
    },
  ],
})
export class SwissInputComponent implements ControlValueAccessor {
  type = input<InputType>('text');
  size = input<InputSize>('md');
  disabled = input(false);
  invalid = input(false);
  placeholder = input<string>('');
  describedBy = input<string | null>(null);
  ariaLabel = input<string | null>(null);
  autocomplete = input<string | null>(null);

  value = model<string>('');

  protected readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  protected onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
