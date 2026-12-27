import { Controller, useForm, useWatch } from 'react-hook-form';

import { useSettings } from '@/features/settings/useSettings';
import type { Booking } from '@/types';
import Checkbox from '@/ui/form/Checkbox';
import FormRow from '@/ui/form/FormRow';
import { Input } from '@/ui/form/Input';
import { Textarea } from '@/ui/form/Textarea';
import { Button } from '@/ui/primitives/Button';
import { formatCurrency } from '@/utils/helpers';
import { StyledBookingForm } from './BookingForm.styles';
import type { BookingFormValues } from './bookingForm.types';
import { useBookingCabins } from './useBookingCabins';
import { useBookingGuests } from './useBookingGuests';
import { useSaveBooking } from './useSaveBooking';

import { toBookingPayload, toFormValues } from './bookingMapper';

import { getBookingQuote } from './bookingPricing';

import { DateField, SelectField } from '@/features/bookings/BookingFields';
import PriceSummary from '@/features/bookings/PriceSummary';
import FormSkeleton from '@/ui/form/FormSkeleton';
import { getMaxGuests, validateStay } from './bookingRules';

interface Props {
  bookingToEdit?: Booking;
  onCloseModal?: () => void;
}

export default function CreateBookingForm({
  bookingToEdit: booking,
  onCloseModal,
}: Props) {
  const { saveBooking, isSaving } = useSaveBooking();
  const { cabins = [], isLoading: isLoadingCabins } = useBookingCabins();
  const { guests = [], isLoading: isLoadingGuests } = useBookingGuests();
  const { settings, isLoading: isLoadingSettings } = useSettings();

  const { register, handleSubmit, control, getValues, formState } =
    useForm<BookingFormValues>({
      defaultValues: toFormValues(booking),
    });

  const { errors } = formState;
  const values = useWatch({ control }) as BookingFormValues;

  if (isLoadingCabins || isLoadingGuests || isLoadingSettings || !settings)
    return <FormSkeleton rows={7} type="modal" />;

  const cabin = cabins.find((cabin) => cabin.id === Number(values.cabinId));

  const maxGuests = getMaxGuests(cabin, settings);

  const { numNights, price } = getBookingQuote({
    booking,
    values,
    cabin,
    settings,
  });

  function onSubmit(data: BookingFormValues) {
    // Editing without changing anything: just close, no request
    if (booking && !formState.isDirty) return onCloseModal?.();

    const { startDate, endDate } = data;
    if (!startDate || !endDate || !price) return;

    saveBooking(
      {
        id: booking?.id,
        booking: toBookingPayload(
          { ...data, startDate, endDate },
          numNights,
          price,
        ),
      },
      { onSuccess: () => onCloseModal?.() },
    );
  }

  return (
    <StyledBookingForm $type="modal" onSubmit={handleSubmit(onSubmit)}>
      <SelectField
        control={control}
        name="cabinId"
        label="Cabin"
        placeholder="Select a cabin"
        requiredMessage="Please select a cabin"
        options={cabins.map((cabin) => ({
          label: `${cabin.name} (${formatCurrency(cabin.regularPrice)})`,
          value: String(cabin.id),
        }))}
        error={errors.cabinId?.message}
        disabled={isSaving}
      />

      <SelectField
        control={control}
        name="guestId"
        label="Guest"
        placeholder="Select a guest"
        requiredMessage="Please select a guest"
        options={guests.map((guest) => ({
          label: guest.fullName ?? '',
          value: String(guest.id),
        }))}
        error={errors.guestId?.message}
        disabled={isSaving}
      />

      <DateField
        control={control}
        name="startDate"
        label="Start date"
        requiredMessage="Please select a start date"
        minDate={booking ? undefined : new Date()}
        error={errors.startDate?.message}
        disabled={isSaving}
      />

      <DateField
        control={control}
        name="endDate"
        label="End date"
        requiredMessage="Please select an end date"
        validate={(endDate) =>
          validateStay({
            startDate: getValues('startDate'),
            endDate,
            settings,
            currentNights: booking?.numNights ?? undefined,
          })
        }
        minDate={values.startDate ?? undefined}
        error={errors.endDate?.message}
        disabled={isSaving}
      />

      <FormRow label="Number of guests" error={errors.numGuests?.message}>
        <Input
          type="number"
          id="numGuests"
          placeholder="e.g. 2"
          disabled={isSaving}
          {...register('numGuests', {
            required: 'This field is required',
            min: { value: 1, message: 'At least 1 guest' },
            validate: (value) =>
              Number(value) <= maxGuests || `Maximum is ${maxGuests} guests`,
          })}
        />
      </FormRow>

      <FormRow label="Breakfast">
        <Controller
          name="hasBreakfast"
          control={control}
          render={({ field }) => (
            <Checkbox
              id="hasBreakfast"
              checked={field.value}
              onChange={field.onChange}
              disabled={isSaving}
            >
              Include breakfast
            </Checkbox>
          )}
        />
      </FormRow>

      <FormRow label="Observations">
        <Textarea
          id="observations"
          placeholder="Allergies, late arrival, special requests (optional)"
          disabled={isSaving}
          {...register('observations')}
        />
      </FormRow>

      {price && (
        <PriceSummary price={price} numNights={numNights} booking={booking} />
      )}

      <FormRow>
        <Button
          type="button"
          $variation="secondary"
          onClick={onCloseModal}
          disabled={isSaving}
        >
          Cancel
        </Button>

        <Button disabled={isSaving}>
          {booking ? 'Save changes' : 'Add booking'}
        </Button>
      </FormRow>
    </StyledBookingForm>
  );
}
