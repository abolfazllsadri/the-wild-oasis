import { parseDbDate } from '@/features/bookings/bookingUtils';
import type { getBooking } from '@/services/apiBookings';
import type { RestaurantBill } from '@/types';
import { calcRestaurantTotal, formatCurrency } from '@/utils/helpers';
import { format } from 'date-fns';
import jsPDF from 'jspdf';

type InvoiceBooking = Awaited<ReturnType<typeof getBooking>>;
type RGB = [number, number, number];

const GREEN: RGB = [21, 37, 26];
const CREAM: RGB = [242, 220, 174];
const TEXT: RGB = [31, 41, 55];
const MUTED: RGB = [107, 114, 128];
const LINE: RGB = [229, 231, 235];
const SOFT: RGB = [247, 245, 240];

// A4 in millimetres
const LEFT = 18;
const RIGHT = 192;
const BOTTOM = 270;

export function createInvoicePdf(
  booking: InvoiceBooking,
  bills: RestaurantBill[] = [],
) {
  const doc = new jsPDF();
  const { id, guests, cabins, startDate, endDate, numNights, numGuests } =
    booking;
  const cabinPrice = booking.cabinPrice ?? 0;
  const extrasPrice = booking.extrasPrice ?? 0;
  const total = cabinPrice + extrasPrice + calcRestaurantTotal(bills);
  let y = 0;

  function write(
    value: string,
    x: number,
    top: number,
    { size = 10, color = TEXT, bold = false, right = false } = {},
  ) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.text(value, x, top, { align: right ? 'right' : 'left' });
  }

  function fill(x: number, top: number, w: number, h: number, color: RGB) {
    doc.setFillColor(...color);
    doc.rect(x, top, w, h, 'F');
  }

  // jsPDF does not paginate by itself
  function ensureSpace(height: number) {
    if (y + height <= BOTTOM) return;
    doc.addPage();
    y = 20;
  }

  function section(title: string) {
    ensureSpace(24);
    fill(LEFT, y, RIGHT - LEFT, 9, SOFT);
    write(title, LEFT + 4, y + 6, { bold: true });
    write('Amount', RIGHT - 4, y + 6, { color: MUTED, right: true });
    y += 16;
  }

  function row(label: string, amount: number, detail = '') {
    ensureSpace(12);
    write(label, LEFT + 4, y);
    if (detail) write(detail, 90, y, { color: MUTED });
    write(formatCurrency(amount), RIGHT - 4, y, { right: true });
    doc.setDrawColor(...LINE);
    doc.line(LEFT, y + 3.5, RIGHT, y + 3.5);
    y += 10;
  }

  const date = (value: string | null) =>
    value ? format(parseDbDate(value), 'dd MMM yyyy') : '-';

  // Header band
  fill(0, 0, 210, 40, GREEN);
  doc.setFillColor(...CREAM);
  doc.triangle(18, 21, 26, 13, 34, 21, 'F');
  fill(20.5, 21, 11, 7, CREAM);
  write('The Wild Oasis', 40, 23, { size: 20, color: CREAM, bold: true });
  write('INVOICE', RIGHT, 18, {
    size: 18,
    color: CREAM,
    bold: true,
    right: true,
  });
  write(`#${id}  |  ${format(new Date(), 'dd MMM yyyy')}`, RIGHT, 26, {
    color: CREAM,
    right: true,
  });

  // Guest and stay, side by side
  write('BILLED TO', LEFT, 54, { size: 8, color: MUTED, bold: true });
  write(guests?.fullName ?? '-', LEFT, 61, { size: 12, bold: true });
  write(guests?.email ?? '', LEFT, 67, { color: MUTED });

  write('STAY', 115, 54, { size: 8, color: MUTED, bold: true });
  write(`Cabin ${cabins?.name ?? '-'}`, 115, 61, { size: 12, bold: true });
  write(`${date(startDate)} - ${date(endDate)}`, 115, 67, { color: MUTED });
  write(`${numNights} nights, ${numGuests} guests`, 115, 73, { color: MUTED });

  y = 84;
  section('Accommodation');
  row('Cabin', cabinPrice, `${numNights} nights`);
  if (extrasPrice) row('Breakfast', extrasPrice);

  if (bills.length) {
    y += 4;
    section('Restaurant');
    bills.forEach((bill) =>
      row(
        bill.item ?? 'Item',
        bill.amount ?? 0,
        format(new Date(bill.created_at), 'dd MMM'),
      ),
    );
  }

  // Total
  ensureSpace(40);
  y += 4;
  fill(110, y, RIGHT - 110, 16, GREEN);
  write('Total paid', 116, y + 10, { color: CREAM, bold: true });
  write(formatCurrency(total), RIGHT - 5, y + 10.5, {
    size: 15,
    color: CREAM,
    bold: true,
    right: true,
  });

  write('Thank you for staying with us!', LEFT, 285, { color: MUTED });

  doc.save(`invoice-${id}.pdf`);
}
