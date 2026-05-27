import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  inject,
  input,
  computed,
  Optional,
} from '@angular/core';
import { SWISS_RADIO_GROUP_TOKEN } from '../../tokens/injection-tokens';

@Component({
  selector: 'swiss-radio',
  standalone: true,
  template: `
    <label [attr.data-disabled]="isDisabled() || null" [attr.data-checked]="isChecked() || null">
      <input
        type="radio"
        [value]="value()"
        [name]="radioName()"
        [checked]="isChecked()"
        [disabled]="isDisabled()"
        [attr.aria-checked]="isChecked()"
        style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;"
        (change)="onNativeChange()"
      />
      <span aria-hidden="true"></span>
      <ng-content />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissRadioComponent {
  private readonly group = inject(SWISS_RADIO_GROUP_TOKEN, { optional: true });

  value = input.required<unknown>();
  disabled = input(false);
  name = input<string | null>(null);

  protected readonly isChecked = computed(() => this.group?.value() === this.value());
  protected readonly isDisabled = computed(
    () => this.disabled() || (this.group?.disabled() ?? false)
  );
  protected readonly radioName = computed(
    () => this.name() ?? this.group?.name() ?? ''
  );

  protected onNativeChange(): void {
    this.group?.onChange(this.value());
  }
}
