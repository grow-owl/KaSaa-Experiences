import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { siteConfig } from '../data/siteConfig';

export default function ReturnPolicyPage() {
  return (
    <div className="py-8 sm:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <SEOHead
        title="Return & Refund Policy"
        description="Return, cancellation, and refund policy for KaSaa Experiences workshop bookings and DIY kits."
        canonicalPath="/return-policy"
      />

      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#535953]">
          <Link to="/" className="hover:text-[#245449] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#242824] font-medium">Return & Refund Policy</span>
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#242824]">
          Return & Refund Policy
        </h1>
        <p className="text-xs text-[#535953]">Last updated: December 2026</p>
      </div>

      {/* Body content */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD0] space-y-6 text-sm text-[#535953] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">1. Studio Workshop & Session Bookings</h2>
          <p>
            If you need to reschedule your booked workshop slot, please inform us at least 24 hours before your session so we can move your booking to another available slot at no extra charge.
          </p>
          <p>
            Cancellations requested at least 24 hours prior to the scheduled session are eligible for a full refund. Cancellations made within 24 hours of the session or no-shows are not eligible for a refund, as studio materials and seating are reserved in advance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">2. DIY Kits & Physical Products</h2>
          <p>
            Returns or replacements for DIY kits are accepted only if you receive a damaged, defective, or incorrect item. Please share your order details along with clear photos or an unboxing video within 48 hours of delivery.
          </p>
          <p>
            Opened, used, or custom-made craft kits are not eligible for return.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">3. Refund Processing Timeline</h2>
          <p>
            Once your cancellation or return request is approved, the refund will be initiated to your original payment method (UPI, card, or net banking) via Razorpay and typically reflects within 5–7 business days.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">4. How to Request a Return or Refund</h2>
          <p>
            To request a cancellation, reschedule, or return, please contact our studio team with your booking or payment reference at {siteConfig.location.fullAddress}
            {siteConfig.contact.phone ? ` or on WhatsApp/call at ${siteConfig.contact.phone}` : ''}.
          </p>
        </section>
      </div>
    </div>
  );
}
