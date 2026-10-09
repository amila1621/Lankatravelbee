import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy - Lanka Travel Bee',
  description: 'Learn about how Lanka Travel Bee uses cookies to improve your browsing experience and provide personalized services.',
  alternates: { canonical: 'https://lankatravelbee.com/cookie-policy' },
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cookie Policy</h1>
          <p className="text-xl text-lime-100">How We Use Cookies</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="prose prose-lg max-w-none">
            <h2>What Are Cookies</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit our website. 
              They help us provide you with a better browsing experience.
            </p>

            <h3>Types of Cookies We Use</h3>
            
            <h4>Essential Cookies</h4>
            <p>
              These cookies are necessary for the website to function properly. They enable core functionality 
              such as security, network management, and accessibility.
            </p>

            <h4>Analytics Cookies</h4>
            <p>
              We use Google Analytics to understand how visitors use our website. This helps us improve 
              our services and user experience.
            </p>

            <h4>Marketing Cookies</h4>
            <p>
              These cookies track your browsing habits to enable us to show advertising which is more 
              likely to be of interest to you.
            </p>

            <h3>Managing Cookies</h3>
            <p>
              You can control and/or delete cookies as you wish. You can delete all cookies that are 
              already on your computer and you can set most browsers to prevent them from being placed.
            </p>

            <h3>Third-Party Cookies</h3>
            <p>
              Our website may contain links to other websites. We are not responsible for the privacy 
              practices or content of these third-party sites.
            </p>

            <h3>Contact Us</h3>
            <p>
              If you have any questions about our use of cookies, please contact us at 
              info@lankatravelbee.com
            </p>

            <div className="mt-8 p-4 bg-lime-50 border border-lime-200 rounded-lg">
              <p className="font-medium text-lime-800">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}