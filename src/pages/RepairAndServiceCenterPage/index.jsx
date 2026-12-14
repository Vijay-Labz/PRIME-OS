import { Link, PageFrame, ShadowHost, ShadowTree, preventSubmit } from "../../router.jsx";
import FixedHeader2 from "../../components/FixedHeader2.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook - Repair & Service Center Near You",
  "html": {
    "lang": "en",
    "style": "overflow: hidden;"
  },
  "body": {
    "class": "clashdisplay_c1487a77-module__0HKxfq__variable switzer_f22882c6-module__AnaBfa__variable nippo_e7dc406f-module__GBTyDq__variable neuething_eed77e7a-module__hEdWTW__variable antialiased",
    "style": "overflow: hidden;"
  },
  "styles": [
    {
      "href": "/css/76960f6a635f29d4.css",
      "media": ""
    },
    {
      "href": "/css/41679ca795addc4c.css",
      "media": ""
    }
  ]
};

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

const groupData = [
  {"href1": "https://www.primebook.in/repair-and-service-center/delhi", "text1": "Delhi"},
  {"href1": "https://www.primebook.in/repair-and-service-center/mumbai", "text1": "Mumbai"},
  {"href1": "https://www.primebook.in/repair-and-service-center/hyderabad", "text1": "Hyderabad"},
  {"href1": "https://www.primebook.in/repair-and-service-center/bangalore", "text1": "Bangalore"},
];

function Group({ href1, text1 }) {
  return (
    <a
      className="group flex aspect-[4/3] flex-col justify-end rounded-2xl border border-prime-neon/40 bg-[radial-gradient(120%_120%_at_50%_100%,rgba(183,255,0,0.14),transparent_62%)] p-5 transition-colors hover:border-prime-neon"
      href={href1}
    >
      <h2
        className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white !text-xl sm:!text-2xl group-hover:text-prime-neon"
      >
        {text1}
      </h2>
      <span className="mt-1 font-prime-body text-xs text-white/50">
        {"Service & support →"}
      </span>
    </a>
  );
}

export default function RepairAndServiceCenterPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader2 />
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
      <main>
        <section className="pt-24 pb-2 lg:pt-28 lg:pb-4">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-5 sm:!px-6 lg:!px-8">
            <div className="text-center">
              <h1
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon"
              >
                {"Service & Support"}
              </h1>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 mt-3 !text-sm sm:!text-base max-w-2xl mx-auto text-balance"
              >
                Find Primebook service and support near you. Search your city or pick one below to see how repairs are handled in your area.
              </p>
            </div>
          </div>
        </section>
        <section className="py-16 sm:py-20 lg:py-28 !pt-6 lg:!pt-8">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-5 sm:!px-6 lg:!px-8">
            <div className="relative mx-auto max-w-xl">
              <form onSubmit={preventSubmit}>
                <input
                  type="text"
                  placeholder="Search your city…"
                  aria-label="Search service centre by city"
                  className="w-full rounded-full border border-prime-neon/50 bg-transparent px-6 py-3 font-prime-body text-white placeholder:text-white/40 outline-none focus:border-prime-neon"
                  defaultValue=""
                 />
              </form>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {groupData.map((item, index) => (
                <Group key={index} {...item} />
              ))}
            </div>
            <div className="mt-16">
              <h2
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white !text-2xl sm:!text-3xl mb-8 text-center"
              >
                All Cities
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/noida"
                >
                  Noida
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/faridabad"
                >
                  Faridabad
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/gurgaon"
                >
                  Gurgaon
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/ghaziabad"
                >
                  Ghaziabad
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/chennai"
                >
                  Chennai
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/pune"
                >
                  Pune
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/lucknow"
                >
                  Lucknow
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/jaipur"
                >
                  Jaipur
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/ahmedabad"
                >
                  Ahmedabad
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/surat"
                >
                  Surat
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/kanpur"
                >
                  Kanpur
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/amravati"
                >
                  Amravati
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/chandigarh"
                >
                  Chandigarh
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/bhopal"
                >
                  Bhopal
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/bhuvneshwar"
                >
                  Bhuvneshwar
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/kolkata"
                >
                  Kolkata
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/dehradun"
                >
                  Dehradun
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/raipur"
                >
                  Raipur
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/thiruvananthapuram"
                >
                  Thiruvananthapuram
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/ranchi"
                >
                  Ranchi
                </a>
                <a
                  className="whitespace-nowrap rounded-full border px-5 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
                  href="https://www.primebook.in/repair-and-service-center/patna"
                >
                  Patna
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
      <ShadowHost as="next-route-announcer" shadowCss="" style={{"position": "absolute"}}>
        <ShadowTree>
          <div
            aria-live="assertive"
            id="__next-route-announcer__"
            role="alert"
            style={{"position": "absolute", "border": "0px", "height": "1px", "margin": "-1px", "padding": "0px", "width": "1px", "clip": "rect(0px, 0px, 0px, 0px)", "overflow": "hidden", "whiteSpace": "nowrap", "overflowWrap": "normal"}}
           />
        </ShadowTree>
      </ShadowHost>
    </PageFrame>
  );
}
