import {
  Directive,
  ElementRef,
  OnDestroy,
  inject,
  input,
  output,
  effect,
} from '@angular/core';

export type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

@Directive({
  selector: '[swissAutoPlacement]',
  standalone: true,
})
export class SwissAutoPlacementDirective implements OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);

  placement = input<Placement>('bottom', { alias: 'swissAutoPlacement' });
  anchorEl = input<HTMLElement | null>(null);

  placementChange = output<Placement>();

  private resizeObserver: ResizeObserver | null = null;

  constructor() {
    effect(() => {
      const anchor = this.anchorEl();
      if (anchor) {
        this.observe(anchor);
        this.recalculate(anchor);
      }
    });
  }

  private observe(anchor: HTMLElement): void {
    this.cleanup();
    this.resizeObserver = new ResizeObserver(() => this.recalculate(anchor));
    this.resizeObserver.observe(anchor);
    this.resizeObserver.observe(this.el.nativeElement);
  }

  private recalculate(anchor: HTMLElement): void {
    const anchorRect = anchor.getBoundingClientRect();
    const elRect = this.el.nativeElement.getBoundingClientRect();
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const preferred = this.placement();
    const resolved = this.resolveFlip(preferred, anchorRect, elRect, viewport);
    if (resolved !== preferred) {
      this.placementChange.emit(resolved);
    }
    this.applyPosition(resolved, anchorRect);
  }

  private resolveFlip(
    placement: Placement,
    anchor: DOMRect,
    el: DOMRect,
    viewport: { width: number; height: number }
  ): Placement {
    const base = placement.split('-')[0] as 'top' | 'bottom' | 'left' | 'right';
    const flips: Record<string, string> = {
      top: 'bottom',
      bottom: 'top',
      left: 'right',
      right: 'left',
    };
    const hasRoom = {
      top: anchor.top >= el.height + 8,
      bottom: viewport.height - anchor.bottom >= el.height + 8,
      left: anchor.left >= el.width + 8,
      right: viewport.width - anchor.right >= el.width + 8,
    };
    if (!hasRoom[base]) {
      const flipped = flips[base];
      if (hasRoom[flipped as keyof typeof hasRoom]) {
        return placement.replace(base, flipped) as Placement;
      }
    }
    return placement;
  }

  private applyPosition(placement: Placement, anchor: DOMRect): void {
    const el = this.el.nativeElement;
    const base = placement.split('-')[0];
    el.style.position = 'fixed';
    el.style.zIndex = '1200';
    switch (base) {
      case 'top':
        el.style.top = `${anchor.top - el.offsetHeight - 8}px`;
        el.style.left = `${anchor.left}px`;
        break;
      case 'bottom':
        el.style.top = `${anchor.bottom + 8}px`;
        el.style.left = `${anchor.left}px`;
        break;
      case 'left':
        el.style.top = `${anchor.top}px`;
        el.style.left = `${anchor.left - el.offsetWidth - 8}px`;
        break;
      case 'right':
        el.style.top = `${anchor.top}px`;
        el.style.left = `${anchor.right + 8}px`;
        break;
    }
  }

  private cleanup(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }
}
