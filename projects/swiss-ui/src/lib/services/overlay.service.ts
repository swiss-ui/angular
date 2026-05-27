import {
  Injectable,
  ApplicationRef,
  ComponentRef,
  EnvironmentInjector,
  Type,
  createComponent,
  inject,
  signal,
  computed,
} from '@angular/core';

export interface OverlayRef {
  id: string;
  componentRef: ComponentRef<unknown>;
  destroy: () => void;
}

export interface OverlayConfig {
  backdropClass?: string;
  panelClass?: string;
  hasBackdrop?: boolean;
  disableClose?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SwissOverlayService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);

  private readonly _overlays = signal<OverlayRef[]>([]);
  readonly overlays = computed(() => this._overlays());

  open<T>(component: Type<T>, config?: OverlayConfig): OverlayRef {
    const id = `swiss-overlay-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const componentRef = createComponent(component as Type<unknown>, {
      environmentInjector: this.injector,
    });

    this.appRef.attachView(componentRef.hostView);
    document.body.appendChild(componentRef.location.nativeElement as HTMLElement);

    const ref: OverlayRef = {
      id,
      componentRef,
      destroy: () => this.destroy(id),
    };

    if (config?.hasBackdrop !== false) {
      this.createBackdrop(id, config?.backdropClass, config?.disableClose ? undefined : ref);
    }

    this._overlays.update((list) => [...list, ref]);
    document.body.style.overflow = 'hidden';
    return ref;
  }

  destroy(id: string): void {
    const overlay = this._overlays().find((o) => o.id === id);
    if (!overlay) return;

    this.appRef.detachView(overlay.componentRef.hostView);
    overlay.componentRef.destroy();

    const backdrop = document.getElementById(`backdrop-${id}`);
    if (backdrop) backdrop.remove();

    this._overlays.update((list) => list.filter((o) => o.id !== id));

    if (this._overlays().length === 0) {
      document.body.style.overflow = '';
    }
  }

  destroyAll(): void {
    this._overlays().forEach((o) => this.destroy(o.id));
  }

  private createBackdrop(id: string, backdropClass?: string, overlayRef?: OverlayRef): void {
    const backdrop = document.createElement('div');
    backdrop.id = `backdrop-${id}`;
    backdrop.style.cssText =
      'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:1099;';
    if (backdropClass) backdrop.className = backdropClass;
    if (overlayRef) {
      backdrop.addEventListener('click', () => this.destroy(id));
    }
    document.body.insertBefore(backdrop, document.body.lastChild);
  }
}
