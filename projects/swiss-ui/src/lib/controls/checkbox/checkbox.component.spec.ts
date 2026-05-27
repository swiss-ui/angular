import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SwissCheckboxComponent } from './checkbox.component';

@Component({
  standalone: true,
  imports: [SwissCheckboxComponent, ReactiveFormsModule],
  template: `<swiss-checkbox [formControl]="control">Accept</swiss-checkbox>`,
})
class CheckboxFormHost {
  control = new FormControl(false);
}

describe('SwissCheckboxComponent', () => {
  it('renders a hidden native checkbox', async () => {
    await render(SwissCheckboxComponent, {
      componentProperties: { checked: { set: jest.fn(), subscribe: jest.fn() } as never },
    });
    const input = document.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input).toBeTruthy();
  });

  it('reflects checked state', async () => {
    const { fixture } = await render(CheckboxFormHost);
    fixture.componentInstance.control.setValue(true);
    fixture.detectChanges();
    const input = document.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('emits change via reactive forms', async () => {
    const { fixture } = await render(CheckboxFormHost);
    const input = document.querySelector('input[type="checkbox"]') as HTMLInputElement;
    fireEvent.click(input);
    expect(fixture.componentInstance.control.value).toBe(true);
  });

  it('disables via formControl', async () => {
    const { fixture } = await render(CheckboxFormHost);
    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    const input = document.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });
});
