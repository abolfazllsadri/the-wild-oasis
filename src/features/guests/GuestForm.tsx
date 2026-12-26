import { Controller, useForm } from 'react-hook-form';

import type { Guest } from '@/types';
import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import Select from '@/ui/form/Select';
import { Button } from '@/ui/primitives/Button';
import { COUNTRY_NAMES, getFlagUrl } from '@/utils/countries';
import { useSaveGuest } from './useSaveGuest';

interface FormValues {
  fullName: string;
  email: string;
  nationalID: string;
  nationality: string;
}

interface Props {
  guestToEdit?: Guest;
  onCloseModal?: () => void;
}

export default function GuestForm({ guestToEdit, onCloseModal }: Props) {
  const { saveGuest, isSaving } = useSaveGuest();

  const { register, handleSubmit, control, formState } = useForm<FormValues>({
    defaultValues: {
      fullName: guestToEdit?.fullName ?? '',
      email: guestToEdit?.email ?? '',
      nationalID: guestToEdit?.nationalID ?? '',
      nationality: guestToEdit?.nationality ?? '',
    },
  });

  const { errors } = formState;

  const savedNationality = guestToEdit?.nationality;

  const countries =
    savedNationality && !COUNTRY_NAMES.includes(savedNationality)
      ? [savedNationality, ...COUNTRY_NAMES]
      : COUNTRY_NAMES;

  function onSubmit(data: FormValues) {
    // Editing without changing anything: just close, no request
    if (guestToEdit && !formState.isDirty) return onCloseModal?.();

    const nationality = data.nationality || null;

    saveGuest(
      {
        id: guestToEdit?.id,
        guest: {
          fullName: data.fullName.trim(),
          email: data.email.trim(),
          nationalID: data.nationalID.trim() || null,
          nationality,

          // Unknown names keep the stored flag instead of wiping it
          countryFlag:
            getFlagUrl(nationality) ??
            (nationality === savedNationality
              ? (guestToEdit?.countryFlag ?? null)
              : null),
        },
      },
      { onSuccess: () => onCloseModal?.() },
    );
  }

  return (
    <Form $type="modal" onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Full name" error={errors.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          placeholder="e.g. Maria Schneider"
          disabled={isSaving}
          {...register('fullName', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          disabled={isSaving}
          {...register('email', {
            required: 'This field is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Please provide a valid email address',
            },
          })}
        />
      </FormRow>

      <FormRow label="National ID" error={errors.nationalID?.message}>
        <Input
          type="text"
          id="nationalID"
          placeholder="Passport or ID number (optional)"
          disabled={isSaving}
          {...register('nationalID')}
        />
      </FormRow>

      <FormRow label="Nationality">
        <Controller
          name="nationality"
          control={control}
          render={({ field }) => (
            <Select
              id="nationality"
              value={field.value}
              onChange={field.onChange}
              disabled={isSaving}
              options={[
                { value: '', label: 'Not specified' },
                ...countries.map((name) => ({ value: name, label: name })),
              ]}
            />
          )}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="button"
          onClick={onCloseModal}
          disabled={isSaving}
        >
          Cancel
        </Button>

        <Button disabled={isSaving}>
          {guestToEdit ? 'Save changes' : 'Add guest'}
        </Button>
      </FormRow>
    </Form>
  );
}
