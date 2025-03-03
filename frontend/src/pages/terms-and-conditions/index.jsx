export const TermsAndConditions = () => {
    return (
        <footer className="bg-gray-800 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-between">
              <div className="w-full md:w-1/4 mb-6 md:mb-0">
                <h3 className="text-xl font-semibold mb-4">Lanka Travel Bee</h3>
                <p>Your trusted partner for Sri Lankan adventures.</p>
              </div>
              {/* Other footer content */}
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center">
              <p>© {new Date().getFullYear()} Lanka Travel Bee. All rights reserved.</p>
            </div>
          </div>
        </footer>
      );
  };


  export default TermsAndConditions;