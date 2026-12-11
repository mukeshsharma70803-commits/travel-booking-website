import React from 'react';
import {
  Compass,
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  Plane,
  CreditCard,
  Phone,
  Mail,
  ShieldCheck
} from 'lucide-react';
import { Booking } from '../types/travel';

interface ReceiptPdfTemplateProps {
  booking: Booking;
  qrDataUrl: string;
}

export const ReceiptPdfTemplate: React.FC<ReceiptPdfTemplateProps> = ({
  booking,
  qrDataUrl
}) => {
  const safeRef = booking.bookingReference || '-';
  const safeReceiptNo = `RCPT-${safeRef}`;
  const safeTxnId = booking.paymentTransactionId || '-';
  const safeMethod = booking.paymentMethod || 'Online Payment';
  
  // Format payment date
  let paymentDateFormatted = '-';
  try {
    const rawDate = booking.paidAt || booking.createdAt;
    if (rawDate) {
      paymentDateFormatted = new Date(rawDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } else {
      paymentDateFormatted = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
  } catch {
    paymentDateFormatted = new Date().toLocaleDateString('en-IN');
  }

  const safeName = booking.userName || '-';
  const safeEmail = booking.userEmail || '-';
  const safePhone = booking.userPhone || '-';
  const safeTitle = booking.destinationTitle || '-';
  const safeCity = booking.destinationCity || '-';
  const safeCountry = booking.destinationCountry || '-';
  const safeDate = booking.travelDate || '-';
  const safeTime = booking.timeSlot || '-';
  const safeTravelers = booking.totalTravelers || 1;
  const safeAdults = booking.adults || 1;
  const safeChildren = booking.children || 0;

  const safeBasePrice = typeof booking.basePrice === 'number' ? booking.basePrice : 0;
  const safeTransportAmount = typeof booking.transportAmount === 'number' ? booking.transportAmount : 0;
  const safeFacilitiesAmount = typeof booking.facilitiesAmount === 'number' ? booking.facilitiesAmount : 0;
  const safeTax = typeof booking.taxAndFees === 'number' ? booking.taxAndFees : 0;
  const safeDiscount = typeof booking.discount === 'number' ? booking.discount : 0;
  const safeTotal = typeof booking.totalAmount === 'number' ? booking.totalAmount : 0;

  return (
    <div
      style={{
        width: '794px',
        minHeight: '1080px',
        boxSizing: 'border-box',
        backgroundColor: '#ffffff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        padding: '32px 36px',
        color: '#0f172a'
      }}
    >
      {/* Header Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          borderBottom: '2px solid #0f172a',
          paddingBottom: '20px',
          marginBottom: '20px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass style={{ width: '26px', height: '26px', color: '#ea580c' }} />
            <span style={{ fontSize: '20px', fontWeight: 900, letterSpacing: '0.05em', color: '#071a23' }}>
              LET'S TRAVEL
            </span>
          </div>
          <p style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, margin: '4px 0 0 0' }}>
            Custom Tours & Holidays • Pan-India & Global • Registered Travel Operator
          </p>
          <h1 style={{ fontSize: '18px', fontWeight: 800, color: '#071a23', margin: '8px 0 0 0' }}>
            Official Payment Receipt
          </h1>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'monospace', fontWeight: 700, color: '#64748b', display: 'block' }}>
            RECEIPT NUMBER
          </span>
          <span style={{ fontSize: '16px', fontFamily: 'monospace', fontWeight: 900, color: '#071a23', display: 'block', marginTop: '2px' }}>
            {safeReceiptNo}
          </span>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              marginTop: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '10px',
              fontWeight: 800,
              textTransform: 'uppercase',
              backgroundColor: '#dcfce7',
              color: '#166534',
              border: '1px solid #86efac'
            }}
          >
            <CheckCircle2 style={{ width: '12px', height: '12px', color: '#16a34a' }} />
            <span>PAID • SUCCESS</span>
          </div>
        </div>
      </div>

      {/* Key Metadata 2x2 Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          padding: '16px 20px',
          backgroundColor: '#f8fafc',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          marginBottom: '20px',
          fontSize: '12px'
        }}
      >
        <div>
          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
            Payment Date
          </span>
          <strong style={{ color: '#0f172a', fontSize: '13px', display: 'block', marginTop: '2px' }}>
            {paymentDateFormatted}
          </strong>
        </div>

        <div>
          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
            Booking Reference
          </span>
          <strong style={{ fontFamily: 'monospace', color: '#ea580c', fontSize: '14px', display: 'block', marginTop: '2px' }}>
            {safeRef}
          </strong>
        </div>

        <div>
          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
            Transaction ID
          </span>
          <strong style={{ fontFamily: 'monospace', color: '#334155', fontSize: '12px', display: 'block', marginTop: '2px', wordBreak: 'break-all' }}>
            {safeTxnId}
          </strong>
        </div>

        <div>
          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
            Payment Method
          </span>
          <strong style={{ color: '#0f172a', fontSize: '13px', display: 'block', marginTop: '2px' }}>
            {safeMethod}
          </strong>
        </div>
      </div>

      {/* Customer & Tour Package Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        {/* Customer Details */}
        <div style={{ padding: '16px 20px', borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: '#64748b', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>
            Customer Details
          </span>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
            {safeName}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569', marginBottom: '4px' }}>
            <Mail style={{ width: '14px', height: '14px', color: '#94a3b8' }} />
            <span>{safeEmail}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569' }}>
            <Phone style={{ width: '14px', height: '14px', color: '#94a3b8' }} />
            <span>{safePhone}</span>
          </div>
        </div>

        {/* Tour Package */}
        <div style={{ padding: '16px 20px', borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: '#64748b', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>
            Booked Tour Package
          </span>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
            {safeTitle}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569', marginBottom: '4px' }}>
            <MapPin style={{ width: '14px', height: '14px', color: '#ea580c' }} />
            <span>{safeCity}, {safeCountry}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569' }}>
            <Calendar style={{ width: '14px', height: '14px', color: '#ea580c' }} />
            <span>{safeDate} ({safeTime}) • {safeTravelers} Traveler(s)</span>
          </div>
        </div>
      </div>

      {/* Transit & Facilities Details (if present) */}
      {(booking.transportMode || (booking.facilities && booking.facilities.length > 0)) && (
        <div
          style={{
            padding: '14px 20px',
            borderRadius: '16px',
            backgroundColor: '#fffaf5',
            border: '1px solid #fed7aa',
            marginBottom: '20px',
            fontSize: '12px'
          }}
        >
          {booking.transportMode && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: booking.facilities && booking.facilities.length > 0 ? '8px' : '0' }}>
              <span style={{ color: '#0f172a', fontWeight: 700 }}>
                Transit Mode: <strong>{booking.transportMode}</strong> ({booking.transportClass || 'Standard'})
              </span>
              <span style={{ color: '#64748b' }}>
                Departure: <strong>{booking.departureCity || 'Default'}</strong> ({booking.tripType || 'Round trip'})
              </span>
            </div>
          )}
          {booking.facilities && booking.facilities.length > 0 && (
            <div>
              <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                Included Facilities & Upgrades:
              </span>
              <span style={{ color: '#334155', fontSize: '11px', lineHeight: 1.4 }}>
                {booking.facilities.join(' • ')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Itemised Price Table */}
      <div style={{ borderRadius: '16px', border: '1px solid #cbd5e1', overflow: 'hidden', marginBottom: '24px' }}>
        <div
          style={{
            backgroundColor: '#071a23',
            color: '#ffffff',
            padding: '10px 20px',
            fontSize: '11px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <span>Description / Line Item</span>
          <span>Amount (INR ₹)</span>
        </div>

        <div style={{ padding: '16px 20px', backgroundColor: '#ffffff', fontSize: '13px' }}>
          {/* Base Fare */}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <span style={{ color: '#334155' }}>
              Base Tour Package Fare ({safeTravelers} Traveler(s))
            </span>
            <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
              ₹{safeBasePrice.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Transport Fare */}
          {safeTransportAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: '#334155' }}>
                Dedicated Transit Fare ({booking.transportMode || 'Transit'})
              </span>
              <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
                +₹{safeTransportAmount.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Extra Facilities */}
          {safeFacilitiesAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: '#334155' }}>
                Selected Extra Facilities & Upgrades
              </span>
              <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
                +₹{safeFacilitiesAmount.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Tour Guide Allocation (Issue 3) */}
          {booking.guideName && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: '#334155' }}>
                Certified Tour Guide ({booking.guideName} • {booking.guideLocation || safeCity})
              </span>
              <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
                +₹{(booking.guideCharges || 2200).toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* GST Taxes */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
            <span style={{ color: '#64748b' }}>
              Applicable GST & Tourism Taxes (5%)
            </span>
            <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0f172a' }}>
              +₹{safeTax.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Discount if any */}
          {safeDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9', color: '#16a34a' }}>
              <span style={{ fontWeight: 700 }}>
                Promotional Discount {booking.promoCode ? `(${booking.promoCode})` : ''}
              </span>
              <span style={{ fontFamily: 'monospace', fontWeight: 800 }}>
                -₹{safeDiscount.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Total Paid */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '14px',
              marginTop: '4px'
            }}
          >
            <div>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: 800, color: '#64748b', display: 'block' }}>
                TOTAL AMOUNT PAID
              </span>
              <span style={{ fontSize: '11px', color: '#16a34a', fontWeight: 700 }}>
                Payment Status: Paid in Full
              </span>
            </div>
            <span style={{ fontSize: '24px', fontFamily: 'monospace', fontWeight: 900, color: '#071a23' }}>
              ₹{safeTotal.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: QR Verification & Authorized Sign-off */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          backgroundColor: '#f8fafc',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          gap: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {qrDataUrl && (
            <div
              style={{
                padding: '6px',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                backgroundColor: '#ffffff',
                flexShrink: 0
              }}
            >
              <img src={qrDataUrl} alt="Verify QR" style={{ width: '70px', height: '70px', display: 'block' }} />
            </div>
          )}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 800, color: '#071a23' }}>
              <ShieldCheck style={{ width: '16px', height: '16px', color: '#16a34a' }} />
              <span>Electronically Verified Receipt</span>
            </div>
            <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0 0 0', lineHeight: 1.4, maxWidth: '320px' }}>
              Scan QR to verify authentic booking payment records on Let's Travel billing servers. No physical signature required.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', color: '#94a3b8', fontWeight: 700, display: 'block' }}>
            ACCOUNTS & BILLING
          </span>
          <span style={{ fontSize: '13px', fontWeight: 800, color: '#071a23', display: 'block', marginTop: '2px' }}>
            Let's Travel Global Ltd.
          </span>
          <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '2px' }}>
            CIN: U63040DL2024PTC189201
          </span>
        </div>
      </div>

      {/* Footer Helpline */}
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <p style={{ fontSize: '11px', color: '#64748b', margin: 0, fontWeight: 500 }}>
          LET'S TRAVEL — Custom Tours & Holidays • 24/7 Helpline: +91 1800-209-7711 • billing@letstravel.co.in
        </p>
        <p style={{ fontSize: '10px', color: '#94a3b8', margin: '4px 0 0 0', fontFamily: 'monospace' }}>
          Thank you for choosing Let's Travel. Wishing you an unforgettable journey!
        </p>
      </div>
    </div>
  );
};
