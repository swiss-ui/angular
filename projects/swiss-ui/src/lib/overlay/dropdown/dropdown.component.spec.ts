import { render, screen, fireEvent } from '@testing-library/angular';
import { Component, signal } from '@angular/core';
import { SwissDropdownComponent } from './dropdown.component';
import {
  SwissDropdownTriggerComponent,
  SwissDropdownContentComponent,
  SwissDropdownItemComponent,
} from './dropdown-parts.component';

@Component({
  standalone: true,
  imports: [
    SwissDropdownComponent,
    SwissDropdownTriggerComponent,
    SwissDropdownContentComponent,
    SwissDropdownItemComponent,
  ],
  template: `
    <swiss-dropdown>
      <swiss-dropdown-trigger>Menu</swiss-dropdown-trigger>
      <swiss-dropdown-content>
        <swiss-dropdown-item>Item One</swiss-dropdown-item>
        <swiss-dropdown-item>Item Two</swiss-dropdown-item>
        <swiss-dropdown-item>Item Three</swiss-dropdown-item>
      </swiss-dropdown-content>
    </swiss-dropdown>
  `,
})
class DropdownHost {}

describe('SwissDropdownComponent', () => {
  it('does not render items when closed', async () => {
    await render(DropdownHost);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens on trigger click', async () => {
    await render(DropdownHost);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('closes on second trigger click', async () => {
    await render(DropdownHost);
    const trigger = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(trigger);
    fireEvent.click(trigger);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on Escape key', async () => {
    await render(DropdownHost);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('sets aria-expanded on trigger', async () => {
    await render(DropdownHost);
    const trigger = screen.getByRole('button', { name: 'Menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('navigates items with ArrowDown', async () => {
    await render(DropdownHost);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const container = screen.getByRole('menu').closest('[data-open]') as HTMLElement;
    fireEvent.keyDown(container, { key: 'ArrowDown' });
    const items = screen.getAllByRole('menuitem');
    expect(document.activeElement).toBe(items[0]);
  });
});
