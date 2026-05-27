import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { SwissClickOutsideDirective } from './click-outside.directive';

@Component({
  standalone: true,
  imports: [SwissClickOutsideDirective],
  template: `
    <div (swissClickOutside)="onOutside()">
      <button>Inside</button>
    </div>
    <button id="outside">Outside</button>
  `,
})
class ClickOutsideHost {
  clickedOutside = false;
  onOutside(): void {
    this.clickedOutside = true;
  }
}

describe('SwissClickOutsideDirective', () => {
  it('fires event when clicking outside', async () => {
    const { fixture } = await render(ClickOutsideHost);
    fireEvent.click(document.getElementById('outside')!);
    expect(fixture.componentInstance.clickedOutside).toBe(true);
  });

  it('does not fire when clicking inside', async () => {
    const { fixture } = await render(ClickOutsideHost);
    fireEvent.click(screen.getByText('Inside'));
    expect(fixture.componentInstance.clickedOutside).toBe(false);
  });
});
