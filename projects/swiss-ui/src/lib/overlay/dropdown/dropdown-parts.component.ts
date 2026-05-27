import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  ElementRef,
  inject,
  computed,
  OnInit,
  input,
} from '@angular/core';
import { SWISS_DROPDOWN_TOKEN } from '../../tokens/injection-tokens';

@Component({
  selector: 'swiss-dropdown-trigger',
  standalone: true,
  template: `
    <button
      type="button"
      [attr.aria-expanded]="isOpen()"
      [attr.aria-haspopup]="'true'"
      [attr.data-part]="'trigger'"
      (click)="toggle()"
    >
      <ng-content />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissDropdownTriggerComponent {
  private readonly dropdown = inject(SWISS_DROPDOWN_TOKEN, { optional: true });

  protected readonly isOpen = computed(() => this.dropdown?.isOpen() ?? false);

  protected toggle(): void {
    this.dropdown?.toggle();
  }
}

@Component({
  selector: 'swiss-dropdown-content',
  standalone: true,
  template: `
    @if (isOpen()) {
      <div role="menu" [attr.data-part]="'content'">
        <ng-content />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissDropdownContentComponent {
  private readonly dropdown = inject(SWISS_DROPDOWN_TOKEN, { optional: true });
  protected readonly isOpen = computed(() => this.dropdown?.isOpen() ?? false);
}

@Component({
  selector: 'swiss-dropdown-item',
  standalone: true,
  template: `
    <div
      role="menuitem"
      tabindex="-1"
      [attr.data-part]="'item'"
      [attr.data-disabled]="disabled() || null"
      (click)="onClick()"
      (keydown)="onKeydown($event)"
    >
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissDropdownItemComponent implements OnInit {
  private readonly dropdown = inject(SWISS_DROPDOWN_TOKEN, { optional: true });
  private readonly el = inject(ElementRef<HTMLElement>);

  disabled = input(false);

  ngOnInit(): void {
    this.dropdown?.registerItem(this.el.nativeElement);
  }

  protected onClick(): void {
    if (!this.disabled()) {
      this.dropdown?.close();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onClick();
    }
  }
}

@Component({
  selector: 'swiss-dropdown-separator',
  standalone: true,
  template: '<hr role="separator" aria-orientation="horizontal" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[attr.data-part]': '"separator"' },
})
export class SwissDropdownSeparatorComponent {}

@Component({
  selector: 'swiss-dropdown-label',
  standalone: true,
  template: '<span [attr.data-part]="\'label\'"><ng-content /></span>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissDropdownLabelComponent {}
