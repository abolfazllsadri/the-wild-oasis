import { createContext, useContext } from 'react';

interface FormFieldState {
  /** id of the element that shows this field's error message */
  errorId?: string;
  invalid: boolean;
}

export const FormFieldContext = createContext<FormFieldState>({
  invalid: false,
});

/**
 * ARIA attributes for the field inside the current FormRow. Inputs spread
 * these, so screen readers announce the error with the field and no form
 * has to wire `aria-invalid` / `aria-describedby` by hand.
 */
export function useFieldA11y() {
  const { errorId, invalid } = useContext(FormFieldContext);

  return {
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid ? errorId : undefined,
  };
}
