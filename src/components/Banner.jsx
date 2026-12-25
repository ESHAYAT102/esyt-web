import Hero from "./ui/Hero";
import BlurText from "./ui/BlurText";

export default function Banner({ copyToClipboard }) {
  return (
    <div className="w-full h-screen">
      <div className="absolute top-0 left-0 w-full h-screen -z-20">
        <Hero
          color={[0, 0.5, 0.5]}
          mouseReact={false}
          amplitude={0.1}
          speed={0.3}
        />
      </div>
      <div className="w-full h-screen flex flex-col text-center justify-center align-middle items-center px-4 sm:px-6">
        <BlurText
          text="The Best Way To Start A React Project"
          delay={100}
          animateBy="words"
          direction="top"
          className="max-w-200 text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#BFDBFE] font-black flex text-center justify-center align-middle items-center leading-tight"
        />
        <button
          onClick={() => copyToClipboard("bun create esyt@latest")}
          className="text-[#BFDBFE] code mt-8 sm:mt-10 md:mt-12 py-3 sm:py-4 px-4 sm:px-6 text-sm sm:text-base md:text-xl font-black flex gap-2 sm:gap-4 justify-center align-middle items-center rounded-xl sm:rounded-2xl bg-[#BFDBFE20] backdrop-blur-md cursor-pointer hover:bg-[#BFDBFE30] transition-colors duration-200"
        >
          <span className="hidden sm:inline">bun create esyt@latest</span>
          <span className="sm:hidden">bun create esyt@latest</span>
          <span>
            <svg
              viewBox="0 0 6.35 6.35"
              height="16"
              width="16"
              className="sm:h-5 sm:w-5"
            >
              <g>
                <path
                  fill="currentColor"
                  d="M2.43.265c-.3 0-.548.236-.573.53h-.328a.74.74 0 0 0-.735.734v3.822a.74.74 0 0 0 .735.734H4.82a.74.74 0 0 0 .735-.734V1.529a.74.74 0 0 0-.735-.735h-.328a.58.58 0 0 0-.573-.53zm0 .529h1.49c.032 0 .049.017.049.049v.431c0 .032-.017.049-.049.049H2.43c-.032 0-.05-.017-.05-.049V.843c0-.032.018-.05.05-.05zm-.901.53h.328c.026.292.274.528.573.528h1.49a.58.58 0 0 0 .573-.529h.328a.2.2 0 0 1 .206.206v3.822a.2.2 0 0 1-.206.205H1.53a.2.2 0 0 1-.206-.205V1.529a.2.2 0 0 1 .206-.206z"
                ></path>
              </g>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
