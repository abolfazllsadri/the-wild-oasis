import { getBooking } from '@/services/apiBookings';
import { getRestaurantBills } from '@/services/apiRestaurant';

/**
 * Reads fresh data so the PDF matches the database, and loads jsPDF only
 * when an invoice is actually requested.
 */
export async function downloadInvoice(bookingId: number) {
  const [booking, bills, { createInvoicePdf }] = await Promise.all([
    getBooking(bookingId),
    getRestaurantBills(bookingId),
    import('@/utils/createInvoicePdf'),
  ]);

  createInvoicePdf(booking, bills);
}
