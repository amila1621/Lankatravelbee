import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Lanka Travel Bee',
  description: 'Read our terms and conditions for booking tour packages and travel services with Lanka Travel Bee.',
  alternates: { canonical: 'https://lankatravelbee.com/terms-conditions' },
};

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl text-lime-100">Lanka Travel Bee Booking Terms</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="prose prose-lg max-w-none">
            <h2>Booking Terms</h2>
            <p>
              By booking with Lanka Travel Bee, you agree to our terms and conditions. 
              All bookings are subject to availability and confirmation.
            </p>

            <h3>1. Booking and Payment</h3>
            <ul>
              <li>A deposit is required to confirm your booking</li>
              <li>Full payment is due 30 days before departure</li>
              <li>Prices are subject to change until full payment is received</li>
            </ul>

            <h3>2. Cancellation Policy</h3>
            <ul>
              <li>Cancellations more than 60 days before departure: 10% fee</li>
              <li>Cancellations 30-60 days before departure: 50% fee</li>
              <li>Cancellations less than 30 days before departure: 100% fee</li>
            </ul>

            <h3>3. Travel Insurance</h3>
            <p>
              We strongly recommend comprehensive travel insurance to protect your investment.
            </p>

            <h3>4. Liability</h3>
            <p>
              Lanka Travel Bee acts as an intermediary between clients and service providers. 
              We are not liable for services provided by third parties.
            </p>

            <h3>5. Force Majeure</h3>
            <p>
              We are not responsible for changes due to circumstances beyond our control 
              including weather, political situations, or natural disasters.
            </p>

            <div className="mt-8 p-4 bg-lime-50 border border-lime-200 rounded-lg">
              <p className="font-medium text-lime-800">
                For questions about our terms and conditions, please contact us at:
              </p>
              <p className="text-lime-700">
                Email: info@lankatravelbee.com<br />
                Phone: +94 70 325 4545
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}