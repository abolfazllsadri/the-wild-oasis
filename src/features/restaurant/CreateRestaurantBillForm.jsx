import { useForm, Controller } from 'react-hook-form';

import { useRestaurantGuests } from './useRestaurantGuests';
import { useCreateRestaurantBill } from './useCreateRestaurantBill';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Select from '../../ui/Select';
import Input from '../../ui/Input';
import Spinner from '../../ui/Spinner';
import Button from '../../ui/Button';

function CreateRestaurantBillForm() {
  const { guests, isLoading } = useRestaurantGuests();
  const { createBill, isCreating } = useCreateRestaurantBill();

  const { handleSubmit, register, formState, reset, control } = useForm();
  const { errors } = formState;

  if (isLoading) return <Spinner />;

  const formattedData = [
    { label: '-- Select a guest --', value: '' },
    ...guests?.map((item) => {
      return {
        label: item.guests.fullName,
        value: item.id,
      };
    }),
  ];

  const items = [
    { label: '-- Select a restaurant item --', value: '' },
    { label: 'Launch', value: 'Launch' },
    { label: 'Dinner', value: 'Dinner' },
    { label: 'Drinks', value: 'Drinks' },
    { label: 'Room Service', value: 'Room Service' },
    { label: 'Other', value: 'Other' },
  ];

  function onSubmit(data) {
    createBill(data, { onSuccess: () => reset() });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Guest name" error={errors?.bookingId?.message}>
        <Controller
          name="bookingId"
          control={control}
          rules={{ required: 'Please select an guest' }}
          render={({ field }) => (
            <Select
              id="bookingId"
              value={field.value}
              onChange={field.onChange}
              options={formattedData}
              disabled={isCreating}
            />
          )}
        />
      </FormRow>

      <FormRow label="Item" error={errors?.item?.message}>
        <Controller
          name="item"
          control={control}
          rules={{ required: 'Please select an restaurant item' }}
          render={({ field }) => (
            <Select
              id="item"
              value={field.value}
              onChange={field.onChange}
              options={items}
              disabled={isCreating}
            />
          )}
        />
      </FormRow>

      <FormRow label="Amount" error={errors?.amount?.message}>
        <Input
          type="number"
          id="amount"
          inputMode="numeric"
          disabled={isCreating}
          {...register('amount', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="reset"
          onClick={() => reset()}
          disabled={isCreating}
        >
          Cancel
        </Button>

        <Button disabled={isCreating}>Add new charge</Button>
      </FormRow>
    </Form>
  );
}

export default CreateRestaurantBillForm;
