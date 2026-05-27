import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  forwardRef,
  input,
  model,
  signal,
  computed,
  Provider,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SWISS_RADIO_GROUP_TOKEN, SwissRadioGroupContext } from '../../tokens/injection-tokens';

export type RadioOrientation = 'horizontal' | 'vertical';

function provideRadioGroup(): Provider {
  return {
    provide: SWISS_RADIO_GROUP_TOKEN,
    useFactory: (comp: SwissRadioGroupComponent) => comp.context,
    deps: [SwissRadioGroupComponent],
  };
}

@Component({
  selector: 'swiss-radio-group',
  standalone: true,
  template: `
    <div
      role="radiogroup"
      [attr.aria-label]="ariaLabel()"
      [attr.data-orientation]="orientation()"
    >
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissRadioGroupComponent),
      multi: true,
    },
    provideRadioGroup(),
  ],
})
export class SwissRadioGroupComponent implements ControlValueAccessor {
  orientation = input<RadioOrientation>('vertical');
  disabled = input(false);
  name = input<string>(`swiss-radio-group-${Math.random().toString(36).slice(2)}`);
  ariaLabel = input<string | null>(null);

  value = model<unknown>(null);

  protected readonly isDisabled = signal(false);

  private onChangeFn: (value: unknown) => void = () => undefined;
  private onTouchedFn: () => void = () => undefined;

  readonly context: SwissRadioGroupContext = {
    value: () => this.value(),
    disabled: () => this.isDisabled() || this.disabled(),
    name: () => this.name(),
    onChange: (val: unknown) => {
      this.value.set(val);
      this.onChangeFn(val);
      this.onTouchedFn();
    },
  };

  writeValue(value: unknown): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
