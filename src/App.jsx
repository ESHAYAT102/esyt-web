import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Body from "./components/Body";
import Footer from "./components/Footer";

// Some browsers never settle the clipboard promise, so offer manual copying.
const COPY_TIMEOUT = 3000;

export default function App() {
  const [notification, setNotification] = useState(null);
  const latestCopy = useRef(0);
  const trigger = useRef(null);
  const manualCopy = useRef(null);

  useEffect(() => {
    if (!notification?.copied) return;
    const timeout = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timeout);
  }, [notification]);

  const showNotification = (next) => {
    // Don't lose keyboard focus when the manual copy panel closes.
    if (manualCopy.current?.contains(document.activeElement)) {
      trigger.current?.focus({ preventScroll: true });
    }
    setNotification(next);
  };

  const copyToClipboard = async (text) => {
    const id = ++latestCopy.current;
    const showResult = (copied) => {
      if (id === latestCopy.current) showNotification({ id, copied, text });
    };

    trigger.current = document.activeElement;
    showNotification(null);
    const timeout = setTimeout(() => showResult(false), COPY_TIMEOUT);
    try {
      await navigator.clipboard.writeText(text);
      showResult(true);
    } catch {
      showResult(false);
    } finally {
      clearTimeout(timeout);
    }
  };

  const dismiss = () => {
    latestCopy.current++;
    showNotification(null);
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
            <span key={notification.id} className="inline-block rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-[#BFDBFE] shadow-lg sm:text-base">
              {notification.copied
                ? "Copied to clipboard!"
                : "Couldn’t copy automatically. Copy the command manually."}
            </span>
          )}
        </div>
        {notification && !notification.copied && (
          <div key={notification.id} ref={manualCopy} className="pointer-events-auto mx-auto mt-1 flex max-w-md gap-2 rounded-lg bg-slate-800 p-2 text-sm text-[#BFDBFE]">
            <input
              autoFocus
              aria-label="Command to copy"
              className="code min-w-0 flex-1 rounded bg-slate-950 px-2"
              onFocus={(event) => event.currentTarget.select()}
              onMouseUp={(event) => event.preventDefault()}
              readOnly
              value={notification.text}
            />
            <button type="button" onClick={dismiss}>Dismiss</button>
          </div>
        )}
      </div>
    </div>
  );
}
