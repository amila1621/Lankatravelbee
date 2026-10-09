import { Metadata } from 'next';
import { LegalLayout, LegalSection, LegalList } from '@/components/legal/LegalLayout';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Lanka Travel Bee',
  description: 'Read our terms and conditions for booking tour packages and travel services with Lanka Travel Bee.',
  alternates: { canonical: 'https://lankatravelbee.com/terms-conditions' },
};

const cancellationTiers = [
  { period: 'More than 60 days before departure', fee: '10%' },
  { period: '30–60 days before departure', fee: '50%' },
  { period: 'Less than 30 days before departure', fee: '100%' },
];

const sections = [
  { id: 'booking-payment', title: 'Booking and Payment' },
  { id: 'cancellation', title: 'Cancellation Policy' },
  { id: 'insurance', title: 'Travel Insurance' },
  { id: 'liability', title: 'Liability' },
  { id: 'force-majeure', title: 'Force Majeure' },
  { id: 'contact', title: 'Contact Us' },
];

export default function TermsConditionsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle="Lanka Travel Bee booking terms"
      sections={sections}
      intro={
        <p>
          By booking with Lanka Travel Bee, you agree to our terms and conditions. All bookings are subject to
          availability and confirmation.
        </p>
      }
    >
      <LegalSection number={1} id="booking-payment" title="Booking and Payment">
        <LegalList
          items={[
            'A deposit is required to confirm your booking',
            'Full payment is due 30 days before departure',
            'Prices are subject to change until full payment is received',
          ]}
        />
      </LegalSection>

      <LegalSection number={2} id="cancellation" title="Cancellation Policy">
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-medium">Cancellation made</th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {cancellationTiers.map((tier) => (
                <tr key={tier.period}>
                  <td className="px-4 py-3">{tier.period}</td>
                  <td className="px-4 py-3 text-right font-semibold text-primary">{tier.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection number={3} id="insurance" title="Travel Insurance">
        <p>We strongly recommend comprehensive travel insurance to protect your investment.</p>
      </LegalSection>

      <LegalSection number={4} id="liability" title="Liability">
        <p>
          Lanka Travel Bee acts as an intermediary between clients and service providers. We are not liable for services
          provided by third parties.
        </p>
      </LegalSection>

      <LegalSection number={5} id="force-majeure" title="Force Majeure">
        <p>
          We are not responsible for changes due to circumstances beyond our control including weather, political
          situations, or natural disasters.
        </p>
      </LegalSection>

      <LegalSection number={6} id="contact" title="Contact Us">
        <p>For questions about our terms and conditions, please contact us at:</p>
        <div className="rounded-lg bg-secondary/40 p-5 md:p-6">
          <p className="text-sm text-gray-700">
            Email:{' '}
            <a href="mailto:info@lankatravelbee.com" className="font-medium text-primary hover:underline">
              info@lankatravelbee.com
            </a>
            <br />
            Phone:{' '}
            <a href="tel:+94774087251" className="font-medium text-primary hover:underline">
              +94 77 408 7251
            </a>
          </p>
        </div>
      </LegalSection>
    </LegalLayout>
  );
}
