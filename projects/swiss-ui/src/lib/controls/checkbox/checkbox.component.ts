import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  signal,
  effect,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'swiss-checkbox',
  standalone: true,
  template: `
    <label [attr.data-disabled]="isDisabled() || null" [attr.data-invalid]="invalid() || null">
      <input
        #nativeInput
        type="checkbox"
        [checked]="checked()"
        [disabled]="isDisabled()"
        [attr.aria-checked]="indeterminate() ? 'mixed' : checked()"
        [attr.aria-invalid]="invalid() || null"
        [attr.aria-describedby]="describedBy()"
        [attr.value]="value()"
        [attr.name]="name()"
        style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;"
        (change)="onNativeChange($event)"
        (blur)="onTouched()"
      />
      <span aria-hidden="true" [attr.data-checked]="checked() || null" [attr.data-indeterminate]="indeterminate() || null"></span>
      <ng-content />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissCheckboxComponent),
      multi: true,
    },
  ],
})
export class SwissCheckboxComponent implements ControlValueAccessor {
  private readonly el = inject(ElementRef<HTMLElement>);

  checked = model(false);
  indeterminate = input(false);
  disabled = input(false);
  invalid = input(false);
  value = input<string>('');
  name = input<string | null>(null);
  describedBy = input<string | null>(null);

  protected readonly isDisabled = signal(false);

  private onChangeFn: (value: boolean) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  constructor() {
    effect(() => {
      const nativeInput = this.el.nativeElement.querySelector('input') as HTMLInputElement;
      if (nativeInput) {
        nativeInput.indeterminate = this.indeterminate();
      }
    });
  }

  protected onNativeChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.checked.set(isChecked);
    this.onChangeFn(isChecked);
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
