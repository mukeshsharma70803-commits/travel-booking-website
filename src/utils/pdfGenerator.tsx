import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import QRCode from 'qrcode';
import { Booking } from '../types/travel';
import { VoucherPdfTemplate } from '../components/VoucherPdfTemplate';
import { ReceiptPdfTemplate } from '../components/ReceiptPdfTemplate';

/**
 * Generates a high-resolution, scannable QR Code Data URL.
 */
export async function generateQrCodeDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 256,
      color: {
        dark: '#071a23',
        light: '#ffffff'
      }
    });
  } catch (err) {
    console.error('Failed to generate QR Code:', err);
    return '';
  }
}

/**
 * Helper to build verification link or string for a booking.
 */
export function getBookingVerificationUrl(booking: Booking): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://letstravel.co.in';
  const ref = booking.bookingReference || 'LT-BOOKING';
  return `${origin}/?verifyRef=${encodeURIComponent(ref)}&id=${encodeURIComponent(booking.id || '')}`;
}

/**
 * Wait for all images inside an element to finish loading.
 */
async function waitForImagesToLoad(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Don't hang if an image errors
      });
    })
  );
}

/**
 * Mounts a React component into a hidden off-screen A4 container,
 * rasterizes it via html2canvas, and generates a single-page A4 PDF via jsPDF.
 */
async function renderElementToA4Pdf(
  component: React.ReactElement,
  fileName: string
): Promise<void> {
  // Create off-screen container with fixed A4 width (794px at 96 DPI)
  const container = document.createElement('div');
  container.id = `pdf-export-container-${Date.now()}`;
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '794px';
  container.style.zIndex = '-9999';
  container.style.backgroundColor = '#ffffff';
  container.style.pointerEvents = 'none';
  container.style.overflow = 'visible';
  document.body.appendChild(container);

  const root = createRoot(container);

  try {
    // Synchronously commit the DOM tree
    flushSync(() => {
      root.render(component);
    });

    // Wait for fonts to be ready
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (fontErr) {
        console.warn('Font loading wait warning:', fontErr);
      }
    }

    // Wait for all images (such as QR codes) inside the container to load
    await waitForImagesToLoad(container);

    // Extra tick for layout & rendering stabilization
    await new Promise((resolve) => setTimeout(resolve, 150));

    // Target the first child element of the container
    const targetElement = (container.firstElementChild as HTMLElement) || container;

    // Capture using html2canvas with high scale for retina-sharp text and borders
    const canvas = await html2canvas(targetElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 794
    });

    // A4 dimensions in millimeters
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pageWidth = pdf.internal.pageSize.getWidth(); // 210 mm
    const pageHeight = pdf.internal.pageSize.getHeight(); // 297 mm

    // Modest page margins to preserve card design while guaranteeing single-page fit
    const margin = 8;
    const printableWidth = pageWidth - margin * 2; // 194 mm
    const printableHeight = pageHeight - margin * 2; // 281 mm

    const canvasAspect = canvas.height / canvas.width;
    let imgWidth = printableWidth;
    let imgHeight = imgWidth * canvasAspect;

    // If height exceeds printable A4 height, scale down proportionally so it fits on 1 page
    if (imgHeight > printableHeight) {
      imgHeight = printableHeight;
      imgWidth = imgHeight / canvasAspect;
    }

    // Center horizontally and vertically within printable boundary
    const xOffset = margin + (printableWidth - imgWidth) / 2;
    const yOffset = margin + (printableHeight - imgHeight) / 2;

    const imgData = canvas.toDataURL('image/jpeg', 0.96);
    pdf.addImage(imgData, 'JPEG', xOffset, yOffset, imgWidth, imgHeight);

    // Trigger direct one-click download without print dialog (with mobile fallback)
    try {
      pdf.save(fileName);
    } catch (saveErr) {
      console.warn('pdf.save failed, using fallback blob download:', saveErr);
      const blob = pdf.output('blob');
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    }
  } finally {
    // Unmount and remove DOM container
    try {
      root.unmount();
    } catch (unmountErr) {
      console.warn('Unmount warning:', unmountErr);
    }
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  }
}

/**
 * Downloads the official Let's Travel tour voucher as a single A4 PDF.
 * File name: LetsTravel-Voucher-LT-XXXXX.pdf
 */
export async function downloadVoucherPdf(booking: Booking): Promise<void> {
  const ref = booking.bookingReference || 'LT-VOUCHER';
  const qrUrl = getBookingVerificationUrl(booking);
  const qrDataUrl = await generateQrCodeDataUrl(qrUrl);

  // Filename format: LetsTravel-Voucher-LT-XXXXX.pdf
  const fileName = `LetsTravel-Voucher-${ref}.pdf`;

  await renderElementToA4Pdf(
    <VoucherPdfTemplate booking={booking} qrDataUrl={qrDataUrl} />,
    fileName
  );
}

/**
 * Downloads the official Let's Travel payment receipt as a single A4 PDF.
 * File name: LetsTravel-Receipt-LT-XXXXX.pdf
 */
export async function downloadReceiptPdf(booking: Booking): Promise<void> {
  const ref = booking.bookingReference || 'LT-RECEIPT';
  const qrUrl = getBookingVerificationUrl(booking);
  const qrDataUrl = await generateQrCodeDataUrl(qrUrl);

  // Filename format: LetsTravel-Receipt-LT-XXXXX.pdf
  const fileName = `LetsTravel-Receipt-${ref}.pdf`;

  await renderElementToA4Pdf(
    <ReceiptPdfTemplate booking={booking} qrDataUrl={qrDataUrl} />,
    fileName
  );
}
