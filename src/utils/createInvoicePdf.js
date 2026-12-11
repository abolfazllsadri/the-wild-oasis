import { format } from 'date-fns';
import jsPDF from 'jspdf';
import { calcRestaurantTotal, formatCurrency } from './helpers';

export function createInvoicePdf(booking, restaurantBills = []) {
  const doc = new jsPDF();
  const restaurantTotal = calcRestaurantTotal(restaurantBills);
  const {
    startDate,
    endDate,
    cabins,
    guests,
    cabinPrice,
    extrasPrice,
    id,
    numGuests,
  } = booking;

  const totalPrices = cabinPrice + extrasPrice + restaurantTotal;

  let y = 20;

  // Header
  doc.setFontSize(22);
  doc.text('The Wild Oasis', 20, y);

  y += 12;
  doc.setFontSize(14);
  doc.text(`Invoice #${id}`, 20, y);

  y += 8;
  doc.setFontSize(10);
  doc.text(`Issue Date: ${format(new Date(), 'dd MMM yyyy')}`, 20, y);

  y += 15;

  // Guest
  doc.setFontSize(13);
  doc.text('Guest Information', 20, y);

  y += 8;
  doc.setFontSize(10);
  doc.text(`Name: ${guests?.fullName}`, 20, y);

  y += 6;
  doc.text(`Email: ${guests?.email}`, 20, y);

  y += 15;

  // Stay
  doc.setFontSize(13);
  doc.text('Cabin Information', 20, y);

  y += 8;
  doc.setFontSize(10);
  doc.text(`Cabin: ${cabins?.name}`, 20, y);

  y += 6;
  doc.text(
    `Check In Date: ${format(new Date(startDate), 'dd MMM yyyy')}`,
    20,
    y,
  );

  y += 6;
  doc.text(
    `Check Out Date: ${format(new Date(endDate), 'dd MMM yyyy')}`,
    20,
    y,
  );

  y += 6;
  doc.text(`Number Of Guests: ${numGuests}`, 20, y);

  y += 15;

  // Charges
  doc.setFontSize(13);
  doc.text('Charges', 20, y);

  y += 8;

  doc.setFontSize(10);
  doc.text('Cabin Price', 20, y);
  doc.text(formatCurrency(cabinPrice), 150, y);

  y += 6;
  doc.text('Breakfast', 20, y);
  doc.text(formatCurrency(extrasPrice), 150, y);

  y += 10;

  // Restaurant
  if (restaurantBills.length) {
    doc.setFontSize(12);
    doc.text('Restaurant Charges', 20, y);

    y += 8;
    doc.setFontSize(10);
    restaurantBills.forEach((bill) => {
      // jsPDF does not paginate by itself
      if (y > 270) {
        doc.addPage();
        y = 20;
      }

      doc.text(bill.item, 25, y);
      doc.text(formatCurrency(bill.amount), 150, y);
      y += 6;
    });

    doc.line(20, y, 180, y);

    y += 8;
    doc.text('Restaurant Total', 25, y);
    doc.text(formatCurrency(restaurantTotal), 150, y);

    y += 12;
  }

  if (y > 260) {
    doc.addPage();
    y = 20;
  }

  // Total
  doc.line(20, y, 180, y);

  y += 10;
  doc.setFontSize(14);
  doc.text('Total', 20, y);
  doc.text(formatCurrency(totalPrices), 150, y);

  y += 10;
  doc.text('Thank you for staying with us!', 20, y);

  doc.save(`invoice-${id}.pdf`);
}
