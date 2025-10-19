export const TermsAndConditions = () => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Terms and Conditions</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
            <p className="mb-4">
              Welcome to Lanka Travel Bee. These terms and conditions outline the rules and regulations for the use of our website.
              By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use
              Lanka Travel Bee's website if you do not accept all of the terms and conditions stated on this page.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">2. License to Use</h2>
            <p className="mb-4">
              Unless otherwise stated, Lanka Travel Bee and/or its licensors own the intellectual property rights for all material on this website.
              All intellectual property rights are reserved. You may view and/or print pages from the website for your own personal use
              subject to restrictions set in these terms and conditions.
            </p>
            <p className="mb-4">You must not:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Republish material from this website</li>
              <li>Sell, rent or sub-license material from this website</li>
              <li>Reproduce, duplicate or copy material from this website</li>
              <li>Redistribute content from Lanka Travel Bee (unless content is specifically made for redistribution)</li>
            </ul>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">3. Booking and Payments</h2>
            <p className="mb-4">
              All bookings made through our website are subject to availability and acceptance by Lanka Travel Bee. 
              A booking is not confirmed until you receive a confirmation email from us.
            </p>
            <p className="mb-4">
              Payment terms vary depending on the service booked. In general, a deposit of 30% is required to confirm your booking, 
              with the balance due 30 days before your travel date. For bookings made within 30 days of travel, full payment is required at the time of booking.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">4. Cancellations and Refunds</h2>
            <p className="mb-4">Our cancellation policy is as follows:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Cancellations made 30 days or more before travel: Full refund minus administrative fee</li>
              <li>Cancellations made 15-29 days before travel: 50% refund</li>
              <li>Cancellations made 0-14 days before travel: No refund</li>
            </ul>
            <p className="mb-4">
              In the event that Lanka Travel Bee has to cancel a booking due to unforeseen circumstances, you will be offered an 
              alternative date or a full refund.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">5. Travel Insurance</h2>
            <p className="mb-4">
              We strongly recommend that all clients purchase comprehensive travel insurance to cover cancellation, 
              medical expenses, personal belongings, and other travel-related risks. Lanka Travel Bee will not be liable for
              any losses that would have been covered by an appropriate travel insurance policy.
            </p>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">6. Limitation of Liability</h2>
            <p className="mb-4">
              Lanka Travel Bee will not be liable for any indirect, consequential or special loss or damage, loss of profits, 
              loss of business, business interruption, or loss of business opportunity. Our liability is limited to the cost of 
              the services purchased through us.
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">7. Contact Us</h2>
            <p>
              If you have any questions about these Terms and Conditions, please contact us at:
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

export default TermsAndConditions;