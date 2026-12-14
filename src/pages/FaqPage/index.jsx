import { PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Flex from "./Flex.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook FAQs - Hardware, Software, PrimeOS, Support & More",
  "html": {
    "lang": "en"
  },
  "body": {
    "class": "clashdisplay_c1487a77-module__0HKxfq__variable switzer_f22882c6-module__AnaBfa__variable nippo_e7dc406f-module__GBTyDq__variable neuething_eed77e7a-module__hEdWTW__variable antialiased"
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

const groupData = [
  {"alt1": "Primebook Hardware icon", "src1": "/site-assets/8138d83331c83e8829e5.svg", "text1": "Primebook Hardware"},
  {"alt1": "PrimeOS & Software icon", "src1": "/site-assets/09d6da8a902bcf0f732c.svg", "text1": "PrimeOS & Software"},
  {"alt1": "PrimeLinux icon", "src1": "/site-assets/9c5fe1e895a676766879.svg", "text1": "PrimeLinux"},
  {"alt1": "PrimeAGNT icon", "src1": "/site-assets/57ce0e15c870f69cb9f7.webp", "text1": "PrimeAGNT"},
  {"alt1": "PrimeX Cloud PC icon", "src1": "/site-assets/0178ac8d9ccd8600a010.svg", "text1": "PrimeX Cloud PC"},
  {"alt1": "PrimeOffice icon", "src1": "/site-assets/dd2f78d5ed3e3b279eb9.svg", "text1": "PrimeOffice"},
  {"alt1": "Bulk Order icon", "src1": "/site-assets/5a5faf3c778255c3eee6.svg", "text1": "Bulk Order"},
  {"alt1": "Customer Support icon", "src1": "/site-assets/8712265a0d39ccf6d22f.svg", "text1": "Customer Support"},
  {"alt1": "Primebook Policies icon", "src1": "/site-assets/2afb5dbe950378da8c54.svg", "text1": "Primebook Policies"},
];

function Group({ alt1, src1, text1 }) {
  return (
    <button
      aria-pressed="false"
      className="group shrink-0 whitespace-nowrap rounded-full border border-prime-neon px-4 py-2 flex items-center gap-2 lg:gap-3 lg:justify-between lg:w-full lg:rounded-lg lg:border-0 lg:py-2 lg:text-left transition-colors duration-200 text-white/70 hover:text-white hover:bg-prime-neon-faint"
    >
      <span className="flex items-center gap-2 lg:gap-3">
        <img
          alt={alt1}
          width="24"
          height="24"
          decoding="async"
          data-nimg="1"
          className="size-5 lg:size-6 shrink-0"
          style={{"color": "transparent"}}
          src={src1}
         />
        <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed ">
          {text1}
        </p>
      </span>
      <span
        aria-hidden="true"
        className="hidden lg:inline text-prime-neon transition-opacity opacity-0 group-hover:opacity-100"
      >
        →
      </span>
    </button>
  );
}

export default function FaqPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main className="bg-prime-neon-glow overflow-hidden">
        <section
          className="px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-40 pb-0 relative overflow-hidden text-center"
        >
          <div
            className="absolute inset-x-0 top-0 h-4/5 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]"
          >
            <div
              className="absolute inset-0 z-0 "
              style={{"backgroundImage": "linear-gradient(rgba(183,255,0,0.15) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(183,255,0,0.15) 1px, transparent 1px)", "backgroundSize": "60px 60px"}}
             />
          </div>
          <div className="relative">
            <h1
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none"
            >
              <span className="block">
                Frequently asked
              </span>
              <span className="block -mt-2 sm:-mt-4 lg:-mt-8">
                questions
              </span>
            </h1>
            <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70">
              {"We're different. You might have questions, we get it. "}
              <br />
              {" Here are some popular questions answered."}
            </p>
          </div>
        </section>
        <section className="relative pt-6 sm:pt-8 lg:pt-10 pb-0 overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="relative mx-4 sm:mx-6 lg:mx-auto mb-6 lg:mb-8 lg:max-w-[960px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-search absolute left-4 top-1/2 -translate-y-1/2 size-5 text-prime-neon/70 pointer-events-none"
                aria-hidden="true"
              >
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                className="w-full rounded-xl border border-prime-neon/70 bg-transparent pl-12 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-prime-neon transition-colors"
                defaultValue=""
               />
            </div>
            <div
              className="relative grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 lg:gap-5 lg:max-w-[960px] lg:mx-auto"
            >
              <aside
                className="lg:rounded-2xl lg:border lg:border-prime-neon/70 p-0 lg:p-6 lg:flex lg:flex-col"
              >
                <h2
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white text-center lg:text-left"
                >
                  TOPICS
                </h2>
                <div className="border-b-2 border-prime-neon w-full mt-2 mb-6" />
                <div
                  className={"flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:flex-1 lg:justify-between [&::-webkit-scrollbar]:hidden"}
                >
                  <button
                    aria-pressed="true"
                    className="group shrink-0 whitespace-nowrap rounded-full border border-prime-neon px-4 py-2 flex items-center gap-2 lg:gap-3 lg:justify-between lg:w-full lg:rounded-lg lg:border-0 lg:py-2 lg:text-left transition-colors duration-200 text-prime-neon bg-prime-neon-soft "
                  >
                    <span className="flex items-center gap-2 lg:gap-3">
                      <img
                        alt="Before You Buy icon"
                        width="24"
                        height="24"
                        decoding="async"
                        data-nimg="1"
                        className="size-5 lg:size-6 shrink-0"
                        style={{"color": "transparent"}}
                        src="/site-assets/d6d1d6bb0cf3ac1bf1b4.svg"
                       />
                      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed ">
                        Before You Buy
                      </p>
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline text-prime-neon transition-opacity opacity-100"
                    >
                      →
                    </span>
                  </button>
                  {groupData.map((item, index) => (
                    <Group key={index} {...item} />
                  ))}
                </div>
              </aside>
              <div className="mx-4 sm:mx-6 lg:mx-0 rounded-2xl border border-prime-neon/70 overflow-hidden">
                <div
                  className={"max-h-[60vh] lg:max-h-none lg:h-[560px] overflow-y-auto px-3 py-6 lg:p-6 lg:[&::-webkit-scrollbar]:w-1 lg:[&::-webkit-scrollbar-track]:bg-transparent lg:[&::-webkit-scrollbar-thumb]:bg-prime-neon/30 lg:[&::-webkit-scrollbar-thumb]:rounded-full"}
                >
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon mb-4"
                  >
                    Before You Buy
                  </h3>
                  <Flex />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-6 sm:py-8 lg:py-10 bg-transparent">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div
              className="mx-4 sm:mx-6 lg:mx-auto lg:max-w-[960px] rounded-2xl border border-prime-neon/70 p-6 lg:p-8 overflow-hidden flex flex-col items-center text-center sm:items-start sm:text-left lg:flex-row lg:items-center lg:justify-between gap-6"
              style={{"background": "radial-gradient(ellipse at top left, rgba(183,255,0,0.18) 0%, transparent 45%), radial-gradient(ellipse at bottom right, rgba(183,255,0,0.18) 0%, transparent 45%), #030503"}}
            >
              <div>
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white"
                >
                  Still have questions?
                </h3>
                <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70">
                  Our team is available to help you with anything,
                  <br />
                  from onboarding to advanced workflows. Don't hesitate to reach out.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href={"https://api.whatsapp.com/send?phone=919667413981&text=Hello"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:text-white"
                >
                  Chat with us
                </a>
                <a
                  href="mailto:support@primebook.in"
                  className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed text-white"
                >
                  Send an email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
