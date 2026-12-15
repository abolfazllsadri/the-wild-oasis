import { Controller, useForm } from 'react-hook-form';

import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import FormSkeleton from '@/ui/form/FormSkeleton';
import { Input } from '@/ui/form/Input';
import Select from '@/ui/form/Select';
import { Button } from '@/ui/primitives/Button';
import { useCreateRestaurantBill } from './useCreateRestaurantBill';
import { useRestaurantGuests } from './useRestaurantGuests';

const ITEMS = ['Lunch', 'Dinner', 'Drinks', 'Room Service', 'Other'];

interface FormValues {
  bookingId: string;
  item: string;
  amount: string;
}

const EMPTY: FormValues = { bookingId: '', item: '', amount: '' };

export default function CreateRestaurantBillForm() {
  const { guests = [], isLoading } = useRestaurantGuests();
  const { createBill, isCreating } = useCreateRestaurantBill();

  const { handleSubmit, register, formState, reset, control, watch } =
    useForm<FormValues>({ defaultValues: EMPTY });
  const { errors } = formState;

  const amountValue = Number(watch('amount'));

  if (isLoading) return <FormSkeleton rows={4} type="modal" />;
  if (!guests.length) return <p>No guests are checked in right now.</p>;

  function onSubmit({ bookingId, item, amount }: FormValues) {
    createBill(
      { bookingId: Number(bookingId), item, amount: Number(amount) },
      { onSuccess: () => reset() },
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Guest" error={errors.bookingId?.message}>
        <Controller
          name="bookingId"
          control={control}
          rules={{ required: 'Please select a guest' }}
          render={({ field }) => (
            <Select
              id="bookingId"
              value={field.value}
              onChange={field.onChange}
              disabled={isCreating}
              options={[
                { label: 'Select a guest', value: '' },
                ...guests.map((booking) => ({
                  label: `${booking.guests?.fullName} (cabin ${booking.cabins?.name})`,
                  value: String(booking.id),
                })),
              ]}
            />
          )}
        />
      </FormRow>

      <FormRow label="Item" error={errors.item?.message}>
        <Controller
          name="item"
          control={control}
          rules={{ required: 'Please select an item' }}
          render={({ field }) => (
            <Select
              id="item"
              value={field.value}
              onChange={field.onChange}
              disabled={isCreating}
              options={[
                { label: 'Select an item', value: '' },
                ...ITEMS.map((item) => ({ label: item, value: item })),
              ]}
            />
          )}
        />
      </FormRow>

      <FormRow
        error={errors.amount?.message}
        label={`Amount ($${!amountValue ? '' : amountValue})`}
      >
        <Input
          id="amount"
          type="number"
          step="0.01"
          inputMode="decimal"
          placeholder="e.g. 24.50"
          disabled={isCreating}
          {...register('amount', {
            required: 'This field is required',
            validate: (value) =>
              Number(value) > 0 || 'Amount must be greater than 0',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="button"
          onClick={() => reset()}
          disabled={isCreating}
        >
          Clear
        </Button>

        <Button disabled={isCreating}>Add charge</Button>
      </FormRow>
    </Form>
  );
}
