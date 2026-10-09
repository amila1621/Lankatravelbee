export const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Privacy Policy</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
            <p className="mb-4">
              Welcome to Lanka Travel Bee. We respect your privacy and are committed to protecting your personal data. 
              This privacy policy will inform you about how we look after your personal data when you visit our website 
              and tell you about your privacy rights and how the law protects you.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">2. The Data We Collect</h2>
            <p className="mb-4">
              We may collect, use, store and transfer different kinds of personal data about you which we have grouped as follows:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li><span className="font-medium">Identity Data</span>: includes first name, last name, username or similar identifier.</li>
              <li><span className="font-medium">Contact Data</span>: includes email address and telephone numbers.</li>
              <li><span className="font-medium">Technical Data</span>: includes internet protocol (IP) address, browser type and version, time zone setting and location, operating system and platform.</li>
              <li><span className="font-medium">Usage Data</span>: includes information about how you use our website and services.</li>
            </ul>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">3. How We Use Your Data</h2>
            <p className="mb-4">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>To register you as a new customer.</li>
              <li>To process and deliver your orders.</li>
              <li>To manage our relationship with you.</li>
              <li>To improve our website, products/services, marketing or customer relationships.</li>
              <li>To recommend products or services that may be of interest to you.</li>
            </ul>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">4. Data Security</h2>
            <p className="mb-4">
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, 
              used or accessed in an unauthorized way, altered or disclosed.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">5. Your Legal Rights</h2>
            <p className="mb-4">Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Request access to your personal data.</li>
              <li>Request correction of your personal data.</li>
              <li>Request erasure of your personal data.</li>
              <li>Object to processing of your personal data.</li>
              <li>Request restriction of processing your personal data.</li>
              <li>Request transfer of your personal data.</li>
              <li>Right to withdraw consent.</li>
            </ul>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">6. Cookies</h2>
            <p className="mb-4">
              Our website uses cookies to distinguish you from other users of our website. This helps us to provide you with a good experience 
              when you browse our website and also allows us to improve our site.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">7. Contact Us</h2>
            <p>
              If you have any questions about this privacy policy or our privacy practices, please contact us at:
            </p>
            <div className="mt-4">
              <p className="font-medium">Lanka Travel Bee</p>
              <p>Email: info@lankatravelbee.com</p>
              <p>Phone: +94 77 408 7251</p>
            </div>
          </section>
        </div>
        
        <div className="text-center text-gray-600">
          <p>© {new Date().getFullYear()} Lanka Travel Bee. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;