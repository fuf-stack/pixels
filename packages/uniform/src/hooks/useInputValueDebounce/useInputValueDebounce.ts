import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { useFormContext } from '../useFormContext';

export interface UseInputValueDebounceOptions<TValue = unknown> {
  /** Delays writes by 300 ms by default, zero or less flushes pending edits and writes immediately */
  debounceDelay?: number;
  /** Field name for triggering validation after debounced value commits */
  name: string;
  /** The onBlur function to call after flushing debounced value */
  onBlur: () => void;
  /** The onChange function to call with debounced value */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (...event: any[]) => void;
  /** The field value */
  value: TValue;
}

export interface UseInputValueDebounceReturn<TValue = unknown> {
  /** Enhanced onBlur function that flushes current value immediately */
  onBlur: () => void;
  /** Enhanced onChange function with debouncing */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (...event: any[]) => void;
  /** The field value that is displayed - updates immediately */
  value: TValue;
}

/**
 * Custom hook for debouncing value changes with immediate blur support.
 *
 * Provides immediate visual feedback by updating the value instantly,
 * while debouncing the actual onChange calls. When focus is lost,
 * any pending debounced changes are immediately flushed.
 *
 * **Key Features:**
 * - **Debouncing**: Delays onChange calls until user stops typing
 * - **Generic type support**: Works with any data type (strings, numbers, arrays, objects)
 * - **Immediate value updates**: UI stays responsive during debouncing
 * - **Blur flushing**: Immediately applies pending changes on blur
 *
 * The caller converts edits to their stored representation before queuing them
 * and formats the returned value for display. Switching the delay to zero
 * flushes a pending edit once and makes the supplied value authoritative.
 *
 * @param options Configuration for debounced value handling
 * @param options.debounceDelay Delay in milliseconds; 0 or less disables debouncing (default: 300)
 * @param options.onBlur Function to call after flushing debounced value
 * @param options.onChange Function to call with debounced value
 * @param options.value The field value
 * @returns Object containing enhanced onChange, onBlur, and immediate value
 *
 * @example
 * Basic usage with debouncing:
 * ```tsx
 * const { onChange, onBlur, value } = useInputValueDebounce({
 *   debounceDelay: 300,
 *   name: 'fieldName',
 *   onBlur: field.onBlur,
 *   onChange: field.onChange,
 *   value: field.value,
 * });
 * ```
 */
export const useInputValueDebounce = <TValue = unknown>({
  debounceDelay = 300,
  name,
  onBlur,
  onChange,
  value,
}: UseInputValueDebounceOptions<TValue>): UseInputValueDebounceReturn<TValue> => {
  const { trigger } = useFormContext();
  const isDebounced = debounceDelay > 0;

  const [draft, setDraft] = useState<{
    external: TValue;
    value: TValue;
  } | null>(null);
  const pending = useRef<{
    commit: () => void;
    timer: ReturnType<typeof setTimeout>;
    value: TValue;
  } | null>(null);

  const cancelTimer = useCallback(() => {
    if (pending.current) {
      clearTimeout(pending.current.timer);
      pending.current = null;
    }
  }, []);

  // cancel before blur or a timeout can overwrite a replacement from the form
  useLayoutEffect(() => {
    return cancelTimer;
  }, [cancelTimer, value]);

  useEffect(() => {
    if (!isDebounced && pending.current) {
      const { commit } = pending.current;
      cancelTimer();
      commit();
    }
  }, [cancelTimer, isDebounced]);

  // a replacement from the form supersedes the local draft
  if (draft && (!isDebounced || !Object.is(draft.external, value))) {
    setDraft(null);
  }

  const handleChange = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (...event: any[]) => {
      const newValue = (event[0]?.target?.value ?? event[0]) as TValue;
      cancelTimer();

      const executeOnChange = () => {
        // Preserve event structure if original was an event
        if (event[0]?.target) {
          const convertedEvent = {
            ...event[0],
            target: {
              ...event[0].target,
              value: newValue,
            },
          };
          onChange(convertedEvent, ...event.slice(1));
        } else {
          onChange(newValue);
        }
        // Trigger validation after debounced value commits
        // This ensures errors are updated immediately when field becomes valid
        trigger(name);
      };

      if (!isDebounced) {
        executeOnChange();
        return;
      }

      setDraft({ external: value, value: newValue });
      const timer = setTimeout(() => {
        pending.current = null;
        executeOnChange();
      }, debounceDelay);
      pending.current = { commit: executeOnChange, timer, value: newValue };
    },
    [cancelTimer, debounceDelay, isDebounced, name, onChange, trigger, value],
  );

  const handleBlur = useCallback(() => {
    if (pending.current) {
      const edit = pending.current.value;
      cancelTimer();
      onChange(edit);
    }
    onBlur();
  }, [cancelTimer, onBlur, onChange]);

  return {
    onBlur: handleBlur,
    onChange: handleChange,
    value: draft && isDebounced ? draft.value : value,
  };
};
