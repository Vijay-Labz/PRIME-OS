import { Link } from "../../router.jsx";

export default function Relative() {
  return (
    <div className="relative mt-10 space-y-8 pl-16 lg:pl-24">
      <div aria-hidden="true" className="absolute left-[28px] lg:left-[38px] top-0 bottom-0 w-px bg-white/10" />
      <div
        aria-hidden="true"
        className="absolute left-[28px] lg:left-[38px] top-0 w-px bg-prime-neon shadow-[0_0_8px_rgba(183,255,0,0.6)]"
        style={{"height": "0%"}}
       />
      <article
        className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-center py-8 lg:py-12 last:pb-0 lg:last:pb-0 lg:min-h-[60vh] lg:last:min-h-0"
      >
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 left-[-48px] lg:left-[-70px] w-6 h-6 rounded-full border-2 z-10 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] bg-[#0a0a0a] border-white/15"
         />
        <div
          className="lg:order-1 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-150 opacity-0 -translate-x-10"
        >
          <span className="text-prime-neon text-[11px] tracking-[0.18em] uppercase">
            Fastest channel
          </span>
          <h3 className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-3">
            {"Chat with us, "}
            <span className="text-prime-neon">
              live
            </span>
          </h3>
          <p className="mt-4 text-white/60 text-base leading-relaxed max-w-md">
            Got a quick query? Just ping us on WhatsApp and get real-time support, quick fixes, and answers from the Primebook experts within minutes.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-prime-neon" />
              4 agents online
            </span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              Avg ~2 min
            </span>
          </div>
          <a
            href={"https://api.whatsapp.com/send?phone=919667413981&text=Hello"}
            className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed mt-6 !px-6 !py-3.5 font-medium whitespace-nowrap inline-flex items-center justify-center gap-2"
          >
            Start chat
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right w-4 h-4"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
        <div
          className="lg:order-2 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-white/10 bg-[#0a0e08] transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-100 opacity-0 scale-95 translate-x-10"
        >
          <img
            alt="Chat support"
            decoding="async"
            data-nimg="fill"
            className="object-cover brightness-[0.7] contrast-[1.05] scale-100 transition-transform duration-700"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/f86005f83519e15026fa.webp"
           />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(0,0,0,0.6)_100%),linear-gradient(135deg,transparent,rgba(183,255,0,0.18))]"
           />
          <div
            className="absolute left-4 bottom-4 lg:left-6 lg:bottom-6 z-10 w-11 h-11 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-prime-neon text-black grid place-items-center shadow-[0_8px_24px_rgba(183,255,0,0.4)]"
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
              className="lucide lucide-message-circle w-5 h-5 lg:w-7 lg:h-7"
              aria-hidden="true"
            >
              <path
                d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
               />
            </svg>
          </div>
        </div>
      </article>
      <article
        className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-center py-8 lg:py-12 last:pb-0 lg:last:pb-0 lg:min-h-[60vh] lg:last:min-h-0"
      >
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 left-[-48px] lg:left-[-70px] w-6 h-6 rounded-full border-2 z-10 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] bg-[#0a0a0a] border-white/15"
         />
        <div
          className="lg:order-2 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-150 opacity-0 translate-x-10"
        >
          <span className="text-prime-neon text-[11px] tracking-[0.18em] uppercase">
            Voice it out
          </span>
          <h3 className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-3">
            {"Call us, "}
            <span className="text-prime-neon">
              toll-free
            </span>
          </h3>
          <p className="mt-4 text-white/60 text-base leading-relaxed max-w-md">
            Need to talk? Get on a quick call with our customer support team and get your Primebook queries sorted without the usual wait time.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              Mon–Sat · 10–7
            </span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              Toll free
            </span>
          </div>
          <p className="mt-5 text-white text-2xl font-medium tracking-tight ">
            +91 9667413981
          </p>
          <a
            href="tel:+919667413981"
            className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed mt-6 !px-6 !py-3.5 font-medium whitespace-nowrap inline-flex items-center justify-center gap-2"
          >
            Call now
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right w-4 h-4"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
        <div
          className="lg:order-1 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-white/10 bg-[#0a0e08] transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-100 opacity-0 scale-95 -translate-x-10"
        >
          <img
            alt="Call support"
            decoding="async"
            data-nimg="fill"
            className="object-cover brightness-[0.7] contrast-[1.05] scale-100 transition-transform duration-700"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/7ef1d1faaeee4c0eff01.webp"
           />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(0,0,0,0.6)_100%),linear-gradient(135deg,transparent,rgba(183,255,0,0.18))]"
           />
          <div
            className="absolute left-4 bottom-4 lg:left-6 lg:bottom-6 z-10 w-11 h-11 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-prime-neon text-black grid place-items-center shadow-[0_8px_24px_rgba(183,255,0,0.4)]"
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
              className="lucide lucide-phone w-5 h-5 lg:w-7 lg:h-7"
              aria-hidden="true"
            >
              <path
                d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
               />
            </svg>
          </div>
        </div>
      </article>
      <article
        className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-center py-8 lg:py-12 last:pb-0 lg:last:pb-0 lg:min-h-[60vh] lg:last:min-h-0"
      >
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 left-[-48px] lg:left-[-70px] w-6 h-6 rounded-full border-2 z-10 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] bg-[#0a0a0a] border-white/15"
         />
        <div
          className="lg:order-1 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-150 opacity-0 -translate-x-10"
        >
          <span className="text-prime-neon text-[11px] tracking-[0.18em] uppercase">
            Long form
          </span>
          <h3 className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-3">
            {"Drop us "}
            <span className="text-prime-neon">
              an email
            </span>
          </h3>
          <p className="mt-4 text-white/60 text-base leading-relaxed max-w-md">
            Need help, support, or have feedback to share? Just drop us an email and our team will get back to you without the back-and-forth.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              Reply ~4 hr
            </span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              24×7 inbox
            </span>
          </div>
          <p className="mt-5 text-white text-2xl font-medium tracking-tight max-sm:text-[min(1.5rem,6.2vw)]">
            consumer.support@
            <wbr />
            primeos.in
          </p>
          <a
            href="mailto:consumer.support@primeos.in"
            className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed mt-6 !px-6 !py-3.5 font-medium whitespace-nowrap inline-flex items-center justify-center gap-2"
          >
            Send email
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right w-4 h-4"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
        <div
          className="lg:order-2 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-white/10 bg-[#0a0e08] transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-100 opacity-0 scale-95 translate-x-10"
        >
          <img
            alt="Email"
            decoding="async"
            data-nimg="fill"
            className="object-cover brightness-[0.7] contrast-[1.05] scale-100 transition-transform duration-700"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/6eb5c5c086051d4e86d0.webp"
           />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(0,0,0,0.6)_100%),linear-gradient(135deg,transparent,rgba(183,255,0,0.18))]"
           />
          <div
            className="absolute left-4 bottom-4 lg:left-6 lg:bottom-6 z-10 w-11 h-11 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-prime-neon text-black grid place-items-center shadow-[0_8px_24px_rgba(183,255,0,0.4)]"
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
              className="lucide lucide-mail w-5 h-5 lg:w-7 lg:h-7"
              aria-hidden="true"
            >
              <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
              <rect x="2" y="4" width="20" height="16" rx="2" />
            </svg>
          </div>
        </div>
      </article>
      <article
        className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-center py-8 lg:py-12 last:pb-0 lg:last:pb-0 lg:min-h-[60vh] lg:last:min-h-0"
      >
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 left-[-48px] lg:left-[-70px] w-6 h-6 rounded-full border-2 z-10 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] bg-[#0a0a0a] border-white/15"
         />
        <div
          className="lg:order-2 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-150 opacity-0 translate-x-10"
        >
          <span className="text-prime-neon text-[11px] tracking-[0.18em] uppercase">
            Pin drop
          </span>
          <h3 className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-3">
            {"Visit a "}
            <span className="text-prime-neon">
              Service Centre
            </span>
          </h3>
          <p className="mt-4 text-white/60 text-base leading-relaxed max-w-md">
            Need your Primebook repaired, serviced, or need technical assistance? Our Pan-India service network is here to help. Find a service centre near you or call +91 96674 13981 to book your visit.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-prime-neon" />
              Open Mon-Sat
            </span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-prime-neon-soft border border-prime-neon/30 text-prime-neon text-[11px] tracking-[0.14em] uppercase"
            >
              10AM - 5PM
            </span>
          </div>
          <p className="mt-5 text-white text-2xl font-medium tracking-tight ">
            Locate a Service Centre Near You
          </p>
          <Link
            className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed mt-6 !px-6 !py-3.5 font-medium whitespace-nowrap inline-flex items-center justify-center gap-2"
            href="/service-center-list"
          >
            Service Center List
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right w-4 h-4"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div
          className="lg:order-1 relative aspect-[4/3] rounded-[28px] overflow-hidden border border-white/10 bg-[#0a0e08] transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] delay-100 opacity-0 scale-95 -translate-x-10"
        >
          <img
            alt="HQ Office"
            decoding="async"
            data-nimg="fill"
            className="object-cover brightness-[0.7] contrast-[1.05] scale-100 transition-transform duration-700"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/304ebbb4f27cffe8b414.webp"
           />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(0,0,0,0.6)_100%),linear-gradient(135deg,transparent,rgba(183,255,0,0.18))]"
           />
          <div
            className="absolute left-4 bottom-4 lg:left-6 lg:bottom-6 z-10 w-11 h-11 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-prime-neon text-black grid place-items-center shadow-[0_8px_24px_rgba(183,255,0,0.4)]"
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
              className="lucide lucide-map-pin w-5 h-5 lg:w-7 lg:h-7"
              aria-hidden="true"
            >
              <path
                d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
               />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
        </div>
      </article>
    </div>
  );
}
