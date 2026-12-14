# Uniform hooks

These hooks connect form components to React Hook Form and Uniform's validation,
value conversion, and change notifications. Most need a parent Uniform `Form`.

| Hook                                                                       | Purpose                                                                                                 |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [useUniformField](useUniformField/useUniformField.tsx)                     | Combines registration, labels, validation feedback, test IDs, and value transforms for field components |
| [useUniformFieldArray](useUniformFieldArray/useUniformFieldArray.ts)       | Adds flat-array support, initialization, reset handling, and animation state to RHF field arrays        |
| [useController](useController/useController.ts)                            | Wraps RHF's controller with nullish-value conversion and user-change notifications                      |
| [useFormContext](useFormContext/useFormContext.ts)                         | Provides RHF methods with schema-aware field state, value conversion, and reset notifications           |
| [useClientValidation](useClientValidation/useClientValidation.ts)          | Registers dynamic client validation alongside the form's base schema                                    |
| [useInput](useInput/useInput.ts)                                           | Re-exports HeroUI's input hook                                                                          |
| [useInputValueDebounce](useInputValueDebounce/useInputValueDebounce.ts)    | Updates displayed input immediately, debounces stored changes, and flushes on blur                      |
| [useInputValueTransform](useInputValueTransform/useInputValueTransform.ts) | Converts between display values and stored form values                                                  |
| [useWatchFormReset](useWatchFormReset/useWatchFormReset.ts)                | Runs a callback for resets made through Uniform's form context                                          |
| [useWatchUserChange](useWatchUserChange/useWatchUserChange.ts)             | Reacts to user edits without firing for programmatic value changes or resets                            |

For custom fields, start with `useUniformField`. Pass `debounceDelay` to show
edits immediately and update the form after the delay or on blur. `transform`
still applies to the displayed value right away, and `0` updates the form on
every change. For ordinary form access, use
`useFormContext`. Form initialization uses React Hook Form's `useForm` internally;
Uniform does not add a separate hook with that name.

See also [Uniform compared with React Hook Form](../../../../docs/uniform-vs-rhf.md).

## Debounced edits

`useUniformField` converts each edit to a form value once. It formats that value
for display immediately and commits it on timeout or blur. Keep intermediate
input in mind when writing transforms. For example, trimming trailing spaces
on every edit prevents typing a second word.

When using `useInputValueDebounce` directly with a delay of zero or less,
pass the latest committed value back through `value`. The hook now displays
that value directly, so a rejected edit cannot remain visible. Switching to
zero flushes any pending edit once. An explicit zero delay still validates
each write, even with `validationTrigger="onBlur"`. Omitting the delay in
`useUniformField` keeps the controller's validation timing. A replacement from
the form cancels any queued edit.
