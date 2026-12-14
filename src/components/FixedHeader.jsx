import { Link } from "../router.jsx";

export default function FixedHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-sm">
      <nav
        className={"flex items-center justify-between gap-2 px-5 py-4 lg:px-10 xl:px-16 max-[360px]:px-3 max-[360px]:[&_.font-prime-wordmark]:text-[15px] max-[319px]:gap-1 max-[319px]:px-2 max-[319px]:[&_.font-prime-wordmark]:text-[12px] max-[319px]:[&_img]:h-7 max-[319px]:[&_img]:w-7 [@media(max-width:259px)]:px-1.5 [@media(max-width:259px)]:[&_.font-prime-wordmark]:text-[10px] [@media(max-width:259px)]:[&_img]:h-6 [@media(max-width:259px)]:[&_img]:w-6 [@media(max-width:229px)]:[&_.font-prime-wordmark]:hidden"}
      >
        <Link className="flex items-center gap-2" href="/">
          <img
            alt="Primebook"
            width="36"
            height="36"
            decoding="async"
            data-nimg="1"
            className="h-9 w-9"
            style={{"color": "transparent"}}
            src="/site-assets/d0868d29e90f401644d1.webp"
           />
          <span className="font-prime-wordmark text-prime-neon text-[17px] sm:text-[21px] font-semibold">
            Primebook
          </span>
        </Link>
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          <ul className="flex items-center gap-5 xl:gap-8">
            <li>
              <Link className="font-prime-display text-prime-neon text-sm hover:opacity-70" href="/primeos">
                PrimeOS
              </Link>
            </li>
            <li>
              <a
                className="font-prime-display text-prime-neon text-sm hover:opacity-70"
                href="https://www.primebook.in/primetab"
              >
                PrimeTAB
              </a>
            </li>
            <li>
              <Link className="font-prime-display text-prime-neon text-sm hover:opacity-70" href="/bulk-order">
                Bulk Order
              </Link>
            </li>
            <li>
              <Link className="font-prime-display text-prime-neon text-sm hover:opacity-70" href="/blog">
                Blog
              </Link>
            </li>
            <li>
              <Link className="font-prime-display text-prime-neon text-sm hover:opacity-70" href="/contact-us">
                Contact Us
              </Link>
            </li>
            <li>
              <Link className="font-prime-display text-prime-neon text-sm hover:opacity-70" href="/faq">
                FAQ
              </Link>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="font-prime-display text-prime-neon text-sm hover:opacity-70"
                href="https://forum.primebook.in/"
              >
                Community
              </a>
            </li>
          </ul>
          <a
            href="https://shop.primebook.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buy Now on the Primebook store"
            className="font-prime-body px-6 py-3 text-base bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed "
          >
            Buy Now
          </a>
        </div>
        <div className="flex shrink-0 items-center gap-3 max-[360px]:gap-2 lg:hidden">
          <a
            href="https://shop.primebook.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Shop Now on the Primebook store"
            className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap max-[360px]:px-3! max-[360px]:text-xs! max-[319px]:px-2! max-[319px]:py-1.5! max-[319px]:text-[11px]! [@media(max-width:259px)]:px-1.5! [@media(max-width:259px)]:text-[10px]!"
          >
            Shop Now
          </a>
          <button className="text-prime-neon" aria-label="Open navigation menu" aria-expanded="false">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-menu"
              aria-hidden="true"
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </button>
        </div>
      </nav>
      <div className="h-px bg-prime-neon mx-5 lg:mx-10 xl:mx-16" />
    </header>
  );
}
