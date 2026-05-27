import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  output,
} from '@angular/core';

@Directive({
  selector: '[swissClickOutside]',
  standalone: true,
})
export class SwissClickOutsideDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);

  swissClickOutside = output<MouseEvent>();

  private readonly handleClick = (event: MouseEvent): void => {
    if (!this.el.nativeElement.contains(event.target as Node)) {
      this.swissClickOutside.emit(event);
    }
  };

  ngOnInit(): void {
    document.addEventListener('click', this.handleClick, true);
  }

  ngOnDestroy(): void {
    document.removeEventListener('click', this.handleClick, true);
  }
}
