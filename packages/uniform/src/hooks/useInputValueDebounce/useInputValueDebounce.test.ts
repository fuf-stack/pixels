import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { act, renderHook } from '@testing-library/react';

import { useInputValueDebounce } from './useInputValueDebounce';

// Mock the useDebounce hook from @fuf-stack/pixels
vi.mock('@fuf-stack/pixels', () => ({
  useDebounce: vi.fn((value, delay) => {
    // For testing, we'll simulate debouncing behavior
    if (delay === 0) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return value;
    }
    // In real tests, this would be the debounced value
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return value;
  }),
}));

// Mock trigger function
const mockTrigger = vi.fn();
const mockResetField = vi.fn();
const mockResetListeners = new Set<() => void>();

// Mock useFormContext
vi.mock('../useFormContext/useFormContext', () => ({
  useFormContext: () => ({
    trigger: mockTrigger,
    resetField: mockResetField,
    formReset: {
      subscribe: (listener: () => void) => {
        mockResetListeners.add(listener);
        return () => {
          mockResetListeners.delete(listener);
        };
      },
    },
  }),
}));

describe('useInputValueDebounce', () => {
  const mockOnChange = vi.fn();
  const mockOnBlur = vi.fn();
  const testFieldName = 'testField';

  it('discards queued edits when a reset keeps the same external value', () => {
    const { result } = renderHook(() =>
      useInputValueDebounce({
        name: testFieldName,
        value: 'initial',
        debounceDelay: 1000,
        onChange: mockOnChange,
        onBlur: mockOnBlur,
      }),
    );
    act(() => {
      result.current.onChange('pending');
    });
    act(() => {
      mockResetListeners.forEach((listener) => listener());
    });
    expect(result.current.value).toBe('initial');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(mockOnChange).not.toHaveBeenCalled();
  });

  it('cancels queued edits for a clear/reset without committing a user change', () => {
    const { result } = renderHook(() =>
      useInputValueDebounce({
        name: testFieldName,
        value: 'initial',
        debounceDelay: 1000,
        onChange: mockOnChange,
        onBlur: mockOnBlur,
      }),
    );
    act(() => {
      result.current.onChange('pending');
    });
    act(() => {
      result.current.cancelPendingChange('');
    });
    expect(result.current.value).toBe('');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(mockOnChange).not.toHaveBeenCalled();
    act(() => {
      result.current.onBlur();
    });
    expect(mockOnChange).not.toHaveBeenCalled();
    expect(mockOnBlur).toHaveBeenCalledOnce();
  });

  describe('Clearing', () => {
    it('empties the display and resets the field without flushing queued edits', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          name: testFieldName,
          value: 'initial',
          emptyValue: '',
          debounceDelay: 1000,
          onChange: mockOnChange,
          onBlur: mockOnBlur,
        }),
      );

      act(() => {
        result.current.onChange('pending');
      });
      act(() => {
        result.current.clear();
      });

      expect(result.current.value).toBe('');
      expect(mockResetField).toHaveBeenCalledExactlyOnceWith(testFieldName, {
        defaultValue: null,
      });

      act(() => {
        vi.advanceTimersByTime(1000);
        result.current.onBlur();
      });

      expect(mockOnChange).not.toHaveBeenCalled();
      expect(mockTrigger).not.toHaveBeenCalled();
      expect(mockOnBlur).toHaveBeenCalledOnce();
    });

    it('supports a numeric empty display without converting it to text', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          name: testFieldName,
          value: 12,
          emptyValue: 0,
          onChange: mockOnChange,
          onBlur: mockOnBlur,
        }),
      );

      act(() => {
        result.current.clear();
      });

      expect(result.current.value).toBe(0);
      expect(mockResetField).toHaveBeenCalledWith(testFieldName, {
        defaultValue: null,
      });
    });

    it('follows the external reset value when no empty display is configured', () => {
      const initialProps: { value: string | null } = { value: 'initial' };
      const { result, rerender } = renderHook(
        ({ value }: { value: string | null }) =>
          useInputValueDebounce({
            name: testFieldName,
            value,
            debounceDelay: 1000,
            onChange: mockOnChange,
            onBlur: mockOnBlur,
          }),
        { initialProps },
      );

      act(() => {
        result.current.onChange('pending');
      });
      act(() => {
        result.current.clear();
      });
      rerender({ value: null });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      expect(result.current.value).toBeNull();
      expect(mockOnChange).not.toHaveBeenCalled();
      expect(mockResetField).toHaveBeenCalledWith(testFieldName, {
        defaultValue: null,
      });
    });
  });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Basic functionality', () => {
    it('should return enhanced onChange, onBlur, and value', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'test',
        }),
      );

      expect(result.current.onChange).toBeInstanceOf(Function);
      expect(result.current.onBlur).toBeInstanceOf(Function);
      expect(result.current.value).toBe('test');
    });

    it('should preserve number values as numbers', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 42,
        }),
      );

      expect(result.current.value).toBe(42);
    });

    it('should handle empty string values', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: '',
        }),
      );

      expect(result.current.value).toBe('');
    });

    it('should use default debounce delay of 300ms', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'test',
        }),
      );

      expect(result.current.value).toBe('test');
    });
  });

  describe('onChange handler', () => {
    it('should call onChange immediately when debounceDelay is 0', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('new value');
      });

      expect(mockOnChange).toHaveBeenCalledWith('new value');
    });

    it('should trigger validation after debounced onChange commits', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('new value');
      });

      // Should not have triggered validation yet
      expect(mockTrigger).not.toHaveBeenCalled();

      // Fast-forward time
      act(() => {
        vi.advanceTimersByTime(300);
      });

      // Should trigger validation with field name after onChange commits
      expect(mockTrigger).toHaveBeenCalledWith(testFieldName);
      expect(mockTrigger).toHaveBeenCalledTimes(1);
    });

    it('should trigger validation immediately when debounceDelay is 0', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('new value');
      });

      expect(mockTrigger).toHaveBeenCalledWith(testFieldName);
      expect(mockTrigger).toHaveBeenCalledTimes(1);
    });

    it('should handle event objects', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      const mockEvent = {
        target: { value: 'event value' },
      };

      act(() => {
        result.current.onChange(mockEvent);
      });

      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          target: expect.objectContaining({
            value: 'event value',
          }),
        }),
      );
    });

    it('should debounce onChange calls when delay > 0', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('first');
        result.current.onChange('second');
        result.current.onChange('third');
      });

      // Should not have called onChange yet
      expect(mockOnChange).not.toHaveBeenCalled();

      // Fast-forward time
      act(() => {
        vi.advanceTimersByTime(300);
      });

      // Should call onChange with the last value
      expect(mockOnChange).toHaveBeenCalledWith('third');
      expect(mockOnChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('onBlur handler', () => {
    it('should call original onBlur', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'test',
        }),
      );

      act(() => {
        result.current.onBlur();
      });

      expect(mockOnBlur).toHaveBeenCalledTimes(1);
    });

    it('should flush pending debounced changes on blur', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('pending');
      });

      // Should not have called onChange yet
      expect(mockOnChange).not.toHaveBeenCalled();

      act(() => {
        result.current.onBlur();
      });

      // Should flush the pending change
      expect(mockOnChange).toHaveBeenCalledWith('pending');
      expect(mockOnBlur).toHaveBeenCalledTimes(1);
    });

    it('should not call onChange on blur if no pending changes', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'test',
        }),
      );

      act(() => {
        result.current.onBlur();
      });

      expect(mockOnChange).not.toHaveBeenCalled();
      expect(mockOnBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('Value updates', () => {
    it('should update display value when prop value changes', () => {
      let value: string | number = 'initial';
      const { result, rerender } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value,
        }),
      );

      expect(result.current.value).toBe('initial');

      value = 'updated';
      rerender();

      expect(result.current.value).toBe('updated');
    });

    it('should update display value immediately on onChange', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      expect(result.current.value).toBe('initial');

      act(() => {
        result.current.onChange('immediate');
      });

      // Display value should update immediately
      expect(result.current.value).toBe('immediate');
      // But onChange should not be called yet due to debouncing
      expect(mockOnChange).not.toHaveBeenCalled();
    });
  });

  describe('Disabled debouncing', () => {
    it('should display the form value instead of the typed value when debounceDelay is 0', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'a',
        }),
      );

      act(() => {
        result.current.onChange('A');
      });

      // the form keeps 'a' (for example because of a lowercase transform)
      expect(mockOnChange).toHaveBeenCalledWith('A');
      expect(result.current.value).toBe('a');
    });

    it('should not flush on blur when debounceDelay is 0', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 0,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: 'initial',
        }),
      );

      act(() => {
        result.current.onChange('new value');
      });
      act(() => {
        result.current.onBlur();
      });

      expect(mockOnChange).toHaveBeenCalledOnce();
      expect(mockOnBlur).toHaveBeenCalledOnce();
    });
  });

  describe('Pending changes', () => {
    it('preserves the event and metadata and validates when disabling debounce', () => {
      const { result, rerender } = renderHook(
        (debounceDelay: number) =>
          useInputValueDebounce({
            debounceDelay,
            name: testFieldName,
            onBlur: mockOnBlur,
            onChange: mockOnChange,
            value: 'initial',
          }),
        { initialProps: 300 },
      );
      const event = { target: { value: 'edit' } };
      const metadata = { source: 'keyboard' };

      act(() => {
        result.current.onChange(event, metadata);
      });
      rerender(0);

      expect(mockOnChange).toHaveBeenCalledExactlyOnceWith(event, metadata);
      expect(mockTrigger).toHaveBeenCalledExactlyOnceWith(testFieldName);
    });

    it.each(['blur', 'timeout'])(
      'discards a replaced edit before %s',
      (action) => {
        const { result, rerender } = renderHook(
          (value: string) =>
            useInputValueDebounce({
              debounceDelay: 300,
              name: testFieldName,
              onBlur: mockOnBlur,
              onChange: mockOnChange,
              value,
            }),
          { initialProps: 'initial' },
        );

        act(() => {
          result.current.onChange('edit');
        });
        rerender('replacement');

        expect(result.current.value).toBe('replacement');
        act(() => {
          if (action === 'blur') {
            result.current.onBlur();
          }
          vi.advanceTimersByTime(300);
        });
        expect(mockOnChange).not.toHaveBeenCalled();
        expect(mockTrigger).not.toHaveBeenCalled();
      },
    );

    it('flushes once when the delay switches to zero', () => {
      const { result, rerender } = renderHook(
        (debounceDelay: number) =>
          useInputValueDebounce({
            debounceDelay,
            name: testFieldName,
            onBlur: mockOnBlur,
            onChange: mockOnChange,
            value: 'initial',
          }),
        { initialProps: 300 },
      );

      act(() => {
        result.current.onChange('pending');
      });
      rerender(0);

      expect(mockOnChange).toHaveBeenCalledExactlyOnceWith('pending');

      act(() => {
        vi.advanceTimersByTime(300);
        result.current.onBlur();
      });
      expect(mockOnChange).toHaveBeenCalledOnce();
    });

    it('should not flush again on blur after the debounced change committed', () => {
      const { result } = renderHook(() =>
        useInputValueDebounce({
          debounceDelay: 300,
          name: testFieldName,
          onBlur: mockOnBlur,
          onChange: mockOnChange,
          value: '',
        }),
      );

      act(() => {
        result.current.onChange('hello');
      });
      act(() => {
        vi.advanceTimersByTime(300);
      });
      act(() => {
        result.current.onBlur();
      });

      expect(mockOnChange).toHaveBeenCalledOnce();
    });
  });
});
