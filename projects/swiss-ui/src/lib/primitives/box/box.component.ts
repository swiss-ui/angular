import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
  inject,
  ElementRef,
  OnChanges,
} from '@angular/core';

export type BoxElement =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'span'
  | 'p';

@Component({
  selector: 'swiss-box',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[attr.role]': 'role()',
    '[attr.aria-label]': 'ariaLabel()',
  },
})
export class SwissBoxComponent implements OnChanges {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  el = input<BoxElement>('div');
  role = input<string | null>(null);
  ariaLabel = input<string | null>(null);

  ngOnChanges(): void {
    const native = this.elementRef.nativeElement as HTMLElement;
    const tagName = native.tagName.toLowerCase();
    const target = this.el();
    if (tagName !== target) {
      const newEl = document.createElement(target);
      Array.from(native.attributes).forEach((attr) =>
        newEl.setAttribute(attr.name, attr.value)
      );
      newEl.innerHTML = native.innerHTML;
      native.replaceWith(newEl);
    }
  }
}
