import { render, screen } from '@testing-library/angular';
import { SwissSpinnerComponent } from './spinner.component';

describe('SwissSpinnerComponent', () => {
  it('renders an svg with role="status"', async () => {
    await render(SwissSpinnerComponent);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('sets aria-label from label input', async () => {
    await render(SwissSpinnerComponent, {
      componentInputs: { label: 'Please wait' },
    });
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Please wait');
  });

  it('applies data-size attribute', async () => {
    const { container } = await render(SwissSpinnerComponent, {
      componentInputs: { size: 'lg' },
    });
    expect(container.querySelector('[data-size="lg"]')).toBeTruthy();
  });
});
