import { Link } from "../router.jsx";

const liData = [
  {"href1": "https://shop.primebook.in/products/primebook-3-max", "text1": "Primebook 3 Max"},
  {"href1": "https://shop.primebook.in/products/primebook-2-max-new-launch", "text1": "Primebook 2 Max"},
  {"href1": "https://shop.primebook.in/products/primebook-2-pro-new-launch", "text1": "Primebook 2 Pro"},
  {"href1": "https://shop.primebook.in/products/primebook-2-neo", "text1": "Primebook 2 Neo"},
];

function Li({ href1, text1 }) {
  return (
    <li>
      <a
        className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
        href={href1}
      >
        <span className="whitespace-pre-line leading-snug">
          {text1}
        </span>
      </a>
    </li>
  );
}

const li2Data = [
  {"href1": "https://www.primebook.in/blog/what-is-an-agentic-operating-system", "text1": "What Is An Agentic Operating System?"},
  {"href1": "https://www.primebook.in/blog/using-linux-applications-on-primeos-a-primelinux-guide", "text1": "Using Linux Applications on PrimeOS: A PrimeLinux Guide"},
  {"href1": "https://www.primebook.in/blog/ai-laptops-vs-agentic-laptops-what-is-the-difference", "text1": "AI Laptops Vs. Agentic Laptops: What is the Difference?"},
  {"href1": "https://www.primebook.in/blog/what-is-the-ai-workspace-in-primeagnt-and-how-does-it-work", "text1": "What Is the AI Workspace in PrimeAGNT and How Does It Work"},
];

function Li2({ href1, text1 }) {
  return (
    <li>
      <a
        className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
        href={href1}
      >
        <span className="whitespace-pre-line leading-snug">
          {text1}
        </span>
      </a>
    </li>
  );
}

export default function RelativeFooter() {
  return (
    <footer className="relative w-full overflow-hidden bg-prime-black text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{"background": "linear-gradient(0deg, rgba(160, 255, 0, 0.30) 0%, rgba(160, 255, 0, 0) 87%)"}}
       />
      <div className="relative hidden w-full desk:block">
        <div className="h-10 bg-prime-black" />
        <div className="bg-prime-neon">
          <div className="w-[72%] xl:w-3/5">
            <div className="grid grid-cols-4 gap-6 px-8 xl:px-12 py-3">
              <h3 className="font-prime-display text-[21px] font-medium leading-tight text-prime-black">
                Pages
              </h3>
              <h3 className="font-prime-display text-[21px] font-medium leading-tight text-prime-black">
                Policies
              </h3>
              <h3 className="font-prime-display text-[21px] font-medium leading-tight text-prime-black">
                Products
              </h3>
              <h3 className="font-prime-display text-[21px] font-medium leading-tight text-prime-black">
                Top Blogs
              </h3>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[28%] xl:w-2/5">
          <img
            alt="Person holding a Primebook laptop displaying the tagline Prime and Different"
            decoding="async"
            data-nimg="fill"
            className="object-contain object-right-bottom xl:object-cover xl:object-top"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/80ea424cd35e8ba3efd8.webp"
           />
        </div>
        <div className="relative w-[72%] xl:w-3/5">
          <div className="grid grid-cols-4 gap-6 px-8 xl:px-12 pb-6 pt-8">
            <ul className="space-y-3">
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/bulk-order"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shopping-bag mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <path d="M16 10a4 4 0 0 1-8 0" />
                    <path d="M3.103 6.034h17.794" />
                    <path
                      d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"
                     />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Bulk Order
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/primeos"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-monitor mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <rect width="20" height="14" x="2" y="3" rx="2" />
                    <line x1="8" x2="16" y1="21" y2="21" />
                    <line x1="12" x2="12" y1="17" y2="21" />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    PrimeOS
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/blog"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-file-text mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
                     />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Blog
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/faq"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-circle-question-mark mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <path d="M12 17h.01" />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    FAQs
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/repair-and-service-center"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-wrench mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <path
                      d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
                     />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Repair And Service Center
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/service-center-list"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-map-pin mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                     />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Service Center List
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/contact-us"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-phone mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                     />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Contact Us
                  </span>
                </Link>
              </li>
              <li>
                <a
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="https://shop.primebook.in/"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shopping-cart mt-0.5 h-4 w-4 shrink-0 text-prime-neon"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                  <span className="whitespace-pre-line leading-snug">
                    Buy Primebook
                  </span>
                </a>
              </li>
            </ul>
            <ul className="space-y-3">
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/terms-and-conditions"
                >
                  <span className="whitespace-pre-line leading-snug">
                    Terms and Conditions
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/warranty-policy"
                >
                  <span className="whitespace-pre-line leading-snug">
                    Primebook Warranty Policy
                  </span>
                </Link>
              </li>
              <li>
                <a
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="https://www.primebook.in/refund-return-policy"
                >
                  <span className="whitespace-pre-line leading-snug">
                    {"Refund & Return Policy"}
                  </span>
                </a>
              </li>
              <li>
                <Link
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="/privacy-policy"
                >
                  <span className="whitespace-pre-line leading-snug">
                    Privacy Policy
                  </span>
                </Link>
              </li>
              <li>
                <a
                  className="inline-flex items-start gap-2 font-prime-heading text-sm text-white/90 transition hover:text-prime-neon"
                  href="https://www.primebook.in/ewaste-policy"
                >
                  <span className="whitespace-pre-line leading-snug">
                    E-Waste Management Policy
                  </span>
                </a>
              </li>
            </ul>
            <ul className="space-y-3">
              {liData.map((item, index) => (
                <Li key={index} {...item} />
              ))}
            </ul>
            <ul className="space-y-3">
              {li2Data.map((item, index) => (
                <Li2 key={index} {...item} />
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-10 px-8 xl:px-12 pb-6 pt-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-prime-neon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-phone h-5 w-5 text-prime-black"
                  aria-hidden="true"
                >
                  <path
                    d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                   />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="font-prime-display text-[15px] font-semibold text-white">
                  CUSTOMER SUPPORT
                </p>
                <a
                  href="tel:+919667413981"
                  className="font-prime-display text-sm font-medium text-white/90 transition hover:text-prime-neon"
                >
                  +919667413981
                </a>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <a
                href="https://www.facebook.com/primebookindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-facebook h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/primebook.hq/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-instagram h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@primebookhq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-youtube h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
                   />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
              <a
                href="https://x.com/primebookindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-twitter h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
                   />
                </svg>
              </a>
            </div>
          </div>
          <div className="px-8 xl:px-12 pb-10 pt-6">
            <div className="relative px-10 py-6">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 top-0 flex h-[18px]">
                  <span
                    className="h-full w-[calc(68%-45px)] rounded-tl-[18px] border-l border-t border-prime-neon/75"
                   />
                  <svg viewBox="0 0 90 22" className="h-[22px] w-[90px] shrink-0 overflow-visible">
                    <path
                      d="M0 0.5H16Q24 0.5 30 6.5L39 15.5Q45 21.5 51 15.5L60 6.5Q66 0.5 74 0.5H90"
                      fill="none"
                      stroke="rgba(183,255,0,0.75)"
                      strokeWidth="1"
                     />
                    <path
                      d="M45 -11C39.5 -11 35 -6.7 35 -1.4 35 5.6 45 16 45 16S55 5.6 55 -1.4C55 -6.7 50.5 -11 45 -11ZM45 -5.3A3.9 3.9 0 1 0 45 2.5 3.9 3.9 0 1 0 45 -5.3Z"
                      fill="#b7ff00"
                      fillRule="evenodd"
                     />
                  </svg>
                  <span className="h-full flex-1 rounded-tr-[18px] border-r border-t border-prime-neon/75" />
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 top-[18px] rounded-b-[18px] border-x border-b border-prime-neon/75"
                 />
              </div>
              <div className="flex items-center gap-6">
                <div className="flex shrink-0 items-center gap-2">
                  <img
                    alt="Primebook logo"
                    width="40"
                    height="40"
                    decoding="async"
                    data-nimg="1"
                    className="h-9 w-9"
                    style={{"color": "transparent"}}
                    src="/site-assets/d0868d29e90f401644d1.webp"
                   />
                  <span className="font-prime-wordmark text-[21px] font-semibold text-white">
                    Primebook
                  </span>
                </div>
                <div className="flex-1 text-center">
                  <p className="font-prime-display text-sm font-medium text-white">
                    Supremework, Ground Floor, Building No. 356, Sultanpur, Delhi - 110030
                  </p>
                  <p className="mt-1 font-prime-heading text-[11px] font-light text-white/80">
                    © 2024 All rights reserved by Floydwiz Technologies Pvt Ltd
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative desk:hidden">
        <div className="relative z-20 bg-prime-neon px-6 py-4">
          <h3 className="font-prime-display text-3xl font-medium text-prime-black">
            Pages
          </h3>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[40%] z-10">
          <img
            alt="A girl sitting with an open Primebook laptop"
            aria-hidden="true"
            decoding="async"
            data-nimg="fill"
            className="object-contain object-right-bottom"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/80ea424cd35e8ba3efd8.webp"
           />
        </div>
        <ul className="px-6 pt-2">
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/bulk-order"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-shopping-bag h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <path d="M16 10a4 4 0 0 1-8 0" />
                <path d="M3.103 6.034h17.794" />
                <path
                  d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"
                 />
              </svg>
              <span>
                Bulk Order
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/primeos"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-monitor h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <rect width="20" height="14" x="2" y="3" rx="2" />
                <line x1="8" x2="16" y1="21" y2="21" />
                <line x1="12" x2="12" y1="17" y2="21" />
              </svg>
              <span>
                PrimeOS
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/blog"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-file-text h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <path
                  d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
                 />
                <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
              </svg>
              <span>
                Blog
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/faq"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-circle-question-mark h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
              </svg>
              <span>
                FAQs
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/repair-and-service-center"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-wrench h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <path
                  d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
                 />
              </svg>
              <span>
                Repair And Service Center
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/service-center-list"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-map-pin h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <path
                  d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                 />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>
                Service Center List
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <Link
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="/contact-us"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-phone h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <path
                  d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                 />
              </svg>
              <span>
                Contact Us
              </span>
            </Link>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-0 h-px bg-prime-neon/40" />
            <a
              className="relative z-20 flex items-center gap-3 py-3 font-prime-heading text-base text-white"
              href="https://shop.primebook.in/"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-shopping-cart h-5 w-5 shrink-0 text-prime-neon"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span>
                Buy Primebook
              </span>
            </a>
          </li>
        </ul>
        <div className="h-56" />
        <div className="relative z-20 flex gap-3 px-6">
          <a
            href="https://www.facebook.com/primebookindia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-facebook h-4 w-4"
              aria-hidden="true"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/primebook.hq/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-instagram h-4 w-4"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@primebookhq"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-youtube h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
               />
              <path d="m10 15 5-3-5-3z" />
            </svg>
          </a>
          <a
            href="https://x.com/primebookindia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-prime-neon text-prime-black transition hover:scale-105"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-twitter h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
               />
            </svg>
          </a>
        </div>
        <div className="relative z-20 px-6 pb-8 pt-6 text-center">
          <p className="font-prime-display text-sm font-light text-white">
            Customer Support
          </p>
          <a href="tel:+919667413981" className="font-prime-display text-xl font-semibold text-white">
            +919667413981
          </a>
        </div>
      </div>
    </footer>
  );
}
