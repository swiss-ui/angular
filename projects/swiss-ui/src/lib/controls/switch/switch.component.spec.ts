import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SwissSwitchComponent } from './switch.component';

@Component({
  standalone: true,
  imports: [SwissSwitchComponent, ReactiveFormsModule],
  template: `<swiss-switch [formControl]="control">Dark mode</swiss-switch>`,
})
class SwitchFormHost {
  control = new FormControl(false);
}

describe('SwissSwitchComponent', () => {
  it('renders with role="switch"', async () => {
    await render(SwissSwitchComponent);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('reflects checked state via aria-checked', async () => {
    const { fixture } = await render(SwitchFormHost);
    fixture.componentInstance.control.setValue(true);
    fixture.detectChanges();
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('toggles on click', async () => {
    const { fixture } = await render(SwitchFormHost);
    fireEvent.click(screen.getByRole('switch'));
    expect(fixture.componentInstance.control.value).toBe(true);
    fireEvent.click(screen.getByRole('switch'));
    expect(fixture.componentInstance.control.value).toBe(false);
  });

  it('disables via formControl', async () => {
    const { fixture } = await render(SwitchFormHost);
    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(screen.getByRole('switch')).toBeDisabled();
  });
});
