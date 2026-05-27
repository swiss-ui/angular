import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  ElementRef,
  OnInit,
  afterNextRender,
  forwardRef,
  inject,
  input,
  model,
  signal,
  effect,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type ResizeMode = 'none' | 'both' | 'horizontal' | 'vertical';

@Component({
  selector: 'swiss-textarea',
  standalone: true,
  template: `
    <textarea
      [value]="value()"
      [rows]="rows()"
      [disabled]="isDisabled()"
      [attr.placeholder]="placeholder()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-describedby]="describedBy()"
      [attr.data-invalid]="invalid() || null"
      [style.resize]="resize()"
      (input)="onInput($event)"
      (blur)="onTouched()"
    ></textarea>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwissTextareaComponent),
      multi: true,
    },
  ],
})
export class SwissTextareaComponent implements ControlValueAccessor {
  private readonly el = inject(ElementRef<HTMLElement>);

  resize = input<ResizeMode>('vertical');
  rows = input<number>(3);
  autoResize = input(false);
  disabled = input(false);
  invalid = input(false);
  placeholder = input<string>('');
  describedBy = input<string | null>(null);

  value = model<string>('');

  protected readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  constructor() {
    effect(() => {
      if (this.autoResize()) {
        this.adjustHeight();
      }
    });
  }

  protected onInput(event: Event): void {
    const val = (event.target as HTMLTextAreaElement).value;
    this.value.set(val);
    this.onChange(val);
    if (this.autoResize()) {
      this.adjustHeight();
    }
  }

  private adjustHeight(): void {
    const textarea = this.el.nativeElement.querySelector('textarea');
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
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
