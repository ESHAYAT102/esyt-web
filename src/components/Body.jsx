export default function Body() {
  return (
    <div className="bg-slate-950 text-slate-200">
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] px-2">
          Install Only The Dependencies You Need, And Nothing More
        </h2>
        <p className="w-full max-w-2xl mx-auto mt-4 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl font-semibold text-[#93c5fd] px-2">
          Selectively install the dependencies you need and start coding right
          up!
        </p>
        <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-7 mt-6 sm:mt-8 md:mt-12 w-full max-w-3xl rounded-xl sm:rounded-2xl overflow-x-auto">
          <img src="install.png" />
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] px-2">
          Automatically Initialize A Git Repository
        </h2>
        <p className="code bg-slate-900 border border-[#1f354f] px-3 sm:px-4 py-2 rounded-lg mt-3 sm:mt-4 md:mt-6 w-fit mx-auto text-sm sm:text-base">
          git init
        </p>
        <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-7 mt-6 sm:mt-8 md:mt-12 w-full max-w-3xl rounded-xl sm:rounded-2xl overflow-x-auto">
          <img src="git.png" />
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] px-2">
          Automatically Run Intsallation Command
        </h2>
        <p className="code bg-slate-900 border border-[#1f354f] px-3 sm:px-4 py-2 rounded-lg mt-3 sm:mt-4 md:mt-6 w-fit mx-auto text-sm sm:text-base">
          bun i
        </p>
        <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-7 mt-6 sm:mt-8 md:mt-12 w-full max-w-3xl rounded-xl sm:rounded-2xl overflow-x-auto">
          <img src="bun_i.png" />
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] px-2">
          Automatically Start Development Server
        </h2>
        <p className="code bg-slate-900 border border-[#1f354f] px-3 sm:px-4 py-2 rounded-lg mt-3 sm:mt-4 md:mt-6 w-fit mx-auto text-sm sm:text-base">
          bun run dev
        </p>
        <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-7 mt-6 sm:mt-8 md:mt-12 w-full max-w-3xl rounded-xl sm:rounded-2xl overflow-x-auto">
          <img src="dev.png" />
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <h2 className="w-full max-w-2xl mx-auto text-xl sm:text-2xl md:text-3xl font-bold text-[#BFDBFE] px-2">
          Pros & Cons
        </h2>
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full max-w-3xl mt-6 sm:mt-8 md:mt-12">
          <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-10 rounded-xl sm:rounded-2xl flex-1">
            <p className="text-lg sm:text-xl">+</p>
            <ol className="code list-disc font-black text-start text-xs sm:text-sm md:text-base leading-relaxed text-[#BFDBFE] pl-4 md:pl-0">
              <li>Automated</li>
              <li>Supports Vite & Next</li>
              <li>Git repo initialization</li>
              <li>
                Multiple package manager support <br />
                (bun, npm, pnpm)
              </li>
              <li>
                Multi language support <br />
                (JavaScript & TypeScript)
              </li>
            </ol>
          </div>
          <div className="border-2 border-[#1f354f] bg-slate-900 py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-10 rounded-xl sm:rounded-2xl flex-1">
            <p className="text-lg sm:text-xl">-</p>
            <ol className="code list-disc font-black text-start text-xs sm:text-sm md:text-base leading-relaxed text-[#BFDBFE] pl-4 md:pl-0">
              <li>
                Supports limited packages <br />
                (mail us to request more)
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="my-8 sm:my-12 md:my-16 lg:my-32 flex flex-col text-center justify-center items-center px-4 sm:px-6">
        <div className="border-2 border-[#1f354f] bg-gradient-to-br from-[#172554] to-[#38456F] p-3 sm:p-4 md:p-10 mt-6 sm:mt-8 md:mt-12 w-full max-w-3xl rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-6 md:gap-10">
          <div className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1">
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              npm
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              npm create esyt@latest
            </p>
          </div>
          <div className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1">
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              bun
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              bun create esyt@latest
            </p>
          </div>
          <div className="p-2 bg-slate-900 border border-[#1f354f] rounded-xl sm:rounded-2xl flex-1">
            <p className="text-[#BFDBFE] bg-slate-800 px-2 sm:px-3 py-2 w-fit font-bold border border-[#1f354f] rounded-[8px] text-sm sm:text-base">
              pnpm
            </p>
            <p className="code mt-2 text-start text-[#BFDBFE] bg-slate-800 px-3 sm:px-4 md:px-7 py-2 sm:py-3 md:py-5 font-bold border border-[#1f354f] rounded-[8px] text-xs sm:text-sm md:text-base">
              pnpm create esyt@latest
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
