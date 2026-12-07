import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { siteConfig } from '../data/siteConfig';

export default function PrivacyPolicyPage() {
  return (
    <div className="py-8 sm:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <SEOHead
        title="Privacy Policy"
        description="Privacy Policy for KaSaa Experiences. Learn how we collect, use, and protect your booking, order, and payment information."
        canonicalPath="/privacy-policy"
      />

      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#535953]">
          <Link to="/" className="hover:text-[#245449] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#242824] font-medium">Privacy Policy</span>
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#242824]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#535953]">Last updated: December 2026</p>
      </div>

      {/* Body content */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD0] space-y-6 text-sm text-[#535953] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">1. Information We Collect</h2>
          <p>
            When you book a workshop, request a celebration, order a DIY kit, or contact {siteConfig.businessName}, we collect only the basic details needed to serve you — such as your name, phone number, email address, booking date, and delivery address (for physical kits).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">2. Payments & Security</h2>
          <p>
            All online payments are processed securely through Razorpay. We do not collect or store your debit/credit card numbers, UPI PINs, or bank account credentials on our servers. Payment transactions are encrypted and handled directly by Razorpay in accordance with applicable security standards.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">3. How We Use Your Information</h2>
          <p>
            Your information is used strictly to confirm and manage your studio bookings, dispatch DIY kit orders, send booking or payment confirmations, and respond to your support queries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">4. Data Sharing</h2>
          <p>
            We do not sell, rent, or trade your personal information to third parties. Information is shared only with trusted service providers (such as payment gateways or delivery partners) strictly as required to complete your booking or order.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">5. Cookies</h2>
          <p>
            We use only essential browser functionality required for smooth website navigation and checkout. We do not use third-party advertising trackers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif font-bold text-xl text-[#242824]">6. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or your personal data, please contact us at {siteConfig.location.fullAddress}
            {siteConfig.contact.phone ? ` or call/WhatsApp us at ${siteConfig.contact.phone}` : ''}.
          </p>
        </section>
      </div>
    </div>
  );
}
