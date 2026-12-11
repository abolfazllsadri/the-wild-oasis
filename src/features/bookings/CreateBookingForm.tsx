import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller, useForm } from 'react-hook-form';

import { useSettings } from '@/features/settings/useSettings';
import type { Booking } from '@/types';
import { Button } from '@/ui/button';
import Checkbox from '@/ui/Checkbox';
import FormRow from '@/ui/FormRow';
import { Input } from '@/ui/input';
import Select from '@/ui/Select';
import Spinner from '@/ui/Spinner';
import { Textarea } from '@/ui/textarea';
import { formatCurrency } from '@/utils/helpers';
import { StyledBookingForm, Summary } from './BookingForm.styles';
import {
  calcBookingPrice,
  countNights,
  parseDbDate,
  toDbDate,
} from './bookingUtils';
import { useBookingCabins } from './useBookingCabins';
import { useBookingGuests } from './useBookingGuests';
import { useSaveBooking } from './useSaveBooking';

interface FormValues {
  cabinId: string;
  guestId: string;
  startDate: Date | null;
  endDate: Date | null;
  numGuests: number;
  hasBreakfast: boolean;
  observations: string;
}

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

  const { register, handleSubmit, control, watch, getValues, formState } =
    useForm<FormValues>({
      defaultValues: {
        cabinId: String(booking?.cabinId ?? ''),
        guestId: String(booking?.guestId ?? ''),
        startDate: booking?.startDate ? parseDbDate(booking.startDate) : null,
        endDate: booking?.endDate ? parseDbDate(booking.endDate) : null,
        numGuests: booking?.numGuests ?? 1,
        hasBreakfast: booking?.hasBreakfast ?? false,
        observations: booking?.observations ?? '',
      },
    });

  const { errors } = formState;
  const values = watch();

  if (isLoadingCabins || isLoadingGuests || isLoadingSettings || !settings)
    return <Spinner />;

  const cabin = cabins.find((cabin) => cabin.id === Number(values.cabinId));
  const numNights =
    values.startDate && values.endDate
      ? countNights(values.startDate, values.endDate)
      : 0;
  const maxGuests = Math.min(
    cabin?.maxCapacity ?? Infinity,
    settings.maxGuestsPerBooking ?? Infinity,
  );

  const keepsStoredPrice =
    booking?.totalPrice != null &&
    booking.cabinId === Number(values.cabinId) &&
    booking.numNights === numNights &&
    booking.numGuests === Number(values.numGuests) &&
    booking.hasBreakfast === values.hasBreakfast;

  const price = keepsStoredPrice
    ? {
        cabinPrice: booking.cabinPrice,
        extrasPrice: booking.extrasPrice,
        totalPrice: booking.totalPrice,
      }
    : cabin && numNights > 0
      ? calcBookingPrice({
          numNights,
          numGuests: Number(values.numGuests),
          hasBreakfast: values.hasBreakfast,
          regularPrice: cabin.regularPrice ?? 0,
          discount: cabin.discount ?? 0,
          breakfastPrice: settings.breakfastPrice ?? 0,
        })
      : null;

  function validateEndDate(endDate: Date | null) {
    const { startDate } = getValues();
    if (!startDate || !endDate) return true;

    const nights = countNights(startDate, endDate);
    if (nights < 1) return 'End date must be after the start date';

    // Older bookings may break the current rules and must stay editable
    if (nights === booking?.numNights) return true;

    const min = settings?.minBookingLength ?? 1;
    const max = settings?.maxBookingLength ?? Infinity;
    if (nights < min) return `Minimum stay is ${min} nights`;
    if (nights > max) return `Maximum stay is ${max} nights`;
    return true;
  }

  function onSubmit(data: FormValues) {
    if (!data.startDate || !data.endDate || !price) return;

    saveBooking(
      {
        id: booking?.id,
        booking: {
          cabinId: Number(data.cabinId),
          guestId: Number(data.guestId),
          startDate: toDbDate(data.startDate),
          endDate: toDbDate(data.endDate),
          numNights,
          numGuests: Number(data.numGuests),
          hasBreakfast: data.hasBreakfast,
          observations: data.observations.trim(),
          ...price,
        },
      },
      { onSuccess: () => onCloseModal?.() },
    );
  }

  return (
    <StyledBookingForm $type="modal" onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Cabin" error={errors.cabinId?.message}>
        <Controller
          name="cabinId"
          control={control}
          rules={{ required: 'Please select a cabin' }}
          render={({ field }) => (
            <Select
              id="cabinId"
              value={field.value}
              onChange={field.onChange}
              disabled={isSaving}
              options={[
                { label: '-- Select a cabin --', value: '' },
                ...cabins.map((cabin) => ({
                  label: `${cabin.name} (${formatCurrency(cabin.regularPrice)})`,
                  value: String(cabin.id),
                })),
              ]}
            />
          )}
        />
      </FormRow>

      <FormRow label="Guest" error={errors.guestId?.message}>
        <Controller
          name="guestId"
          control={control}
          rules={{ required: 'Please select a guest' }}
          render={({ field }) => (
            <Select
              id="guestId"
              value={field.value}
              onChange={field.onChange}
              disabled={isSaving}
              options={[
                { label: '-- Select a guest --', value: '' },
                ...guests.map((guest) => ({
                  label: guest.fullName,
                  value: String(guest.id),
                })),
              ]}
            />
          )}
        />
      </FormRow>

      <FormRow label="Start date" error={errors.startDate?.message}>
        <Controller
          name="startDate"
          control={control}
          rules={{ required: 'Please select a start date' }}
          render={({ field }) => (
            <DatePicker
              id="startDate"
              customInput={<Input />}
              selected={field.value}
              onChange={(date: Date | null) => field.onChange(date)}
              minDate={booking ? undefined : new Date()}
              dateFormat="dd/MM/yyyy"
              autoComplete="off"
              disabled={isSaving}
            />
          )}
        />
      </FormRow>

      <FormRow label="End date" error={errors.endDate?.message}>
        <Controller
          name="endDate"
          control={control}
          rules={{
            required: 'Please select an end date',
            validate: validateEndDate,
          }}
          render={({ field }) => (
            <DatePicker
              id="endDate"
              customInput={<Input />}
              selected={field.value}
              onChange={(date: Date | null) => field.onChange(date)}
              minDate={values.startDate ?? undefined}
              dateFormat="dd/MM/yyyy"
              autoComplete="off"
              disabled={isSaving}
            />
          )}
        />
      </FormRow>

      <FormRow label="Number of guests" error={errors.numGuests?.message}>
        <Input
          type="number"
          id="numGuests"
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
          disabled={isSaving}
          {...register('observations')}
        />
      </FormRow>

      {price && (
        <Summary>
          <p>
            {numNights} {numNights === 1 ? 'night' : 'nights'} · Total:{' '}
            {formatCurrency(price.totalPrice)}
          </p>

          {booking?.isPaid && price.totalPrice !== booking.totalPrice && (
            <p>
              Already paid {formatCurrency(booking.totalPrice)}. Settle the
              difference with the guest.
            </p>
          )}
        </Summary>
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
