import { render, screen, fireEvent } from '@testing-library/angular';
import { Component, signal } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SwissModalComponent } from './modal.component';
import { SwissModalHeaderComponent, SwissModalBodyComponent, SwissModalCloseButtonComponent } from './modal-parts.component';

@Component({
  standalone: true,
  imports: [
    SwissModalComponent,
    SwissModalHeaderComponent,
    SwissModalBodyComponent,
    SwissModalCloseButtonComponent,
    BrowserAnimationsModule,
  ],
  template: `
    <button (click)="isOpen.set(true)">Open</button>
    <swiss-modal [(open)]="isOpen">
      <swiss-modal-header>
        <h2>Modal Title</h2>
      </swiss-modal-header>
      <swiss-modal-body>
        <p>Modal body content</p>
        <button>Focusable inside</button>
      </swiss-modal-body>
      <swiss-modal-close-button>Close</swiss-modal-close-button>
    </swiss-modal>
  `,
})
class ModalHost {
  isOpen = signal(false);
}

describe('SwissModalComponent', () => {
  it('does not render content when closed', async () => {
    await render(ModalHost);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders dialog when open is true', async () => {
    const { fixture } = await render(ModalHost);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has aria-modal attribute', async () => {
    const { fixture } = await render(ModalHost);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('closes when Escape is pressed', async () => {
    const { fixture } = await render(ModalHost);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();
    fireEvent.keyDown(document, { key: 'Escape' });
    fixture.detectChanges();
    expect(fixture.componentInstance.isOpen()).toBe(false);
  });

  it('closes via close button', async () => {
    const { fixture } = await render(ModalHost);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.isOpen()).toBe(false);
  });

  it('restores body overflow on close', async () => {
    const { fixture } = await render(ModalHost);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();
    expect(document.body.style.overflow).toBe('hidden');
    fixture.componentInstance.isOpen.set(false);
    fixture.detectChanges();
    expect(document.body.style.overflow).toBe('');
  });
});
