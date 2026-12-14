import { PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Flex from "./Flex.jsx";
import Flex2 from "./Flex2.jsx";
import Grid from "./Grid.jsx";
import MxAuto from "./MxAuto.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Bulk Orders - Primebook Laptops for Institutions, NGOs, Enterprises & Government",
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
    },
    {
      "href": "/css/d7501273c6df451c.css",
      "media": ""
    },
    {
      "href": "/css/01ba4719c80b6fe9.css",
      "media": ""
    }
  ]
};

const relativeData = [
  {"alt1": "Enterprise-Grade Security", "src1": "/site-assets/fd95674a50c65479c0c7.webp", "alt2": "Enterprise-Grade Security", "src2": "/site-assets/3f7374364ba7ec5ae689.webp"},
  {"alt1": "Mobile Device Management (MDM)", "src1": "/site-assets/8083332da7b1f276d9c2.webp", "alt2": "Mobile Device Management (MDM)", "src2": "/site-assets/04a25cbe30a15b0fce82.webp"},
  {"alt1": "Dedicated On-Site Support", "src1": "/site-assets/d734df1b794a1a6af0ae.webp", "alt2": "Dedicated On-Site Support", "src2": "/site-assets/819276e8e5e68366ecb6.webp"},
  {"alt1": "Extended Warranty Plans", "src1": "/site-assets/bc869862ae30a51bbe7a.webp", "alt2": "Extended Warranty Plans", "src2": "/site-assets/884e7b5698b2c3c4756e.webp"},
];

function Relative({ alt1, src1, alt2, src2 }) {
  return (
    <button
      className={"relative aspect-square sm:aspect-[16/8] rounded-lg sm:rounded-2xl overflow-hidden border transition cursor-pointer\n                            border-prime-neon/40"}
    >
      <img
        alt={alt1}
        decoding="async"
        data-nimg="fill"
        className="object-cover sm:hidden"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src1}
       />
      <img
        alt={alt2}
        decoding="async"
        data-nimg="fill"
        className="object-cover hidden sm:block"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src2}
       />
    </button>
  );
}

const wFullData = [
  {"text1": "02", "text2": "Custom Configurations"},
  {"text1": "03", "text2": "Enterprise Integrations"},
  {"text1": "04", "text2": "Cloud PC Setup"},
  {"text1": "05", "text2": "AI Ready"},
];

function WFull({ text1, text2 }) {
  return (
    <button
      className="w-full text-left px-4 py-1.5 lg:px-5 lg:py-4 cursor-pointer transition border-l-2 border-transparent"
    >
      <span className="block text-xs text-prime-neon/40">
        {text1}
      </span>
      <span className="block text-white">
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed lg:font-medium lg:text-[22px]!"
        >
          {text2}
        </p>
      </span>
    </button>
  );
}

export default function BulkOrderPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main className="overflow-hidden">
        <section className="pt-[var(--hdr)] [--hdr:71px] lg:[--hdr:83px]">
          <div
            className="relative isolate flex w-full aspect-[1180/1682] max-h-[calc(100svh-var(--hdr))] flex-col overflow-hidden [--u:min(1vw,calc((100svh-var(--hdr))/142.5))] sm:aspect-[2305/3073] sm:[--u:min(1vw,calc((100svh-var(--hdr))/133.3))] wide:aspect-auto wide:h-[calc(100svh-var(--hdr))] wide:max-h-none"
          >
            <picture>
              <source
                media="(min-width: 1280px), (min-width: 568px) and (orientation: landscape)"
                srcSet="/site-assets/dca68980f158ee50a310.webp"
               />
              <source media="(min-width: 640px)" srcSet="/site-assets/f85066ca7c32ccd6b28b.webp" />
              <img
                src="/site-assets/06d74045f6bf9744dc39.webp"
                alt="Professional in a blazer working on a Primebook laptop in a warm-lit office lounge"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-10 h-full w-full object-cover object-right-top wide:object-right"
               />
            </picture>
            <div
              className="px-[calc(var(--u)*3.5)] pt-[calc(var(--u)*8.4)] text-center sm:px-[calc(var(--u)*6)] sm:pt-[calc(var(--u)*9)] sm:text-left wide:px-[7vw] wide:text-left wide:pt-[calc((100svh-83px)*0.16)]"
            >
              <h1
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon !text-[length:calc(var(--u)*6.85)] !leading-[1.02] sm:!text-[length:calc(var(--u)*5.6)] sm:!leading-[1.08] wide:!text-[4.67vw] wide:!leading-[1.08]"
              >
                {"Redefine modern "}
                <br />
                {" computing with "}
                <br className="hidden sm:block wide:block" />
                {" Primebook"}
              </h1>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white mt-[calc(var(--u)*1.5)] !text-[length:max(11px,calc(var(--u)*2.7))] sm:max-w-[calc(var(--u)*48)] wide:mt-[0.6vw] wide:max-w-none wide:!text-[length:max(11px,1.27vw)] wide:!leading-[1.32]"
              >
                Smarter computing for teams, classrooms, and businesses
              </p>
            </div>
            <div
              className="mt-auto flex justify-center pb-[calc(var(--u)*4.8)] wide:block wide:px-[7vw] wide:pb-[calc((100svh-83px)*0.138)]"
            >
              <button
                className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed text-white whitespace-nowrap !px-0 !w-[calc(var(--u)*26)] !py-[calc(var(--u)*1.4)] !text-[length:max(12px,calc(var(--u)*3.3))] wide:!w-[14.93vw] wide:!py-[0.75vw] wide:!text-[length:max(12px,1.46vw)]"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </section>
        <section className="py-9 lg:py-11">
          <h2
            className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium"
            style={{"lineHeight": "1"}}
          >
            Trusted by Industry Leaders
          </h2>
          <div className="mt-8 border-y-2 border-prime-neon py-6 overflow-hidden bg-[#0d1500]">
            <Flex />
          </div>
        </section>
        <section className="relative overflow-hidden bg-prime-black">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="relative z-10 flex flex-col px-4 pt-9 pb-4 sm:px-8 sm:py-9 lg:py-11">
              <div className="flex flex-col items-center text-center">
                <img
                  alt="Two Primebook laptops, front and back view"
                  width="1522"
                  height="999"
                  decoding="async"
                  data-nimg="1"
                  className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-3xl h-auto"
                  style={{"color": "transparent"}}
                  src="/site-assets/f62d2a499d1892136656.webp"
                 />
                <div className="relative w-full pb-0 lg:pb-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 -z-10 w-screen h-[110%] bg-[radial-gradient(ellipse_150%_90%_at_bottom,_color-mix(in_srgb,_var(--color-prime-neon)_30%,_transparent),_transparent_75%)]"
                   />
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon font-medium tracking-wide text-[10px]! sm:text-sm! lg:text-lg! mb-1 lg:mb-2"
                  >
                    DEEP - TECH COMPUTING MADE IN INDIA
                  </p>
                  <h2
                    className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-2xl! sm:text-4xl! lg:text-7xl!"
                  >
                    <span className="text-white">
                      Built for Education
                    </span>
                    <br />
                    <span className="text-prime-neon">
                      SMB and Enterprises
                    </span>
                  </h2>
                  <div className="lg:hidden">
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-sm text-center rounded-2xl border border-prime-neon/40 bg-gradient-to-b from-transparent to-prime-neon/5 p-6 mt-4"
                    >
                      {"Primebook is a deep-tech computing company building accessible and scalable technology through innovations like "}
                      <span className="text-prime-neon font-medium">
                        PrimeOS, Operator AI,
                      </span>
                      {" and "}
                      <span className="text-prime-neon font-medium">
                        PrimeX Cloud PC.
                      </span>
                      {" Trusted by institutions, government organisations, NGOs, and EdTech companies to reduce costs and improve productivity with devices like "}
                      <span className="text-prime-neon font-medium">
                        Primebook 3 Pro (14.1"),
                      </span>
                      {" "}
                      <span className="text-prime-neon font-medium">
                        Primebook 3 Max (15.6"),
                      </span>
                      {" and "}
                      <span className="text-prime-neon font-medium">
                        {"PrimeTAB (8.68\", 10.1\" & 10.95\")."}
                      </span>
                    </p>
                    <div className="flex justify-center mt-6 mb-6">
                      <button
                        className="font-prime-body px-6 py-3 text-base bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed [font-family:var(--font-heading)]! px-10! py-2.5! text-sm! lg:px-16! lg:py-3! lg:text-base!"
                      >
                        KNOW MORE/ CATALOG
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hidden lg:grid lg:grid-cols-2 lg:items-center gap-6 border-b border-prime-neon/40 pt-6 pb-10"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-sm text-left border-r border-prime-neon/40 pr-8"
                >
                  {"Primebook is a deep-tech computing company driving a new era of accessible, scalable technology with industry-first innovations, including "}
                  <span className="text-prime-neon font-medium">
                    PrimeOS, Operator AI,
                  </span>
                  {" and "}
                  <span className="text-prime-neon font-medium">
                    PrimeX Cloud PC.
                  </span>
                  {" Whether you are an Educational Institute, government corporation, NGO, or EdTech company, we empower organisations to streamline operations and reduce costs with high-performance devices like "}
                  <span className="text-prime-neon font-medium">
                    Primebook 3 Pro (14.1"),
                  </span>
                  {" "}
                  <span className="text-prime-neon font-medium">
                    Primebook 3 Max (15.6"),
                  </span>
                  {" and "}
                  <span className="text-prime-neon font-medium">
                    {"PrimeTAB (8.68\", 10.1\" & 10.95\")."}
                  </span>
                </p>
                <div className="flex justify-center">
                  <button
                    className="font-prime-body px-6 py-3 text-base bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed [font-family:var(--font-heading)]! px-10! py-2.5! text-sm! lg:px-16! lg:py-3! lg:text-base!"
                  >
                    KNOW MORE/ CATALOG
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="py-9 lg:py-0 lg:h-screen lg:pt-[83px] lg:flex lg:flex-col lg:justify-center lg:overflow-hidden lg:portrait:h-auto lg:portrait:py-11"
        >
          <MxAuto />
        </section>
        <section className="py-9 lg:py-11 overflow-hidden px-4 lg:px-0">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center font-medium!"
              style={{"lineHeight": "1"}}
            >
              Enhanced Security,
              <br />
              {"Management & Services"}
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-center max-w-3xl mx-auto mt-4 lg:mt-6"
            >
              From device setup to ongoing support, equip your organisation with the tools and services to manage deployments with confidence.
            </p>
            <div
              className="relative border border-prime-neon/40 rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-[16/10] lg:aspect-[19/9] mt-8"
            >
              <img
                alt="Zero-Touch Enrolment"
                decoding="async"
                data-nimg="fill"
                className="object-cover animate-prime-kenburns sm:hidden"
                style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                src="/site-assets/4a43330ac877dd735943.webp"
               />
              <img
                alt="Zero-Touch Enrolment"
                decoding="async"
                data-nimg="fill"
                className="object-cover animate-prime-kenburns hidden sm:block"
                style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                src="/site-assets/ad8619217d7ba5d7289e.webp"
               />
              <div className="relative z-10 p-5 sm:p-6 lg:p-8 flex flex-col justify-between h-full">
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon text-lg! sm:text-xl! lg:text-2xl!"
                >
                  Zero-Touch Enrolment
                </h3>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! max-w-md leading-relaxed"
                >
                  Simplify device setup with streamlined enrolment and configuration for faster deployment.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-3 mt-1.5 sm:mt-4">
              <button
                className={"relative aspect-square sm:aspect-[16/8] rounded-lg sm:rounded-2xl overflow-hidden border transition cursor-pointer\n                            border-prime-neon"}
              >
                <img
                  alt="Zero-Touch Enrolment"
                  decoding="async"
                  data-nimg="fill"
                  className="object-cover sm:hidden"
                  style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                  src="/site-assets/4a43330ac877dd735943.webp"
                 />
                <img
                  alt="Zero-Touch Enrolment"
                  decoding="async"
                  data-nimg="fill"
                  className="object-cover hidden sm:block"
                  style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                  src="/site-assets/ad8619217d7ba5d7289e.webp"
                 />
              </button>
              {relativeData.map((item, index) => (
                <Relative key={index} {...item} />
              ))}
            </div>
          </div>
        </section>
        <section
          className="relative overflow-hidden py-6 lg:py-11 bg-prime-black bg-[radial-gradient(ellipse_90%_55%_at_50%_45%,_color-mix(in_srgb,_var(--color-prime-neon)_38%,_transparent),_transparent_70%)]"
        >
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 px-0! sm:px-6! lg:px-8!">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon font-medium! lg:text-[58px]! text-center lg:text-left px-4 lg:px-0"
            >
              Tailored to fit your needs
            </h2>
            <div
              className="flex flex-col max-lg:landscape:grid max-lg:landscape:grid-cols-[1fr_1.7fr] max-lg:landscape:items-stretch lg:grid lg:grid-cols-[1fr_1.7fr] gap-3 lg:gap-8 lg:items-stretch mt-4 lg:mt-8"
            >
              <div
                className="order-2 max-lg:landscape:order-1 lg:order-1 flex flex-col lg:border-r lg:border-prime-neon/20"
              >
                <button
                  className="w-full text-left px-4 py-1.5 lg:px-5 lg:py-4 cursor-pointer transition border-l-2 bg-prime-neon/10 border-prime-neon"
                >
                  <span className="block text-xs text-prime-neon/40">
                    01
                  </span>
                  <span className="block text-white">
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed lg:font-medium lg:text-[22px]!"
                    >
                      Pre-installed Apps
                    </p>
                  </span>
                </button>
                {wFullData.map((item, index) => (
                  <WFull key={index} {...item} />
                ))}
              </div>
              <div
                className="order-1 max-lg:landscape:order-2 lg:order-2 relative aspect-square sm:aspect-[16/9] max-lg:landscape:aspect-auto lg:aspect-auto rounded-none sm:rounded-md overflow-hidden"
              >
                <img
                  alt="Pre-installed Apps"
                  decoding="async"
                  data-nimg="fill"
                  className="object-cover sm:hidden"
                  style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                  src="/site-assets/b0e4cc3cf7a196decd36.webp"
                 />
                <img
                  alt="Pre-installed Apps"
                  decoding="async"
                  data-nimg="fill"
                  className="hidden object-cover sm:block"
                  style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                  src="/site-assets/bd5ca6c2a52002fecb6a.webp"
                 />
                <div
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 to-transparent lg:hidden"
                  aria-hidden="true"
                 />
                <div className="absolute inset-0 flex flex-col justify-end p-5 lg:p-8 text-left max-w-xs">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug hidden lg:block text-prime-neon font-medium! lg:text-[39px]! leading-tight"
                  >
                    Pre-installed Apps
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 lg:text-white text-sm! lg:text-[14px]! mt-2"
                  >
                    Deploy devices with the apps your teams need, ready from day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="relative overflow-hidden py-9 lg:py-11 px-4 lg:px-0 bg-prime-black bg-[radial-gradient(ellipse_80%_50%_at_75%_65%,_color-mix(in_srgb,_var(--color-prime-neon)_30%,_transparent),_transparent_70%)]"
        >
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center font-medium! text-2xl! sm:text-5xl! lg:text-7xl!"
            >
              Devices built for every need
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/80 text-center mt-3 max-w-4xl mx-auto text-xs! sm:text-base! lg:text-xl!"
            >
              Primebook is a deep-tech computing company driving a new era of accessible, scalable technology with industry-first innovations, including PrimeOS, Operator AI, and PrimeX Cloud PC.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mt-8">
              <div
                className="relative rounded-2xl border border-white/20 bg-[#080a05] bg-gradient-to-b from-transparent to-prime-neon/10 overflow-hidden flex flex-col lg:block"
              >
                <div
                  className="relative h-[180px] sm:h-[240px] lg:absolute lg:z-10 lg:right-2 lg:top-1/2 lg:-translate-y-1/2 lg:h-[70%] lg:w-[42%]"
                >
                  <img
                    alt="Primebook 3 Max front view"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain p-4 sm:p-6 lg:hidden"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/a4760215036d608a98c7.webp"
                   />
                  <img
                    alt="Primebook 3 Max"
                    decoding="async"
                    data-nimg="fill"
                    className="hidden object-contain lg:block"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/fe0c3f055b6bc6264325.webp"
                   />
                </div>
                <div className="pb-4 sm:pb-6 lg:py-8 text-center lg:text-left">
                  <div className="px-4 sm:px-6 lg:px-8 lg:w-[58%]">
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon font-medium! text-lg! sm:text-2xl! xl:text-3xl! lg:whitespace-nowrap"
                    >
                      Primebook 3 Max
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/80 text-sm! sm:text-base! lg:text-sm! mt-2 sm:mt-3 lg:min-h-[3lh]"
                    >
                      The best-in-segment laptop for the ones who demand more from computing.
                    </p>
                  </div>
                  <ul
                    className="mt-3 lg:mt-5 px-4 sm:px-6 lg:px-8 py-3 bg-gradient-to-r from-prime-neon/20 via-prime-neon/10 to-transparent"
                  >
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -MediaTek Genio 720 Processor
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -15.6" Full HD IPS Display
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -Up to 12 Hours Battery Life
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -Latest PrimeOS
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="relative rounded-2xl border border-white/20 bg-[#080a05] bg-gradient-to-b from-transparent to-prime-neon/10 overflow-hidden flex flex-col lg:block"
              >
                <div
                  className="relative h-[180px] sm:h-[240px] lg:absolute lg:z-10 lg:right-2 lg:top-1/2 lg:-translate-y-1/2 lg:h-[70%] lg:w-[42%]"
                >
                  <img
                    alt="Primebook 3 Pro front view"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain p-4 sm:p-6 lg:hidden"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/c1c4833d657f0961d38e.webp"
                   />
                  <img
                    alt="Primebook 3 Pro"
                    decoding="async"
                    data-nimg="fill"
                    className="hidden object-contain lg:block"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/02d943617b5fcd4e503e.webp"
                   />
                </div>
                <div className="pb-4 sm:pb-6 lg:py-8 text-center lg:text-left">
                  <div className="px-4 sm:px-6 lg:px-8 lg:w-[58%]">
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon font-medium! text-lg! sm:text-2xl! xl:text-3xl! lg:whitespace-nowrap"
                    >
                      Primebook 3 Pro
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/80 text-sm! sm:text-base! lg:text-sm! mt-2 sm:mt-3 lg:min-h-[3lh]"
                    >
                      A portable powerhouse built for modern work, learning, and collaboration.
                    </p>
                  </div>
                  <ul
                    className="mt-3 lg:mt-5 px-4 sm:px-6 lg:px-8 py-3 bg-gradient-to-r from-prime-neon/20 via-prime-neon/10 to-transparent"
                  >
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -MediaTek Genio 720 Processor
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -14.1" Full HD IPS Display
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -Up to 14 Hours Battery Life
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[58%]"
                      >
                        -Latest PrimeOS
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="relative lg:col-span-2 rounded-2xl border border-white/20 bg-[#080a05] bg-gradient-to-b from-transparent to-prime-neon/10 overflow-hidden flex flex-col lg:block"
              >
                <div
                  className="relative mx-auto mt-6 w-[80%] max-w-md aspect-[3/2] lg:absolute lg:z-10 lg:mt-0 lg:right-10 lg:top-1/2 lg:-translate-y-1/2 lg:w-[36%] lg:max-w-none"
                >
                  <img
                    alt="PrimeTAB rear and front view"
                    width="2329"
                    height="1748"
                    decoding="async"
                    data-nimg="1"
                    className="absolute left-[38%] top-0 w-[62%] h-auto"
                    style={{"color": "transparent"}}
                    src="/site-assets/c37e8534912766baa4e7.webp"
                   />
                  <img
                    alt="PrimeTAB with a colourful display"
                    width="2572"
                    height="1936"
                    decoding="async"
                    data-nimg="1"
                    className="absolute left-0 top-[23%] w-[62%] h-auto"
                    style={{"color": "transparent"}}
                    src="/site-assets/d985fea5e6c42b638d89.webp"
                   />
                </div>
                <div className="pb-4 sm:pb-6 lg:py-8 text-center lg:text-left">
                  <div className="px-4 sm:px-6 lg:px-8 lg:w-[55%]">
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon font-medium! text-lg! sm:text-2xl! xl:text-3xl!"
                    >
                      PrimeTAB
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/80 text-sm! sm:text-base! lg:text-sm! mt-2 sm:mt-3"
                    >
                      Lightweight, touch-first computing designed for digital learning, training and mobility-driven workflows.
                    </p>
                  </div>
                  <ul
                    className="mt-3 lg:mt-5 px-4 sm:px-6 lg:px-8 py-3 bg-gradient-to-r from-prime-neon/20 via-prime-neon/10 to-transparent"
                  >
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[55%]"
                      >
                        Three Variants: P9, P10 and P11
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[55%]"
                      >
                        Display Sizes: 8.68", 10.1" and 10.95" High Definition Display
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[55%]"
                      >
                        {"Powered by MediaTek G85 & G99 Processor"}
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[55%]"
                      >
                        Up to 8GB RAM and 128GB Storage
                      </p>
                    </li>
                    <li>
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! lg:w-[55%]"
                      >
                        Powered by PrimeOS
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-9 lg:py-11">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-center text-prime-neon font-medium! text-2xl! sm:text-4xl! lg:text-6xl! mb-5 sm:mb-6 lg:mb-8"
            >
              We empowered
            </h2>
            <div
              className="relative overflow-hidden rounded-2xl border border-prime-neon/30 lg:border-0 bg-prime-black aspect-[2/3] md:aspect-[15/16] lg:aspect-[16/9] xl:aspect-[2/1]"
            >
              <img
                alt="Two Primebook laptops on neon green pedestals"
                decoding="async"
                data-nimg="fill"
                className="object-cover object-top lg:hidden"
                style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                src="/site-assets/1bfdb135d8435e31aa06.webp"
               />
              <img
                alt="Two Primebook laptops on neon green pedestals"
                decoding="async"
                data-nimg="fill"
                className="hidden object-cover object-left-top lg:block"
                style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                src="/site-assets/c2aac02cabea472cbcd9.webp"
               />
              <div
                className="absolute inset-0 flex flex-col justify-end gap-4 p-5 sm:p-6 lg:justify-between lg:p-7 xl:p-10"
              >
                <div
                  className="grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:w-[26%] lg:flex-col lg:gap-1 xl:gap-3 lg:self-end"
                >
                  <div
                    className="rounded-md border border-prime-neon/40 bg-black/40 px-3 py-2.5 text-center lg:text-left lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-2.5 "
                  >
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon md:[font-family:var(--font-heading)]! text-lg! sm:text-xl! lg:text-2xl! leading-none"
                    >
                      100,000+
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 text-[10px]! sm:text-[11px]! mt-1"
                    >
                      Users Empowered
                    </p>
                  </div>
                  <div
                    className="rounded-md border border-prime-neon/40 bg-black/40 px-3 py-2.5 text-center lg:text-left lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-2.5 lg:bg-gradient-to-r lg:from-black/70 lg:to-transparent lg:-mr-10"
                  >
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon md:[font-family:var(--font-heading)]! text-lg! sm:text-xl! lg:text-2xl! leading-none"
                    >
                      500+
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 text-[10px]! sm:text-[11px]! mt-1"
                    >
                      {"Institutions & Businesses"}
                    </p>
                  </div>
                  <div
                    className="rounded-md border border-prime-neon/40 bg-black/40 px-3 py-2.5 text-center lg:text-left lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-2.5 "
                  >
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon md:[font-family:var(--font-heading)]! text-lg! sm:text-xl! lg:text-2xl! leading-none"
                    >
                      4.5 ★
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 text-[10px]! sm:text-[11px]! mt-1"
                    >
                      User Ratings
                    </p>
                  </div>
                  <div
                    className="rounded-md border border-prime-neon/40 bg-black/40 px-3 py-2.5 text-center lg:text-left lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-2.5 "
                  >
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon md:[font-family:var(--font-heading)]! text-lg! sm:text-xl! lg:text-2xl! leading-none"
                    >
                      Pan-India
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 text-[10px]! sm:text-[11px]! mt-1"
                    >
                      Deployments Across Sectors
                    </p>
                  </div>
                </div>
                <div
                  className="flex flex-col items-center gap-2 text-center sm:gap-3 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:text-left"
                >
                  <div className="lg:max-w-md">
                    <h3
                      className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon md:[font-family:var(--font-heading)]! text-base! sm:text-lg! xl:text-xl!"
                    >
                      Customer success stories
                    </h3>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! sm:text-sm! mt-1 sm:mt-2 transition-opacity duration-300 opacity-100"
                    >
                      “Primebook has helped us strengthen digital classrooms at scale, giving students access to reliable technology and creating more opportunities for digital learning.”
                    </p>
                    <p
                      className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon italic text-xs! sm:text-sm! xl:text-base! mt-1 transition-opacity duration-300 opacity-100"
                    >
                      -Education Initiative-
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-1 w-full">
                    <button
                      aria-label="Show testimonial 1"
                      className="h-6 -my-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block h-2 rounded-full transition-all w-6 bg-prime-neon" />
                    </button>
                    <button
                      aria-label="Show testimonial 2"
                      className="h-6 -my-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
                    </button>
                    <button
                      aria-label="Show testimonial 3"
                      className="h-6 -my-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-9 lg:py-11">
          <h2
            className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium"
            style={{"lineHeight": "1"}}
          >
            Trusted. Awarded.
            <br />
            Built for India
          </h2>
          <div className="mt-8 border-y-2 border-prime-neon py-6 overflow-hidden bg-[#0d1500]">
            <Flex2 />
          </div>
        </section>
        <section className="py-9 lg:py-11">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center font-medium!"
              style={{"lineHeight": "1"}}
            >
              Primebook in the news.
              <br />
              Leading the charge
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-center mt-3"
              style={{"lineHeight": "1"}}
            >
              Recognised by leading media and industry voices for innovation,
              <br />
              growth, and impact in computing.
            </p>
            <Grid />
          </div>
        </section>
        <section className="py-9 lg:py-11">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-2xl mx-auto">
              <button
                type="button"
                className="group w-full py-6 sm:py-0 sm:aspect-[4/3] rounded-2xl border border-prime-neon/40 bg-prime-neon/8 px-3 sm:px-8 flex flex-col items-center justify-center gap-3 sm:gap-5 cursor-pointer transition-colors hover:bg-prime-neon/15 hover:border-prime-neon/70"
              >
                <img
                  alt="Enquire with us"
                  aria-hidden="true"
                  width="100"
                  height="100"
                  decoding="async"
                  data-nimg="1"
                  className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
                  style={{"color": "transparent"}}
                  src="/site-assets/4c7baafb8defd2a2411d.webp"
                 />
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white text-center text-lg! sm:text-xl! lg:text-2xl!"
                >
                  Enquire with us
                </h3>
                <div className="rounded-full border border-prime-neon/30 p-2.5">
                  <span
                    className="font-prime-body inline-flex items-center gap-2 rounded-full border border-prime-neon px-4 py-2 text-sm text-prime-neon transition-colors group-hover:bg-prime-neon group-hover:text-prime-black"
                  >
                    Click here
                    <span className="relative inline-flex h-4 w-4 items-center justify-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-right absolute h-4 w-4 transition-opacity duration-200 group-hover:opacity-0"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right absolute h-4 w-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                  </span>
                </div>
              </button>
              <button
                type="button"
                className="group w-full py-6 sm:py-0 sm:aspect-[4/3] rounded-2xl border border-prime-neon/40 bg-prime-neon/8 px-3 sm:px-8 flex flex-col items-center justify-center gap-3 sm:gap-5 cursor-pointer transition-colors hover:bg-prime-neon/15 hover:border-prime-neon/70"
              >
                <img
                  alt="Partner with us"
                  aria-hidden="true"
                  width="100"
                  height="100"
                  decoding="async"
                  data-nimg="1"
                  className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
                  style={{"color": "transparent"}}
                  src="/site-assets/d0d5081ea447dc2663d9.webp"
                 />
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white text-center text-lg! sm:text-xl! lg:text-2xl!"
                >
                  Partner with us
                </h3>
                <div className="rounded-full border border-prime-neon/30 p-2.5">
                  <span
                    className="font-prime-body inline-flex items-center gap-2 rounded-full border border-prime-neon px-4 py-2 text-sm text-prime-neon transition-colors group-hover:bg-prime-neon group-hover:text-prime-black"
                  >
                    Click here
                    <span className="relative inline-flex h-4 w-4 items-center justify-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-right absolute h-4 w-4 transition-opacity duration-200 group-hover:opacity-0"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-up-right absolute h-4 w-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
