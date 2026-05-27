import {
  Directive,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[swissEscapeKey]',
  standalone: true,
})
export class SwissEscapeKeyDirective implements OnInit, OnDestroy {
  swissEscapeKey = output<KeyboardEvent>();

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      this.swissEscapeKey.emit(event);
    }
  };

  ngOnInit(): void {
    document.addEventListener('keydown', this.handleKeydown);
  }

  ngOnDestroy(): void {
    document.removeEventListener('keydown', this.handleKeydown);
  }
}
