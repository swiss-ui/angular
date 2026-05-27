import { InjectionToken } from '@angular/core';

export interface SwissRadioGroupContext {
  value: () => unknown;
  disabled: () => boolean;
  name: () => string;
  onChange: (value: unknown) => void;
}

export interface SwissModalContext {
  close: () => void;
  labelledById: () => string;
  describedById: () => string;
}

export interface SwissDropdownContext {
  isOpen: () => boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  activeIndex: () => number;
  setActiveIndex: (index: number) => void;
  registerItem: (el: HTMLElement) => void;
}

export const SWISS_RADIO_GROUP_TOKEN = new InjectionToken<SwissRadioGroupContext>(
  'SwissRadioGroupContext'
);

export const SWISS_MODAL_TOKEN = new InjectionToken<SwissModalContext>(
  'SwissModalContext'
);

export const SWISS_DROPDOWN_TOKEN = new InjectionToken<SwissDropdownContext>(
  'SwissDropdownContext'
);
