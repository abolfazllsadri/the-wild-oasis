import { Controller, useForm } from 'react-hook-form';
import styled from 'styled-components';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format } from 'date-fns';

import { useCreateBooking } from './useCreateBooking';
import { useEditBooking } from './useEditBooking';
import { useBookingCabins } from './useBookingCabins';
import { useBookingGuests } from './useBookingGuests';
import { formatCurrency } from '../../utils/helpers';
import Button from '../../ui/Button';
import Checkbox from '../../ui/Checkbox';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Select from '../../ui/Select';
import Input from '../../ui/Input';
import Textarea from '../../ui/Textarea';
import SpinnerMini from '../../ui/SpinnerMini';

const BookingForm = styled(Form)`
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

function CreateBookingForm({ bookingToEdit = {}, onCloseModal }) {
  const { createBooking, isCreating } = useCreateBooking();
  const { editBooking, isEditing } = useEditBooking();
  const isWorking = isCreating || isEditing;

  const { id: editId, ...editValues } = bookingToEdit;
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState, control } = useForm({
    defaultValues: isEditSession ? editValues : { hasBreakfast: false },
  });
  const { errors } = formState;

  const { cabins = [], isLoading: isLoadingCabins } = useBookingCabins();
  const { guests = [], isLoading: isLoadingGuests } = useBookingGuests();

  const cabinsData = [
    { label: '-- Select a cabin --', value: '' },
    ...cabins.map((cabin) => {
      return {
        label: `${cabin.name} (${formatCurrency(cabin.price)})`,
        value: cabin.id,
      };
    }),
  ];

  const guestsData = [
    { label: '-- Select a guest --', value: '' },
    ...guests.map((guest) => {
      return {
        label: guest.fullName,
        value: guest.id,
      };
    }),
  ];

  function onSubmit(newBooking) {
    const newBookingData = {
      cabinId: newBooking.cabinId,
      guestId: newBooking.guestId,
      startDate: format(new Date(newBooking.startDate), 'yyyy-MM-dd HH:mm:ss'),
      endDate: format(new Date(newBooking.endDate), 'yyyy-MM-dd HH:mm:ss'),
      numGuests: newBooking.numGuests,
      hasBreakfast: newBooking.hasBreakfast,
      extrasPrice: newBooking.extrasPrice,
      observations: newBooking.observations,
    };

    if (isEditSession)
      editBooking(
        { newBookingData, id: editId },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    else
      createBooking(newBookingData, {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      });
  }

  return (
    <BookingForm type="modal" onSubmit={handleSubmit(onSubmit)}>
      {isLoadingCabins ? (
        <SpinnerMini />
      ) : (
        <FormRow label="Cabin name" error={errors?.cabinId?.message}>
          <Controller
            name="cabinId"
            control={control}
            rules={{ required: 'Please select an cabin' }}
            render={({ field }) => (
              <Select
                id="cabinId"
                value={field.value}
                onChange={field.onChange}
                options={cabinsData}
                disabled={isWorking}
              />
            )}
          />
        </FormRow>
      )}

      {isLoadingGuests ? (
        <SpinnerMini />
      ) : (
        <FormRow label="Guest name" error={errors?.guestId?.message}>
          <Controller
            name="guestId"
            control={control}
            rules={{ required: 'Please select an guest' }}
            render={({ field }) => (
              <Select
                id="guestId"
                value={field.value}
                onChange={field.onChange}
                options={guestsData}
                disabled={isWorking}
              />
            )}
          />
        </FormRow>
      )}

      <FormRow label="Start date" error={errors?.startDate?.message}>
        <Controller
          name="startDate"
          control={control}
          rules={{ required: 'Please select an startDate' }}
          render={({ field }) => (
            <DatePicker
              id="startDate"
              customInput={<Input />}
              onChange={field.onChange}
              selected={field.value}
              dateFormat="dd/MM/yyyy"
              disabled={isWorking}
            />
          )}
        />
      </FormRow>

      <FormRow label="End date" error={errors?.endDate?.message}>
        <Controller
          name="endDate"
          control={control}
          rules={{ required: 'Please select an endDate' }}
          render={({ field }) => (
            <DatePicker
              id="endDate"
              customInput={<Input />}
              onChange={field.onChange}
              selected={field.value}
              dateFormat="dd/MM/yyyy"
              disabled={isWorking}
            />
          )}
        />
      </FormRow>

      <FormRow label="Number of guests" error={errors?.numGuests?.message}>
        <Input
          type="number"
          id="numGuests"
          min="1"
          disabled={isWorking}
          {...register('numGuests', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Include Breakfast" error={errors?.hasBreakfast?.message}>
        <Controller
          name="hasBreakfast"
          control={control}
          render={({ field }) => (
            <Checkbox
              id="hasBreakfast"
              checked={field.value}
              onChange={field.onChange}
              disabled={isWorking}
            />
          )}
        />
      </FormRow>

      <FormRow label="Extras price" error={errors?.extrasPrice?.message}>
        <Input
          type="number"
          id="extrasPrice"
          disabled={isWorking}
          {...register('extrasPrice', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Observations" error={errors?.observations?.message}>
        <Textarea id="observations" defaultValue="" disabled={isWorking} />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="reset"
          onClick={() => {
            reset();
            onCloseModal?.();
          }}
          disabled={isWorking}
        >
          Cancel
        </Button>

        <Button disabled={isWorking}>
          {isEditSession ? 'Edit Booking' : 'Add booking'}
        </Button>
      </FormRow>
    </BookingForm>
  );
}

export default CreateBookingForm;
