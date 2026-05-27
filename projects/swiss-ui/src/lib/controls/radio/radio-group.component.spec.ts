import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SwissRadioGroupComponent } from './radio-group.component';
import { SwissRadioComponent } from './radio.component';

@Component({
  standalone: true,
  imports: [SwissRadioGroupComponent, SwissRadioComponent, ReactiveFormsModule],
  template: `
    <swiss-radio-group [formControl]="control">
      <swiss-radio value="a">Option A</swiss-radio>
      <swiss-radio value="b">Option B</swiss-radio>
      <swiss-radio value="c">Option C</swiss-radio>
    </swiss-radio-group>
  `,
})
class RadioGroupHost {
  control = new FormControl('a');
}

describe('SwissRadioGroupComponent', () => {
  it('renders all radio options', async () => {
    await render(RadioGroupHost);
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
  });

  it('reflects initial value', async () => {
    await render(RadioGroupHost);
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios[0].checked).toBe(true);
    expect(radios[1].checked).toBe(false);
  });

  it('updates formControl when radio is selected', async () => {
    const { fixture } = await render(RadioGroupHost);
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    fireEvent.change(radios[1]);
    expect(fixture.componentInstance.control.value).toBe('b');
  });

  it('has radiogroup role', async () => {
    await render(RadioGroupHost);
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
  });

  it('disables all radios when group is disabled', async () => {
    const { fixture } = await render(RadioGroupHost);
    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    radios.forEach((r) => expect(r.disabled).toBe(true));
  });
});
