import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Lanka Travel Bee',
  description: 'Learn how Lanka Travel Bee collects, uses, and protects your personal information when you use our travel services.',
  alternates: { canonical: 'https://lankatravelbee.com/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-lime-100">Your Privacy Matters to Us</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="prose prose-lg max-w-none">
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, 
              make a booking, or contact us for support.
            </p>

            <h3>Personal Information</h3>
            <ul>
              <li>Name and contact information</li>
              <li>Payment and billing information</li>
              <li>Travel preferences and requirements</li>
              <li>Communication history with us</li>
            </ul>

            <h3>How We Use Your Information</h3>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process your bookings and provide travel services</li>
              <li>Communicate with you about your trips</li>
              <li>Improve our services and website</li>
              <li>Send you marketing communications (with your consent)</li>
            </ul>

            <h3>Information Sharing</h3>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to third parties 
              without your consent, except as described in this policy.
            </p>

            <h3>Service Providers</h3>
            <p>
              We may share your information with trusted service providers who assist us in operating 
              our website and conducting our business.
            </p>

            <h3>Data Security</h3>
            <p>
              We implement appropriate security measures to protect your personal information against 
              unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h3>Your Rights</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt out of marketing communications</li>
            </ul>

            <h3>Contact Us</h3>
            <p>
              If you have questions about this privacy policy, please contact us at:
            </p>

            <div className="mt-8 p-4 bg-lime-50 border border-lime-200 rounded-lg">
              <p className="font-medium text-lime-800">
                Lanka Travel Bee Privacy Team
              </p>
              <p className="text-lime-700">
                Email: privacy@lankatravelbee.com<br />
                Phone: +94 70 325 4545<br />
                Address: Colombo, Sri Lanka
              </p>
              <p className="text-sm text-lime-600 mt-2">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}