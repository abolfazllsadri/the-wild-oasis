import { Controller, type Control } from 'react-hook-form';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import type { BookingFormValues } from './bookingForm.types';

import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import Select from '@/ui/form/Select';

// Props for the reusable select component
interface SelectFieldProps {
  control: Control<BookingFormValues>;
  name: 'cabinId' | 'guestId';
  label: string;
  placeholder: string;
  requiredMessage: string;
  options: { label: string; value: string }[];
  error?: string;
  disabled: boolean;
}

// Reusable Select connected to react-hook-form
export function SelectField({
  control,
  name,
  label,
  placeholder,
  requiredMessage,
  options,
  error,
  disabled,
}: SelectFieldProps) {
  return (
    <FormRow label={label} error={error}>
      <Controller
        name={name}
        control={control}
        rules={{ required: requiredMessage }}
        render={({ field }) => (
          <Select
            id={name}
            value={field.value}
            onChange={field.onChange}
            disabled={disabled}
            options={[{ label: placeholder, value: '' }, ...options]}
          />
        )}
      />
    </FormRow>
  );
}

// Props for the reusable date component
interface DateFieldProps {
  control: Control<BookingFormValues>;
  name: 'startDate' | 'endDate';
  label: string;
  requiredMessage: string;
  validate?: (value: Date | null) => true | string;
  minDate?: Date;
  error?: string;
  disabled: boolean;
}

// Reusable DatePicker connected to react-hook-form
export function DateField({
  control,
  name,
  label,
  requiredMessage,
  validate,
  minDate,
  error,
  disabled,
}: DateFieldProps) {
  return (
    <FormRow label={label} error={error}>
      <Controller
        name={name}
        control={control}
        rules={{
          required: requiredMessage,
          validate: validate && ((value) => validate(value as Date | null)),
        }}
        render={({ field }) => (
          <DatePicker
            id={name}
            customInput={<Input />}
            selected={field.value}
            onChange={(date: Date | null) => field.onChange(date)}
            minDate={minDate}
            dateFormat="dd/MM/yyyy"
            placeholderText="dd/mm/yyyy"
            autoComplete="off"
            disabled={disabled}
          />
        )}
      />
    </FormRow>
  );
}
