import { render, screen, fireEvent } from '@testing-library/angular';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { SwissInputComponent } from './input.component';

@Component({
  standalone: true,
  imports: [SwissInputComponent, ReactiveFormsModule],
  template: `<swiss-input [formControl]="control" />`,
})
class ReactiveFormHost {
  control = new FormControl('initial');
}

@Component({
  standalone: true,
  imports: [SwissInputComponent, FormsModule],
  template: `<swiss-input [(ngModel)]="value" />`,
})
class TemplateDrivenHost {
  value = 'template';
}

describe('SwissInputComponent', () => {
  it('renders an input element', async () => {
    await render(SwissInputComponent);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('sets aria-invalid when invalid is true', async () => {
    await render(SwissInputComponent, {
      componentInputs: { invalid: true },
    });
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('emits value changes via reactive forms', async () => {
    const { fixture } = await render(ReactiveFormHost);
    const input = screen.getByRole('textbox');
    fireEvent.input(input, { target: { value: 'new value' } });
    expect(fixture.componentInstance.control.value).toBe('new value');
  });

  it('initialises with formControl value', async () => {
    await render(ReactiveFormHost);
    expect(screen.getByRole('textbox')).toHaveValue('initial');
  });

  it('sets disabled state via formControl', async () => {
    const { fixture } = await render(ReactiveFormHost);
    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('works with ngModel (template-driven)', async () => {
    const { fixture } = await render(TemplateDrivenHost);
    expect(screen.getByRole('textbox')).toHaveValue('template');
    fireEvent.input(screen.getByRole('textbox'), { target: { value: 'updated' } });
    fixture.detectChanges();
    expect(fixture.componentInstance.value).toBe('updated');
  });
});
