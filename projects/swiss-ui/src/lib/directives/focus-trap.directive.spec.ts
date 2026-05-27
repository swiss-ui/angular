import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { SwissFocusTrapDirective } from './focus-trap.directive';

@Component({
  standalone: true,
  imports: [SwissFocusTrapDirective],
  template: `
    <div [swissFocusTrap]="active">
      <button id="first">First</button>
      <button id="second">Second</button>
      <button id="last">Last</button>
    </div>
  `,
})
class FocusTrapHost {
  active = false;
}

describe('SwissFocusTrapDirective', () => {
  it('does not intercept Tab when inactive', async () => {
    await render(FocusTrapHost);
    const first = screen.getByText('First');
    first.focus();
    fireEvent.keyDown(first, { key: 'Tab' });
    expect(document.activeElement).not.toBe(screen.getByText('First'));
  });

  it('traps focus when active', async () => {
    const { fixture } = await render(FocusTrapHost);
    fixture.componentInstance.active = true;
    fixture.detectChanges();
    const last = screen.getByText('Last');
    last.focus();
    fireEvent.keyDown(last, { key: 'Tab' });
    expect(document.activeElement).toBe(screen.getByText('First'));
  });

  it('shifts focus backwards from first to last', async () => {
    const { fixture } = await render(FocusTrapHost);
    fixture.componentInstance.active = true;
    fixture.detectChanges();
    const first = screen.getByText('First');
    first.focus();
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(screen.getByText('Last'));
  });
});
