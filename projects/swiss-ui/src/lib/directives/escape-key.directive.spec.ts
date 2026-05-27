import { render, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { SwissEscapeKeyDirective } from './escape-key.directive';

@Component({
  standalone: true,
  imports: [SwissEscapeKeyDirective],
  template: `<div (swissEscapeKey)="onEscape()">Content</div>`,
})
class EscapeHost {
  escaped = false;
  onEscape(): void {
    this.escaped = true;
  }
}

describe('SwissEscapeKeyDirective', () => {
  it('emits when Escape is pressed', async () => {
    const { fixture } = await render(EscapeHost);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(fixture.componentInstance.escaped).toBe(true);
  });

  it('does not emit for other keys', async () => {
    const { fixture } = await render(EscapeHost);
    fireEvent.keyDown(document, { key: 'Enter' });
    expect(fixture.componentInstance.escaped).toBe(false);
  });
});
