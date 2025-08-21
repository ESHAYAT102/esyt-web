export default function Navbar() {
  return (
    <nav className="fixed top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 py-2 sm:py-4 px-3 sm:px-6 rounded-xl sm:rounded-2xl bg-[#BFDBFE20] backdrop-blur-md z-50">
      <div className="flex gap-3 sm:gap-5 justify-between align-middle items-center">
        <div>
          <a
            href="/"
            className="text-[#93c5fd] font-black text-xl sm:text-2xl md:text-3xl"
          >
            <img className="w-32" src="logo.png" />
          </a>
        </div>
        <div className="flex gap-3 sm:gap-5 align-middle items-center">
          <div className="hidden sm:block">
            <a
              href="https://www.producthunt.com/products/esyt?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-esyt"
              target="_blank"
            >
              <img
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1007625&theme=dark&t=1755727910914"
                alt="ESYT - The&#0032;Fastest&#0032;&#0038;&#0032;The&#0032;Cleanest&#0032;Way&#0032;To&#0032;Start&#0032;A&#0032;React&#0032;Project&#0046; | Product Hunt"
                className="h-10"
              />
            </a>
          </div>
          <div>
            <a target="_blank" href="https://github.com/ESHAYAT102/esyt">
              <svg
                className="w-6 h-7 sm:w-8 sm:h-9 md:w-10 md:h-12"
                width="200"
                height="196"
                viewBox="0 0 200 196"
                fill="none"
              >
                <path
                  d="M100.005 0.788635C44.7523 0.788635 3.71814e-05 45.5246 3.71814e-05 100.757C-0.0180701 121.744 6.57793 142.202 18.8515 159.229C31.1251 176.255 48.4525 188.984 68.3734 195.607C73.3737 196.477 75.2538 193.478 75.2538 190.849C75.2538 188.48 75.1238 180.612 75.1238 172.235C50.0025 176.863 43.5022 166.117 41.5021 160.488C40.372 157.609 35.5018 148.742 31.2516 146.363C27.7514 144.493 22.7512 139.865 31.1216 139.745C39.002 139.615 44.6223 146.993 46.5024 149.992C55.5028 165.107 69.8735 160.858 75.6238 158.239C76.5038 151.741 79.124 147.373 82.0041 144.873C59.753 142.374 36.5019 133.747 36.5019 95.5089C36.5019 84.6323 40.372 75.6451 46.7524 68.6473C45.7523 66.1481 42.2521 55.9013 47.7524 42.1556C47.7524 42.1556 56.1228 39.5265 75.2538 52.3924C83.3958 50.1396 91.8069 49.0062 100.255 49.0235C108.755 49.0235 117.256 50.1431 125.256 52.3924C144.387 39.3965 152.758 42.1556 152.758 42.1556C158.258 55.9013 154.758 66.1481 153.758 68.6473C160.128 75.6451 164.008 84.5123 164.008 95.5089C164.008 133.877 140.637 142.374 118.386 144.873C122.006 147.992 125.136 153.991 125.136 163.368C125.136 176.733 125.006 187.48 125.006 190.859C125.006 193.478 126.886 196.597 131.887 195.597C151.733 188.891 168.977 176.135 181.195 159.123C193.412 142.111 199.989 121.699 200 100.757C200 45.5246 155.248 0.788635 99.995 0.788635"
                  fill="#BFDBFE"
                />
              </svg>
            </a>
          </div>
          <div>
            <a target="_blank" href="https://www.npmjs.com/package/create-esyt">
              <svg
                className="w-6 h-7 sm:w-8 sm:h-9 md:w-10 md:h-12"
                width="200"
                height="200"
                viewBox="0 0 200 200"
                fill="none"
              >
                <path
                  d="M0 11.0339C0 5.03887 5.03887 0 11.0339 0H188.964C194.961 0 200 5.03887 200 11.0339V188.964C200 194.961 194.961 200 188.964 200H11.0339C5.03887 200 0 194.961 0 188.964V11.0339ZM37.0142 163.4H100.129L100.207 71.9472H130.665L130.587 163.476H161.122L161.2 41.489L39.2125 41.3328L39.0563 163.4H37.0142Z"
                  fill="#BFDBFE"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
