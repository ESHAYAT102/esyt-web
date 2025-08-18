import { useState, useEffect } from "react";

export default function Footer() {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(false);

  return (
    <footer className="bg-slate-900 p-4 sm:p-6 md:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-0">
      <div>
        <p className="text-xl sm:text-2xl font-black">esyt</p>

        <button
          onClick={() => {
            navigator.clipboard.writeText("bun create esyt@latest");
            // First show the notification element but with invisible state
            setShowNotification(true);
            // Small delay before making it visible to ensure the fade-in animation works
            setTimeout(() => {
              setNotificationVisible(true);
            }, 10);

            // Set timer to hide after 3 seconds
            setTimeout(() => {
              setNotificationVisible(false);
              // Delay hiding the notification element until after animation completes
              setTimeout(() => setShowNotification(false), 300);
            }, 3000);
          }}
          className="code bg-slate-950 border border-[#1f354f] px-3 sm:px-4 py-2 rounded-lg mt-4 sm:mt-6 cursor-pointer text-sm sm:text-base hover:bg-slate-900 transition-colors duration-200"
        >
          bun create esyt@latest
        </button>

        {/* Notification component */}
        {showNotification && (
          <div
            className={`fixed bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 bg-[#BFDBFE20] backdrop-blur-md text-[#BFDBFE] py-2 sm:py-3 px-4 sm:px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 text-sm sm:text-base ${
              notificationVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Copied to clipboard!</span>
          </div>
        )}
      </div>
      <div className="text-start sm:text-end flex flex-col gap-2 sm:gap-3 font-bold text-sm sm:text-base">
        <a
          href="mailto:esyt@eshayat.com"
          className="hover:text-[#BFDBFE] transition-colors duration-200"
        >
          esyt@eshayat.com
        </a>
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <a className="underline" href="https://eshayat.com">
            Eshayat
          </a>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
