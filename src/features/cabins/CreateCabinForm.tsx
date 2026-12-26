import { useForm } from 'react-hook-form';

import type { Cabin } from '@/types';
import FileInput from '@/ui/form/FileInput';
import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import { Textarea } from '@/ui/form/Textarea';
import { Button } from '@/ui/primitives/Button';
import { toCabinInput, toFormValues, type CabinFormValues } from './cabinForm';
import { useSaveCabin } from './useSaveCabin';

const REQUIRED = 'This field is required';

interface Props {
  cabinToEdit?: Cabin;
  onCloseModal?: () => void;
}

export default function CreateCabinForm({ cabinToEdit, onCloseModal }: Props) {
  const { saveCabin, isSaving } = useSaveCabin();
  const isEditSession = Boolean(cabinToEdit);

  const { register, handleSubmit, getValues, formState } =
    useForm<CabinFormValues>({
      defaultValues: toFormValues(cabinToEdit),
    });

  const { errors } = formState;

  function onSubmit(data: CabinFormValues) {
    // Editing without changing anything: just close, no request
    if (isEditSession && !formState.isDirty) return onCloseModal?.();

    saveCabin(
      {
        id: cabinToEdit?.id,
        cabin: toCabinInput(data),
      },
      { onSuccess: () => onCloseModal?.() },
    );
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      $type={onCloseModal ? 'modal' : 'regular'}
    >
      <FormRow label="Cabin name" error={errors.name?.message}>
        <Input
          id="name"
          type="text"
          disabled={isSaving}
          placeholder="e.g. 001 or Pine Lodge"
          {...register('name', { required: REQUIRED })}
        />
      </FormRow>

      <FormRow label="Maximum capacity" error={errors.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          placeholder="e.g. 4"
          disabled={isSaving}
          {...register('maxCapacity', {
            valueAsNumber: true,
            required: REQUIRED,
            min: {
              value: 1,
              message: 'Capacity should be at least 1',
            },
          })}
        />
      </FormRow>

      <FormRow label="Regular price" error={errors.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          placeholder="e.g. 250"
          disabled={isSaving}
          {...register('regularPrice', {
            valueAsNumber: true,
            required: REQUIRED,
            min: {
              value: 1,
              message: 'Price should be at least 1',
            },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors.discount?.message}>
        <Input
          type="number"
          id="discount"
          placeholder="0 for no discount"
          disabled={isSaving}
          {...register('discount', {
            valueAsNumber: true,
            required: REQUIRED,
            min: {
              value: 0,
              message: 'Discount cannot be negative',
            },
            validate: (discount) =>
              Number.isNaN(getValues('regularPrice')) ||
              discount < getValues('regularPrice') ||
              'Discount should be less than regular price',
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        error={errors.description?.message}
      >
        <Textarea
          id="description"
          placeholder="Shown on the guest website: views, layout, what makes this cabin special"
          disabled={isSaving}
          {...register('description', { required: REQUIRED })}
        />
      </FormRow>

      <FormRow label="Cabin photo" error={errors.image?.message}>
        <FileInput
          id="image"
          accept="image/*"
          disabled={isSaving}
          {...register('image', {
            required: isEditSession ? false : 'Please choose a photo',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
          disabled={isSaving}
        >
          Cancel
        </Button>

        <Button disabled={isSaving}>
          {isEditSession ? 'Edit cabin' : 'Create new cabin'}
        </Button>
      </FormRow>
    </Form>
  );
}
