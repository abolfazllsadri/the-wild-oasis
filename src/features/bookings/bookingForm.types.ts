/** Shape of the form's fields (selects hold strings, dates are Date objects). */
export interface BookingFormValues {
  cabinId: string;
  guestId: string;
  startDate: Date | null;
  endDate: Date | null;
  numGuests: number;
  hasBreakfast: boolean;
  observations: string;
}
