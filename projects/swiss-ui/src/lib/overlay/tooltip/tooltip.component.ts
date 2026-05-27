import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  ElementRef,
  inject,
  input,
  model,
  signal,
  effect,
  OnDestroy,
} from '@angular/core';
import type { Placement } from '../../directives/auto-placement.directive';

let tooltipIdCounter = 0;

@Component({
  selector: 'swiss-tooltip',
  standalone: true,
  template: `
    <div
      [attr.data-trigger]="''"
      (mouseenter)="onTriggerEnter()"
      (mouseleave)="onTriggerLeave()"
      (focus)="onTriggerFocus()"
      (blur)="onTriggerBlur()"
      [attr.aria-describedby]="tooltipId"
    >
      <ng-content select="[swissTooltipTrigger]" />
    </div>
    @if (isVisible()) {
      <div
        role="tooltip"
        [attr.id]="tooltipId"
        [attr.data-placement]="placement()"
        [attr.data-part]="'content'"
      >
        <ng-content select="[swissTooltipContent]" />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissTooltipComponent implements OnDestroy {
  placement = input<Placement>('bottom');
  delay = input(200);
  disabled = input(false);

  open = model(false);

  protected readonly isVisible = signal(false);
  readonly tooltipId = `swiss-tooltip-${++tooltipIdCounter}`;

  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      this.isVisible.set(this.open());
    });
  }

  protected onTriggerEnter(): void {
    if (this.disabled()) return;
    this.clearTimers();
    this.showTimer = setTimeout(() => {
      this.isVisible.set(true);
      this.open.set(true);
    }, this.delay());
  }

  protected onTriggerLeave(): void {
    this.clearTimers();
    this.hideTimer = setTimeout(() => {
      this.isVisible.set(false);
      this.open.set(false);
    }, 100);
  }

  protected onTriggerFocus(): void {
    if (this.disabled()) return;
    this.isVisible.set(true);
    this.open.set(true);
  }

  protected onTriggerBlur(): void {
    this.isVisible.set(false);
    this.open.set(false);
  }

  private clearTimers(): void {
    if (this.showTimer) clearTimeout(this.showTimer);
    if (this.hideTimer) clearTimeout(this.hideTimer);
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }
}
