// SPDX-FileCopyrightText: AnmiTaliDev <anmitalidev@nuros.org>
// SPDX-License-Identifier: AGPL-3.0-only

import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  forwardRef,
  input,
  model,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

import {
  SwissButtonComponent,
  ButtonVariant,
  ButtonSize,
  ButtonElement,
} from '../lib/controls/button/button.component';
import {
  SwissInputComponent,
  InputSize,
  InputType,
} from '../lib/controls/input/input.component';
import { SwissTextareaComponent, ResizeMode } from '../lib/controls/textarea/textarea.component';
import { SwissSelectComponent, SelectSize } from '../lib/controls/select/select.component';
import { SwissCheckboxComponent } from '../lib/controls/checkbox/checkbox.component';
import { SwissSwitchComponent } from '../lib/controls/switch/switch.component';
import { SwissBadgeComponent, BadgeVariant, BadgeColor } from '../lib/feedback/badge/badge.component';
import { SwissAlertComponent, AlertVariant } from '../lib/feedback/alert/alert.component';
import { SwissSpinnerComponent, SpinnerSize } from '../lib/feedback/spinner/spinner.component';
import { SwissModalComponent } from '../lib/overlay/modal/modal.component';
import {
  SwissModalOverlayComponent,
  SwissModalContentComponent,
  SwissModalHeaderComponent,
  SwissModalBodyComponent,
  SwissModalFooterComponent,
  SwissModalCloseButtonComponent,
} from '../lib/overlay/modal/modal-parts.component';
import { SwissTooltipComponent } from '../lib/overlay/tooltip/tooltip.component';
import { SwissDropdownComponent } from '../lib/overlay/dropdown/dropdown.component';
import {
  SwissDropdownTriggerComponent,
  SwissDropdownContentComponent,
  SwissDropdownItemComponent,
  SwissDropdownSeparatorComponent,
  SwissDropdownLabelComponent,
} from '../lib/overlay/dropdown/dropdown-parts.component';

@Component({
  selector: 'swiss-button',
  standalone: true,
  template: `
    @if (el() === 'a') {
      <a
        [attr.href]="href()"
        [attr.disabled]="disabled() || loading() ? '' : null"
        [attr.aria-disabled]="disabled() || loading()"
        [attr.aria-busy]="loading()"
        class="swiss-button"
        [class]="'swiss-button--' + variant() + ' swiss-button--' + size()"
        [attr.data-loading]="loading() || null"
      >
        <ng-content select="[swissButtonLeftIcon]" />
        <ng-content />
        <ng-content select="[swissButtonRightIcon]" />
      </a>
    } @else {
      <button
        [type]="type()"
        [disabled]="disabled() || loading()"
        [attr.aria-disabled]="disabled() || loading()"
        [attr.aria-busy]="loading()"
        class="swiss-button"
        [class]="'swiss-button--' + variant() + ' swiss-button--' + size()"
        [attr.data-loading]="loading() || null"
      >
        <ng-content select="[swissButtonLeftIcon]" />
        <ng-content />
        <ng-content select="[swissButtonRightIcon]" />
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class StyledButtonComponent {
  el = input<ButtonElement>('button');
  variant = input<ButtonVariant>('solid');
  size = input<ButtonSize>('md');
  loading = input(false);
  disabled = input(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  href = input<string | null>(null);
}

@Component({
  selector: 'swiss-input',
  standalone: true,
  template: `
    <ng-content select="[swissInputLeftAddon]" />
    <input
      class="swiss-input"
      [class]="'swiss-input--' + size()"
      [type]="type()"
      [value]="value()"
      [disabled]="isDisabledSignal()"
      [attr.placeholder]="placeholder()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-describedby]="describedBy()"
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
      useExisting: forwardRef(() => StyledInputComponent),
      multi: true,
    },
  ],
})
export class StyledInputComponent extends SwissInputComponent {
  protected isDisabledSignal = () => this.isDisabled();
}

@Component({
  selector: 'swiss-badge',
  standalone: true,
  template: `<span class="swiss-badge" [class]="'swiss-badge--' + variant() + ' swiss-badge--' + color()"><ng-content /></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class StyledBadgeComponent {
  variant = input<BadgeVariant>('subtle');
  color = input<BadgeColor>('default');
}

@Component({
  selector: 'swiss-spinner',
  standalone: true,
  template: `
    <svg
      class="swiss-spinner"
      [class]="'swiss-spinner--' + size()"
      [attr.width]="svgSize()"
      [attr.height]="svgSize()"
      viewBox="0 0 24 24"
      fill="none"
      [attr.aria-label]="label()"
      role="status"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="60" stroke-dashoffset="20">
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
      </circle>
    </svg>
    <span class="swiss-sr-only">{{ label() }}</span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class StyledSpinnerComponent extends SwissSpinnerComponent {}

export {
  SwissButtonComponent,
  SwissInputComponent,
  SwissTextareaComponent,
  SwissSelectComponent,
  SwissCheckboxComponent,
  SwissSwitchComponent,
  SwissBadgeComponent,
  SwissAlertComponent,
  SwissSpinnerComponent,
  SwissModalComponent,
  SwissModalOverlayComponent,
  SwissModalContentComponent,
  SwissModalHeaderComponent,
  SwissModalBodyComponent,
  SwissModalFooterComponent,
  SwissModalCloseButtonComponent,
  SwissTooltipComponent,
  SwissDropdownComponent,
  SwissDropdownTriggerComponent,
  SwissDropdownContentComponent,
  SwissDropdownItemComponent,
  SwissDropdownSeparatorComponent,
  SwissDropdownLabelComponent,
};
