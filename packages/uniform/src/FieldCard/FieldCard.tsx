import type { ReactNode } from 'react';
import type { ClassName } from './fieldCardVariants';

import useUniformField from '../hooks/useUniformField/useUniformField';
import useFieldCardValidation from './hooks/useFieldCardValidation';
import FieldCardControl from './subcomponents/FieldCardControl';

export { fieldCardVariants } from './fieldCardVariants';
export {
  hasAnyChildErrors,
  hasAnyChildTouched,
  hasVisibleChildErrors,
} from './fieldCardValidation';

export interface FieldCardProps {
  /** Content to render inside the card */
  children: ReactNode;
  /** CSS class name */
  className?: ClassName;
  /** Shows help text below the card heading */
  description?: ReactNode;
  /** Field label */
  label: ReactNode;
  /** Field name */
  name: string;
  /** HTML data-testid attribute for e2e tests */
  testId?: string;
}

/**
 * Groups related form fields in a card with a heading and validation footer
 *
 * Renders nested fields in the body and object-level validation messages in the
 * footer. Individual fields retain their own validation messages
 *
 * The card's required indicator reflects its nested fields, and its danger
 * outline follows child interaction and form submission
 */
const FieldCard = ({
  children,
  className: _className = undefined,
  name,
  ...uniformFieldProps
}: FieldCardProps) => {
  const { field } = useUniformField({
    ...uniformFieldProps,
    name,
  });

  const validation = useFieldCardValidation(field);

  return (
    <FieldCardControl
      className={_className}
      field={{ ...field, ...validation }}
    >
      {children}
    </FieldCardControl>
  );
};

export default FieldCard;
