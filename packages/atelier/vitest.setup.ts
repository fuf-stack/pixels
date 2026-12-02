/* eslint-disable import-x/no-extraneous-dependencies */
import '@testing-library/jest-dom/vitest';

import { beforeEach } from 'vitest';

import { cleanup } from '@testing-library/react';

// jsdom has no Web Animations API, pixels Tabs and Menu call it for their transitions
if (Element.prototype.getAnimations === undefined) {
  Object.defineProperty(Element.prototype, 'getAnimations', {
    configurable: true,
    value: () => {
      return [];
    },
  });
}

// pixels overlays and tab indicators observe their size, jsdom may lack ResizeObserver
if (globalThis.ResizeObserver === undefined) {
  class ResizeObserverMock implements ResizeObserver {
    // no-op: snapshots only need components to mount
    // eslint-disable-next-line class-methods-use-this
    observe() {}

    // eslint-disable-next-line class-methods-use-this
    unobserve() {}

    // eslint-disable-next-line class-methods-use-this
    disconnect() {}
  }

  Object.defineProperty(globalThis, 'ResizeObserver', {
    configurable: true,
    writable: true,
    value: ResizeObserverMock,
  });
}

beforeEach(() => {
  cleanup();
  document.body.innerHTML = '';
});
