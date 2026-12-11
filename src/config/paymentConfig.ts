export interface UpiConfiguration {
  upiId: string;
  payeeName: string;
  businessName: string;
  fallbackQrImage: string;
}

export const UPI_CONFIG: UpiConfiguration = {
  upiId: 'hemantbadgujar495@okicici',
  payeeName: 'Hemant Badgujar',
  businessName: "Let's Travel",
  fallbackQrImage: '/assets/QR.jpeg'
};

/**
 * Builds the standard UPI deep-link URI
 * upi://pay?pa=<UPI_ID>&pn=<PAYEE_NAME>&am=<AMOUNT>&cu=INR&tn=<NOTE>
 */
export function buildUpiUri(amount: number, bookingReference: string): string {
  const cleanAmount = (Math.max(0, amount) || 0).toFixed(2);
  const encodedPayee = encodeURIComponent(UPI_CONFIG.payeeName);
  const encodedNote = encodeURIComponent(`LetsTravel-${bookingReference.trim() || 'Booking'}`);
  return `upi://pay?pa=${UPI_CONFIG.upiId}&pn=${encodedPayee}&am=${cleanAmount}&cu=INR&tn=${encodedNote}`;
}
