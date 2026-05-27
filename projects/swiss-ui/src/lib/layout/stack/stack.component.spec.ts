import { render } from '@testing-library/angular';
import { SwissStackComponent } from './stack.component';

describe('SwissStackComponent', () => {
  it('sets display flex', async () => {
    const { container } = await render(SwissStackComponent);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.display).toBe('flex');
  });

  it('applies flex-direction from direction input', async () => {
    const { container } = await render(SwissStackComponent, {
      componentInputs: { direction: 'column' },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.flexDirection).toBe('column');
  });

  it('maps "between" justify to space-between', async () => {
    const { container } = await render(SwissStackComponent, {
      componentInputs: { justify: 'between' },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.justifyContent).toBe('space-between');
  });

  it('sets gap from gap input', async () => {
    const { container } = await render(SwissStackComponent, {
      componentInputs: { gap: '1rem' },
    });
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.gap).toBe('1rem');
  });
});
