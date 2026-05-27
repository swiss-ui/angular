import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { SwissButtonComponent } from './button.component';

describe('SwissButtonComponent', () => {
  it('renders a button element by default', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { el: 'button' },
    });
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('renders an anchor when el is "a"', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { el: 'a', href: 'https://example.com' },
    });
    expect(screen.getByRole('link')).toBeInTheDocument();
  });

  it('sets data-variant attribute', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { variant: 'outline' },
    });
    expect(screen.getByRole('button')).toHaveAttribute('data-variant', 'outline');
  });

  it('sets data-size attribute', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { size: 'lg' },
    });
    expect(screen.getByRole('button')).toHaveAttribute('data-size', 'lg');
  });

  it('disables the button when disabled input is true', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { disabled: true },
    });
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('sets aria-busy when loading', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { loading: true },
    });
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('disables button when loading', async () => {
    await render(SwissButtonComponent, {
      componentInputs: { loading: true },
    });
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
