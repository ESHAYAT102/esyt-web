import { useState } from "react";

export default function Body() {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(false);

  const copyToClipboard = (text) => {
    try {
      navigator.clipboard?.writeText(text);
      setShowNotification(true);
      setTimeout(() => {
        setNotificationVisible(true);
      }, 10);
      setTimeout(() => {
        setNotificationVisible(false);
        setTimeout(() => setShowNotification(false), 300);
      }, 3000);
    } catch (err) { }
  };

  return (
    <div className="bg-slate-950 text-slate-200">
      <section className="my-20 flex flex-col text-center justify-center items-center">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] mb-10">
          All new terminal experience in v14
        </h2>
        <div className="w-fit">
          <img src="esyt.gif" alt="ESYT setup" className="max-w-4xl rounded-xl border-2 border-[#1f354f]" />
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col justify-center items-center px-4 sm:px-6 mx-auto">
        <div className="border-2 border-[#1f354f] bg-slate-900/50 py-3 sm:py-4 md:py-8 px-3 sm:px-4 md:px-10 rounded-xl sm:rounded-2xl max-w-4xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#BFDBFE]">Quick Docs</h2>
          <div
            className="p-2 my-6 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1 cursor-pointer"
            role="button"
            tabIndex={0}
            title="Click to copy"
            onClick={() => copyToClipboard("bun create esyt@latest -- -vite -js my-app -tailwindcss -react-router -dotenv -axios -i -code -no-git -dev")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyToClipboard("bun create esyt@latest -- -vite -js my-app -tailwindcss -react-router -dotenv -axios -i -code -no-git -dev");
              }
            }}
          >
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              bun
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              bun create esyt@latest -- -vite -js my-app -tailwindcss -react-router -dotenv -axios -i -code -no-git -dev
            </p>
          </div>
          <div className="text-sm sm:text-base text-[#93c5fd]">
            <strong>Common flags:</strong>
            <ul className="list-disc ml-5 mt-2">
              <li><code>-vite</code> / <code>-next</code> — choose framework (ESYT uses React only!)</li>
              <li><code>-js</code> / <code>-ts</code> — choose language</li>
              <li><code>my-app</code> — set project directory name</li>
              <li><code>--&lt;pkg&gt;</code> — install package (e.g. <code>--tailwindcss</code>)</li>
              <li><code>-i</code> — run the install command (bun/npm/pnpm i). Use '-no-i' to not automatically run the install command.</li>
              <li><code>-code</code> — which code editor to open the project with (code, zed, cursor, trae). You can use '-no-editor' or '-no-ide' to not open the project automatically after installation.</li>
              <li><code>-no-git</code> — initialization of a git repo (git init). It's set to no in this example (use no in the beginning of any command to set it to false)</li>
              <li><code>-dev</code> — start a dev server after installation. Use '-no-dev' to not automatically start the dev server after installation.</li>
              <li><code>-yes</code> — use -yes to set everything to default and true</li>
            </ul>
            <p className="mt-2">Note: when using <code>bun create</code>, add <code>--</code> to forward flags, e.g. <code>bun create esyt@latest -- -yes</code>.</p>
            <p className="mt-2">Run bun 'create esyt@latest -h' for more details.</p>
          </div>
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <div className="border-2 border-[#1f354f] bg-gradient-to-br from-[#172554] to-[#38456F] p-3 sm:p-4 md:p-10 mt-6 sm:mt-8 md:mt-12 w-full max-w-4xl rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-6 md:gap-10">
          <div
            className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1 cursor-pointer"
            role="button"
            tabIndex={0}
            title="Click to copy"
            onClick={() => copyToClipboard("bun create esyt@latest")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyToClipboard("bun create esyt@latest");
              }
            }}
          >
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              bun
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              bun create esyt@latest
            </p>
          </div>
          <div
            className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1 cursor-pointer"
            role="button"
            tabIndex={0}
            title="Click to copy"
            onClick={() => copyToClipboard("npm create esyt@latest")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyToClipboard("npm create esyt@latest");
              }
            }}
          >
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              npm
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              npm create esyt@latest
            </p>
          </div>
          <div
            className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1 cursor-pointer"
            role="button"
            tabIndex={0}
            title="Click to copy"
            onClick={() => copyToClipboard("pnpm create esyt@latest")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyToClipboard("pnpm create esyt@latest");
              }
            }}
          >
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              pnpm
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              pnpm create esyt@latest
            </p>
          </div>
        </div>
      </section>
      {showNotification && (
        <div
          className={`fixed bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 bg-[#BFDBFE20] backdrop-blur-md text-[#BFDBFE] py-2 sm:py-3 px-4 sm:px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 text-sm sm:text-base ${notificationVisible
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
  );
}
