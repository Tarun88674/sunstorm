import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

/**
 * Generate a premium SUNSTORM ticket PDF and trigger download.
 * Generates one page per ticket in the booking.
 */
export async function generateTicketPdf({
  orderId,
  customerName,
  email,
  phone,
  ticketType,
  quantity,
  subtotal,
  platformFee,
  total,
  eventDate,
  eventVenue,
  tickets, // Array of { ticketNumber, qrCodeUrl }
}) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const goldR = 244, goldG = 211, goldB = 94;

  for (let i = 0; i < tickets.length; i++) {
    const ticket = tickets[i];
    
    if (i > 0) {
      doc.addPage();
    }

    // ── Background ──
    doc.setFillColor(15, 15, 20);
    doc.rect(0, 0, W, H, 'F');

    // ── Gold accent bar at top ──
    doc.setFillColor(goldR, goldG, goldB);
    doc.rect(0, 0, W, 4, 'F');

    // ── Header ──
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(32);
    doc.setTextColor(goldR, goldG, goldB);
    doc.text('SUNSTORM', W / 2, 28, { align: 'center' });

    doc.setFontSize(10);
    doc.setTextColor(180, 180, 180);
    doc.text('Lights . Beats . Memories', W / 2, 36, { align: 'center' });

    // ── Ticket Type Badge ──
    const badgeY = 48;
    const badgeText = `${ticketType.toUpperCase()} TICKET`;
    doc.setFontSize(11);
    const badgeW = doc.getTextWidth(badgeText) + 16;
    doc.setFillColor(goldR, goldG, goldB);
    doc.roundedRect((W - badgeW) / 2, badgeY - 5, badgeW, 10, 3, 3, 'F');
    doc.setTextColor(15, 15, 20);
    doc.setFont('helvetica', 'bold');
    doc.text(badgeText, W / 2, badgeY + 2, { align: 'center' });

    // ── Divider ──
    const divY = 62;
    doc.setDrawColor(goldR, goldG, goldB);
    doc.setLineWidth(0.3);
    doc.line(25, divY, W - 25, divY);

    // ── Booking Details Section ──
    let y = 72;
    const leftX = 25;
    const rightX = W / 2 + 10;

    function label(text, x, yPos) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(140, 140, 140);
      doc.text(text, x, yPos);
    }

    function value(text, x, yPos) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text(text, x, yPos);
    }

    // Row 1
    label('TICKET NUMBER', leftX, y);
    value(ticket.ticketNumber, leftX, y + 6);
    label('ORDER ID', rightX, y);
    value(orderId, rightX, y + 6);

    // Row 2
    y += 18;
    label('CUSTOMER NAME', leftX, y);
    value(customerName, leftX, y + 6);
    label('EMAIL', rightX, y);
    value(email, rightX, y + 6);

    // Row 3
    y += 18;
    label('PHONE', leftX, y);
    value(phone, leftX, y + 6);
    label('TICKET TYPE', rightX, y);
    value(ticketType, rightX, y + 6);

    // Row 4
    y += 18;
    label('EVENT DATE', leftX, y);
    value(eventDate, leftX, y + 6);
    label('VENUE', rightX, y);
    value('Genesis Retreat Resort, NH4 Davangere', rightX, y + 6);

    // ── Divider ──
    y += 16;
    doc.setDrawColor(goldR, goldG, goldB);
    doc.setLineWidth(0.3);
    doc.line(25, y, W - 25, y);

    // ── Price Breakdown ──
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(goldR, goldG, goldB);
    doc.text('PAYMENT SUMMARY', leftX, y);

    y += 10;
    const fmt = n => `₹${Number(n).toLocaleString('en-IN')}`;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(200, 200, 200);
    doc.text(`Subtotal (${quantity} × ${fmt(subtotal / quantity)})`, leftX, y);
    doc.text(fmt(subtotal), W - 25, y, { align: 'right' });

    y += 7;
    doc.text('Platform Fee (2%)', leftX, y);
    doc.text(fmt(platformFee), W - 25, y, { align: 'right' });

    y += 4;
    doc.setDrawColor(80, 80, 80);
    doc.setLineWidth(0.2);
    doc.line(leftX, y, W - 25, y);

    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(goldR, goldG, goldB);
    doc.text('TOTAL PAID', leftX, y);
    doc.text(fmt(total), W - 25, y, { align: 'right' });

    // ── QR Code ──
    y += 16;
    doc.setDrawColor(goldR, goldG, goldB);
    doc.setLineWidth(0.3);
    doc.line(25, y, W - 25, y);

    const qrData = JSON.stringify({
      ticket: ticket?.ticketNumber || `PENDING-${orderId.slice(-6)}`
    });
    try {
      const qrDataUrl = await QRCode.toDataURL(qrData, {
        width: 150,
        margin: 1,
        color: { dark: '#f4d35e', light: '#0f0f14' },
      });
      const qrSize = 55; // Slightly larger for better scannability
      y += 8; // Add margin below the line before the QR code starts
      doc.addImage(qrDataUrl, 'PNG', (W - qrSize) / 2, y, qrSize, qrSize);
      y += qrSize + 8; // Add margin after the QR code before the text
    } catch {
      y += 8;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(140, 140, 140);
    doc.text(`Show this QR code at the entrance for check-in (${i + 1}/${tickets.length})`, W / 2, y, { align: 'center' });

    // ── Footer ──
    const footY = H - 15;
    doc.setDrawColor(goldR, goldG, goldB);
    doc.setLineWidth(0.3);
    doc.line(25, footY - 8, W - 25, footY - 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(100, 100, 100);
    doc.text('This is a computer-generated ticket. No signature required.', W / 2, footY - 2, { align: 'center' });
    doc.text(`Generated on ${new Date().toLocaleString('en-IN')}`, W / 2, footY + 3, { align: 'center' });

    // ── Gold accent bar at bottom ──
    doc.setFillColor(goldR, goldG, goldB);
    doc.rect(0, H - 4, W, 4, 'F');
  }

  // ── Trigger download ──
  const fileName = `SUNSTORM_${ticketType}_Tickets.pdf`;
  doc.save(fileName);
}
