import { Metadata } from 'next';
import { LegalLayout, LegalSection, LegalList } from '@/components/legal/LegalLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy - Lanka Travel Bee',
  description: 'Learn how Lanka Travel Bee collects, uses, and protects your personal information when you use our travel services.',
  alternates: { canonical: 'https://lankatravelbee.com/privacy-policy' },
};

const sections = [
  { id: 'information-we-collect', title: 'Information We Collect' },
  { id: 'how-we-use', title: 'How We Use Your Information' },
  { id: 'information-sharing', title: 'Information Sharing' },
  { id: 'data-security', title: 'Data Security' },
  { id: 'your-rights', title: 'Your Rights' },
  { id: 'contact', title: 'Contact Us' },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" subtitle="Your privacy matters to us" sections={sections}>
      <LegalSection number={1} id="information-we-collect" title="Information We Collect">
        <p>
          We collect information you provide directly to us, such as when you create an account, make a booking, or
          contact us for support.
        </p>
        <p className="pt-1 font-medium text-accent">Personal information</p>
        <LegalList
          items={[
            'Name and contact information',
            'Payment and billing information',
            'Travel preferences and requirements',
            'Communication history with us',
          ]}
        />
      </LegalSection>

      <LegalSection number={2} id="how-we-use" title="How We Use Your Information">
        <p>We use the information we collect to:</p>
        <LegalList
          items={[
            'Process your bookings and provide travel services',
            'Communicate with you about your trips',
            'Improve our services and website',
            'Send you marketing communications (with your consent)',
          ]}
        />
      </LegalSection>

      <LegalSection number={3} id="information-sharing" title="Information Sharing">
        <p>
          We do not sell, trade, or otherwise transfer your personal information to third parties without your consent,
          except as described in this policy.
        </p>
        <p className="pt-1 font-medium text-accent">Service providers</p>
        <p>
          We may share your information with trusted service providers who assist us in operating our website and
          conducting our business.
        </p>
      </LegalSection>

      <LegalSection number={4} id="data-security" title="Data Security">
        <p>
          We implement appropriate security measures to protect your personal information against unauthorized access,
          alteration, disclosure, or destruction.
        </p>
      </LegalSection>

      <LegalSection number={5} id="your-rights" title="Your Rights">
        <p>You have the right to:</p>
        <LegalList
          items={[
            'Access your personal information',
            'Correct inaccurate information',
            'Request deletion of your information',
            'Opt out of marketing communications',
          ]}
        />
      </LegalSection>

      <LegalSection number={6} id="contact" title="Contact Us">
        <p>If you have questions about this privacy policy, please contact us at:</p>
        <div className="rounded-lg bg-secondary/40 p-5 md:p-6">
          <p className="font-semibold text-accent">Lanka Travel Bee Privacy Team</p>
          <p className="mt-2 text-sm text-gray-700">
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
          <address className="mt-3 text-sm not-italic text-gray-700">
            Lanka Travel Bee
            <br />
            No. 68/A, St. Mary&apos;s Road, Pallansena North,
            <br />
            Kochchikade, Negombo (11540)
            <br />
            Sri Lanka
          </address>
        </div>
      </LegalSection>
    </LegalLayout>
  );
}
