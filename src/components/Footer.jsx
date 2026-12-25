export default function Footer({ copyToClipboard }) {
  return (
    <footer className="bg-slate-900 p-4 sm:p-6 md:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-0">
      <div>
        <p className="text-xl sm:text-2xl font-black">esyt</p>

        <button
          onClick={() => copyToClipboard("bun create esyt@latest")}
          className="code bg-slate-950 border border-[#1f354f] px-3 sm:px-4 py-2 rounded-lg mt-4 sm:mt-6 cursor-pointer text-sm sm:text-base hover:bg-slate-900 transition-colors duration-200"
        >
          bun create esyt@latest
        </button>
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
