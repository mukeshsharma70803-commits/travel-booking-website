import React from 'react';
import {
  MapPin,
  Calendar,
  Users,
  ShieldCheck,
  Compass,
  Plane,
  Check
} from 'lucide-react';
import { Booking } from '../types/travel';

interface VoucherPdfTemplateProps {
  booking: Booking;
  qrDataUrl: string;
}

export const VoucherPdfTemplate: React.FC<VoucherPdfTemplateProps> = ({
  booking,
  qrDataUrl
}) => {
  const safeTitle = booking.destinationTitle || '-';
  const safeCity = booking.destinationCity || '-';
  const safeCountry = booking.destinationCountry || '-';
  const safeRef = booking.bookingReference || '-';
  const safeName = booking.userName || '-';
  const safeEmail = booking.userEmail || '-';
  const safePhone = booking.userPhone || '-';
  const safeDate = booking.travelDate || '-';
  const safeTime = booking.timeSlot || '-';
  const safeTravelers = booking.totalTravelers || 1;
  const safeAdults = booking.adults || 1;
  const safeChildren = booking.children || 0;
  const safeStatus = (booking.bookingStatus || 'confirmed').toUpperCase();
  const safeTotal = typeof booking.totalAmount === 'number' ? booking.totalAmount : 0;
  const safeBasePrice = typeof booking.basePrice === 'number' ? booking.basePrice : safeTotal;
  const safeDiscount = typeof booking.discount === 'number' ? booking.discount : 0;
  const safeTax = typeof booking.taxAndFees === 'number' ? booking.taxAndFees : Math.round(safeTotal * 0.05);
  const safePayStatus = (booking.paymentStatus || 'paid').toUpperCase();
  const safePayMethod = booking.paymentMethod || 'Online';
  const safeTxnId = booking.paymentTransactionId || '-';
  
  let safePayDate = '-';
  try {
    const rawDate = booking.paidAt || booking.createdAt;
    if (rawDate) {
      safePayDate = new Date(rawDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
  } catch {
    safePayDate = '-';
  }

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
      {/* Top Brand Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass style={{ width: '24px', height: '24px', color: '#ea580c' }} />
          <span style={{ fontSize: '18px', fontWeight: 900, letterSpacing: '0.05em', color: '#071a23' }}>
            LET'S TRAVEL
          </span>
          <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600, marginLeft: '6px' }}>
            • Custom Tours & Holidays
          </span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', color: '#64748b', fontWeight: 700, letterSpacing: '0.1em', display: 'block' }}>
            OFFICIAL TOUR VOUCHER
          </span>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 700, color: '#071a23' }}>
            DOC-VERIFIED
          </span>
        </div>
      </div>

      {/* Main Boarding Pass Card */}
      <div
        style={{
          border: '2px solid #071a23',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
        }}
      >
        {/* Dark Header */}
        <div
          style={{
            backgroundColor: '#071a23',
            color: '#ffffff',
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div>
            <span
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                fontFamily: 'monospace',
                letterSpacing: '0.15em',
                color: '#fb923c',
                display: 'block',
                fontWeight: 700,
                marginBottom: '4px'
              }}
            >
              TOUR PACKAGE & DESTINATION
            </span>
            <h1 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 6px 0', color: '#ffffff', lineHeight: 1.2 }}>
              {safeTitle}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#cbd5e1' }}>
              <MapPin style={{ width: '16px', height: '16px', color: '#fbbf24', flexShrink: 0 }} />
              <span>{safeCity}, {safeCountry}</span>
            </div>
          </div>

          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <span
              style={{
                fontSize: '10px',
                color: '#94a3b8',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                display: 'block',
                fontFamily: 'monospace',
                fontWeight: 700
              }}
            >
              BOOKING REFERENCE
            </span>
            <span
              style={{
                fontSize: '26px',
                fontFamily: 'monospace',
                fontWeight: 900,
                color: '#fbbf24',
                letterSpacing: '0.08em',
                display: 'block',
                marginTop: '2px'
              }}
            >
              {safeRef}
            </span>
          </div>
        </div>

        {/* Passenger & Itinerary Grid */}
        <div
          style={{
            padding: '24px 28px',
            backgroundColor: '#f8fafc',
            borderBottom: '2px dashed #cbd5e1',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px 24px',
            fontSize: '13px'
          }}
        >
          {/* Lead Traveller */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Lead Traveller (Contact)
            </span>
            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '15px', display: 'block' }}>
              {safeName}
            </span>
            <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '2px' }}>
              {safeEmail}
            </span>
            <span style={{ fontSize: '12px', color: '#ea580c', fontWeight: 600, display: 'block', marginTop: '2px' }}>
              {safePhone}
            </span>
          </div>

          {/* Travel Date */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Travel Date & Slot
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0f172a', fontWeight: 800, fontSize: '15px' }}>
              <Calendar style={{ width: '16px', height: '16px', color: '#ea580c', flexShrink: 0 }} />
              <span>{safeDate}</span>
            </div>
            <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '2px' }}>
              Departure Slot: {safeTime}
            </span>
          </div>

          {/* Party Size */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Party Size
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0f172a', fontWeight: 800, fontSize: '15px' }}>
              <Users style={{ width: '16px', height: '16px', color: '#ea580c', flexShrink: 0 }} />
              <span>{safeTravelers} Traveller(s)</span>
            </div>
            <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '2px' }}>
              {safeAdults} Adult(s) {safeChildren > 0 ? `• ${safeChildren} Child` : ''}
            </span>
          </div>

          {/* Status */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Booking Status
            </span>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 800,
                textTransform: 'uppercase',
                backgroundColor: '#dcfce7',
                color: '#166534',
                border: '1px solid #bbf7d0'
              }}
            >
              {safeStatus}
            </span>
          </div>

          {/* Payment Information */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Payment Information
            </span>
            <span style={{ fontWeight: 900, color: '#0f172a', fontSize: '17px', fontFamily: 'monospace', display: 'block' }}>
              ₹{safeTotal.toLocaleString('en-IN')}
            </span>
            <span style={{ fontSize: '11px', color: '#16a34a', fontWeight: 700, display: 'block', marginTop: '2px' }}>
              {safePayStatus} via {safePayMethod}
            </span>
            <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '2px' }}>
              Tax: ₹{safeTax.toLocaleString('en-IN')} {safeDiscount > 0 ? `• Disc: -₹${safeDiscount.toLocaleString('en-IN')}` : ''}
            </span>
          </div>

          {/* Transaction & Date */}
          <div>
            <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Transaction & Date
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: '11px', fontWeight: 700, color: '#334155', display: 'block', wordBreak: 'break-all' }}>
              {safeTxnId}
            </span>
            <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '3px' }}>
              Paid Date: {safePayDate}
            </span>
          </div>
        </div>

        {/* Transit & Included Facilities Info (if available) */}
        {(booking.transportMode || (booking.facilities && booking.facilities.length > 0)) && (
          <div
            style={{
              padding: '18px 28px',
              backgroundColor: '#fffaf5',
              borderBottom: '2px dashed #cbd5e1',
              fontSize: '12px'
            }}
          >
            {booking.transportMode && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: booking.facilities && booking.facilities.length > 0 ? '12px' : '0',
                  marginBottom: booking.facilities && booking.facilities.length > 0 ? '12px' : '0',
                  borderBottom: booking.facilities && booking.facilities.length > 0 ? '1px solid #ffedd5' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: '#0f172a' }}>
                  <Plane style={{ width: '16px', height: '16px', color: '#ea580c' }} />
                  <span>Transit: {booking.transportMode} ({booking.transportClass || 'Standard'})</span>
                </div>
                <div style={{ fontSize: '12px', color: '#475569' }}>
                  Departure Hub: <strong>{booking.departureCity || 'Default Hub'}</strong> ({booking.tripType || 'Round trip'})
                </div>
              </div>
            )}

            {booking.facilities && booking.facilities.length > 0 && (
              <div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.08em', color: '#64748b', display: 'block', marginBottom: '8px' }}>
                  Included Tour Facilities & Upgrades:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {booking.facilities.map((fac, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '11px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #fed7aa',
                        color: '#1e293b',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Check style={{ width: '12px', height: '12px', color: '#16a34a', strokeWidth: 3 }} />
                      <span>{fac}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dedicated Certified Tour Guide Card (Issue 3) */}
        <div
          style={{
            padding: '16px 28px',
            backgroundColor: booking.guideName ? '#f0fdf4' : '#f8fafc',
            borderBottom: '2px dashed #cbd5e1',
            fontSize: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.08em', color: booking.guideName ? '#15803d' : '#64748b' }}>
              {booking.guideName ? '✓ ASSIGNED CERTIFIED TOUR GUIDE' : 'TOUR GUIDE ALLOCATION'}
            </span>
            {booking.guideCharges ? (
              <span style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 700, color: '#15803d' }}>
                Guide Fee: ₹{booking.guideCharges.toLocaleString('en-IN')} (Included)
              </span>
            ) : null}
          </div>
          {booking.guideName ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <strong style={{ fontSize: '13px', color: '#0f172a' }}>{booking.guideName}</strong>
                <span style={{ color: '#475569', fontSize: '11px', marginLeft: '8px' }}>
                  • {booking.guideLocation || safeCity}
                </span>
                {booking.guideLanguages && booking.guideLanguages.length > 0 && (
                  <span style={{ color: '#64748b', fontSize: '11px', marginLeft: '6px' }}>
                    ({booking.guideLanguages.join(', ')})
                  </span>
                )}
              </div>
              <div style={{ fontSize: '11px', color: '#334155' }}>
                Meeting Hub: <strong>{booking.guideMeetingPoint || `Central Entrance of ${safeCity}`}</strong>
                {booking.guidePhone && (
                  <span style={{ marginLeft: '10px', color: '#00529b', fontWeight: 700 }}>
                    Tel: {booking.guidePhone}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <span style={{ fontSize: '11px', color: '#64748b', fontStyle: 'italic' }}>
              No dedicated personal guide selected • Self-guided tour itinerary
            </span>
          )}
        </div>

        {/* Bottom Section: QR Code & Verification */}
        <div
          style={{
            padding: '24px 28px',
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Real Scannable QR Code */}
            <div
              style={{
                padding: '8px',
                border: '2px solid #071a23',
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flexShrink: 0
              }}
            >
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Scannable QR"
                  style={{ width: '84px', height: '84px', display: 'block' }}
                />
              ) : (
                <div style={{ width: '84px', height: '84px', backgroundColor: '#f1f5f9' }} />
              )}
              <span
                style={{
                  fontSize: '9px',
                  fontFamily: 'monospace',
                  fontWeight: 900,
                  color: '#071a23',
                  letterSpacing: '0.08em',
                  marginTop: '4px'
                }}
              >
                LET'S TRAVEL
              </span>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 800, color: '#071a23' }}>
                <ShieldCheck style={{ width: '18px', height: '18px', color: '#16a34a' }} />
                <span>Verified Tour Voucher</span>
              </div>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0', lineHeight: 1.5, maxWidth: '340px' }}>
                Show this digital voucher or quote Reference <strong>{safeRef}</strong> to your tour manager and transport chauffeur at the departure terminal.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <span style={{ fontSize: '10px', textTransform: 'uppercase', color: '#94a3b8', fontWeight: 700, display: 'block', letterSpacing: '0.08em' }}>
              HELPLINE ASSIST
            </span>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#071a23', display: 'block', marginTop: '2px' }}>
              +91 1800-209-7711
            </span>
            <span style={{ fontSize: '11px', color: '#ea580c', fontWeight: 600, display: 'block', marginTop: '2px' }}>
              24/7 Priority Support
            </span>
          </div>
        </div>
      </div>

      {/* Footer Line */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p style={{ fontSize: '11px', color: '#64748b', margin: 0, fontWeight: 500 }}>
          LET'S TRAVEL — Custom Tours & Holidays • 24/7 Helpline: +91 1800-209-7711 • support@letstravel.co.in
        </p>
        <p style={{ fontSize: '10px', color: '#94a3b8', margin: '4px 0 0 0', fontFamily: 'monospace' }}>
          Registered with Department of Tourism • All charges in Indian Rupees (₹) inclusive of applicable taxes
        </p>
      </div>
    </div>
  );
};
