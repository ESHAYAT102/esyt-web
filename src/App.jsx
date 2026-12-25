import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Body from "./components/Body";
import Footer from "./components/Footer";

export default function App() {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!notification?.copied) return;
    const timeout = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timeout);
  }, [notification]);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setNotification({ copied: true });
    } catch {
      setNotification({ copied: false, text });
    }
  };

  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <Banner copyToClipboard={copyToClipboard} />
      <Body copyToClipboard={copyToClipboard} />
      <Footer copyToClipboard={copyToClipboard} />
      <div className="pointer-events-none fixed inset-x-4 bottom-4 z-10 text-center sm:bottom-8">
        <div role="status">
          {notification && (
            <span className="inline-block rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-[#BFDBFE] shadow-lg sm:text-base">
              {notification.copied
                ? "Copied to clipboard!"
                : "Couldn’t copy automatically. Copy the command manually."}
            </span>
          )}
        </div>
        {notification && !notification.copied && (
          <div className="pointer-events-auto mx-auto mt-1 flex max-w-md gap-2 rounded-lg bg-slate-800 p-2 text-sm text-[#BFDBFE]">
            <input
              aria-label="Command to copy"
              className="code min-w-0 flex-1 rounded bg-slate-950 px-2"
              onFocus={(event) => event.currentTarget.select()}
              readOnly
              value={notification.text}
            />
            <button type="button" onClick={() => setNotification(null)}>Dismiss</button>
          </div>
        )}
      </div>
    </div>
  );
}
