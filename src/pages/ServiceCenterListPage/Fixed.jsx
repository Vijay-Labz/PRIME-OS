import { Link } from "../../router.jsx";

const divData = [
  {"href1": "https://shop.primebook.in/products/primebook-3-max", "alt1": "Primebook 3 Max", "src1": "/site-assets/cc9859b47bbd753adb86.webp", "text1": "Primebook 3 Max"},
  {"href1": "https://shop.primebook.in/products/primebook-2-max-new-launch", "alt1": "Primebook 2 Max", "src1": "/site-assets/e694d57544fe83941289.webp", "text1": "Primebook 2 Max"},
  {"href1": "https://shop.primebook.in/products/primebook-2-pro-new-launch", "alt1": "Primebook 2 Pro", "src1": "/site-assets/2d2480f352a3f43514bc.webp", "text1": "Primebook 2 Pro"},
  {"href1": "https://shop.primebook.in/products/primebook-2-neo", "alt1": "Primebook 2 Neo", "src1": "/site-assets/5c75ff6fc8d128f760a1.webp", "text1": "Primebook 2 Neo"},
];

function Div({ href1, alt1, src1, text1 }) {
  return (
    <div>
      <a
        target="_blank"
        rel="noopener noreferrer"
        className="block border-x border-t border-prime-neon/30 rounded-xl p-1"
        href={href1}
      >
        <div
          className="flex items-center justify-between rounded-lg px-3 py-1 shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
          style={{"background": "linear-gradient(to right, rgba(183, 255, 0, 0.3) 0%, rgba(182, 255, 0, 0.29) 9%, rgba(180, 255, 0, 0.267) 22%, rgba(177, 255, 0, 0.227) 38%, rgba(173, 255, 0, 0.173) 55%, rgba(167, 255, 0, 0.1) 75%, rgba(161, 255, 0, 0.016) 96%, rgba(160, 255, 0, 0) 100%)"}}
        >
          <div className="flex items-center gap-3">
            <img
              alt={alt1}
              width="50"
              height="50"
              decoding="async"
              data-nimg="1"
              className="rounded-lg w-[50px] h-[50px] object-contain"
              src={src1}
              style={{"color": "transparent"}}
             />
            <span
              className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed text-prime-neon font-medium"
              style={{"fontFamily": "var(--font-display)"}}
            >
              {text1}
            </span>
          </div>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-arrow-right text-prime-neon"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </a>
    </div>
  );
}

const borderData = [
  {"href1": "/bulk-order", "text1": "Bulk Order", "text2": "For schools and businesses"},
  {"href1": "/blog", "text1": "Blog", "text2": "Explore articles"},
  {"href1": "/contact-us", "text1": "Contact Us", "text2": "Have a question?"},
  {"href1": "/faq", "text1": "FAQ", "text2": "Find quick answers"},
];

function Border({ href1, text1, text2 }) {
  return (
    <Link
      className=" border border-prime-neon/30 rounded-xl flex items-center justify-between px-4 py-3"
      href={href1}
    >
      <span
        className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed text-prime-neon font-medium"
        style={{"fontFamily": "var(--font-display)"}}
      >
        {text1}
      </span>
      <span
        className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed text-white/50"
        style={{"fontFamily": "var(--font-heading)"}}
      >
        {text2}
      </span>
    </Link>
  );
}

export default function Fixed() {
  return (
    <div
      className="fixed top-[65px] left-0 right-0 bottom-0 z-40 bg-gradient-to-b from-[#162200] to-black lg:hidden overflow-y-auto"
    >
      <div className="px-5 py-4 flex flex-col gap-2">
        {divData.map((item, index) => (
          <Div key={index} {...item} />
        ))}
      </div>
      <div className="px-5 py-4 flex flex-col gap-2">
        <Link
          className=" border border-prime-neon/30 rounded-xl flex items-center justify-between px-4 py-3"
          href="/primeos"
        >
          <span
            className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed text-prime-neon font-medium"
            style={{"fontFamily": "var(--font-display)"}}
          >
            PrimeOS
          </span>
          <span
            className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed text-white/50"
            style={{"fontFamily": "var(--font-heading)"}}
          >
            Learn about OS
          </span>
        </Link>
        <a
          className=" border border-prime-neon/30 rounded-xl flex items-center justify-between px-4 py-3"
          href="https://www.primebook.in/primetab"
        >
          <span
            className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed text-prime-neon font-medium"
            style={{"fontFamily": "var(--font-display)"}}
          >
            PrimeTAB
          </span>
          <span
            className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed text-white/50"
            style={{"fontFamily": "var(--font-heading)"}}
          >
            Meet the tablet
          </span>
        </a>
        {borderData.map((item, index) => (
          <Border key={index} {...item} />
        ))}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className=" border border-prime-neon/30 rounded-xl flex items-center justify-between px-4 py-3"
          href="https://forum.primebook.in/"
        >
          <span
            className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed text-prime-neon font-medium"
            style={{"fontFamily": "var(--font-display)"}}
          >
            Community
          </span>
          <span
            className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed text-white/50"
            style={{"fontFamily": "var(--font-heading)"}}
          >
            Join The Conversation
          </span>
        </a>
      </div>
    </div>
  );
}
