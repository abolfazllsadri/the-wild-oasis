import { Form } from '@/ui/form/Form';
import styled from 'styled-components';

export const StyledBookingForm = styled(Form)`
  /* Form's fixed 80rem gets clipped on tablets */
  width: min(72rem, calc(100vw - 8rem));

  & .react-datepicker {
    background-color: var(--color-grey-0);
    border-color: var(--color-grey-300);
  }

  &
    .react-datepicker-popper[data-placement^='bottom']
    .react-datepicker__triangle {
    fill: var(--color-grey-100);
    color: var(--color-grey-100);
    stroke: var(--color-grey-100);
  }

  & .react-datepicker__header {
    background-color: var(--color-grey-100);
    border-bottom-color: var(--color-grey-300);
  }

  & .react-datepicker__current-month,
  & .react-datepicker__day-name {
    color: var(--color-grey-900);
  }

  & .react-datepicker__navigation {
    outline: none;
    outline-offset: initial;
  }

  & .react-datepicker__navigation-icon::before {
    border-color: var(--color-grey-500);
  }

  & .react-datepicker__day {
    color: var(--color-grey-800);
  }

  & .react-datepicker__day:not([aria-disabled='true']):hover {
    background-color: var(--color-grey-200);
  }

  & .react-datepicker__day--selected,
  & .react-datepicker__day--keyboard-selected,
  & .react-datepicker__day--selected:not([aria-disabled='true']):hover,
  & .react-datepicker__day--keyboard-selected:hover {
    color: var(--color-brand-50);
    background-color: var(--color-brand-500);
  }
`;

export const Summary = styled.div`
  margin: 1.2rem 0;
  padding: 1.2rem 1.6rem;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-50);
  font-weight: 500;

  & p + p {
    margin-top: 0.4rem;
    color: var(--color-yellow-700);
  }
`;
