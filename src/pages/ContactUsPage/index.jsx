import { PageFrame, preventSubmit } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Relative from "./Relative.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Contact Primebook Team",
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
    }
  ]
};

const flexData = [
  {"href1": "#ways-to-reach-us", "alt1": "Hand tapping icon for getting in touch with the Primebook team", "src1": "/site-assets/a8a59c935f757a7fd7e4.svg", "text1": "Get in Touch", "text2": "Connect with our team"},
  {"href1": "#warranty-check", "alt1": "Headset icon for quick Primebook support", "src1": "/site-assets/d8c5afc54485bee4d257.svg", "text1": "Get Quick Support", "text2": "Instant help with how-tos & warranty"},
  {"href1": "#contact-form", "alt1": "Page and pen icon for writing to the Primebook team", "src1": "/site-assets/a63456f61c739bb9ea63.svg", "text1": "Write to Us", "text2": "Send us your queries"},
];

function Flex({ href1, alt1, src1, text1, text2 }) {
  return (
    <a
      href={href1}
      className="flex min-w-0 max-w-[calc(var(--u)*20)] flex-1 flex-col items-center justify-start rounded-[calc(var(--u)*1.4)] border border-prime-neon bg-[#1E1E1E]/40 px-[calc(var(--u)*0.5)] py-[calc(var(--u)*1.6)] text-center transition-colors hover:bg-prime-neon-faint wide:h-[8.4vw] wide:w-[14.17vw] wide:max-w-none wide:flex-none wide:rounded-[0.7vw] wide:px-[0.5vw] wide:pb-0 wide:pt-[0.9vw]"
    >
      <img
        alt={alt1}
        width="35"
        height="35"
        decoding="async"
        data-nimg="1"
        className="h-[max(12px,calc(var(--u)*2.6))] w-auto wide:h-[2.45vw]"
        style={{"color": "transparent"}}
        src={src1}
       />
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon font-semibold! mt-[calc(var(--u)*0.6)] !text-[length:max(10px,calc(var(--u)*1.42))] !leading-[1.2] wide:mt-[0.6vw] wide:!text-[1.35vw]"
      >
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-light! !text-[length:max(8px,calc(var(--u)*1.12))] !leading-[1.2] wide:!text-[1.07vw]"
      >
        {text2}
      </p>
    </a>
  );
}

const roundedLgData = [
  {"href1": "https://www.youtube.com/watch?v=rJNbGDOjmk4", "label1": "Open How To Use PrimeOS | Primebook on YouTube", "text1": "How To Use PrimeOS | Primebook"},
  {"href1": "https://www.youtube.com/watch?v=sDrte1BdKkU", "label1": "Open How to Code on Primebook 2 on YouTube", "text1": "How to Code on Primebook 2"},
  {"href1": "https://www.youtube.com/watch?v=ZIHAK1wdz00", "label1": "Open How To Install Apps On Primebook 2 | Complete Guide on YouTube", "text1": "How To Install Apps On Primebook 2 | Complete Guide"},
  {"href1": "https://www.youtube.com/watch?v=UX2GuPv0CRY", "label1": "Open How To Get Unavailable Apps | Primebook on YouTube", "text1": "How To Get Unavailable Apps | Primebook"},
  {"href1": "https://www.youtube.com/watch?v=NOSHwZRqzR8", "label1": "Open How to install & set up PrimeX Cloud PC on Primebook 2 on YouTube", "text1": "How to install & set up PrimeX Cloud PC on Primebook 2"},
  {"href1": "https://www.youtube.com/watch?v=wDksq0JqQec", "label1": "Open How to Use Microsoft Office on Primebook 2 | Complete Guide on YouTube", "text1": "How to Use Microsoft Office on Primebook 2 | Complete Guide"},
  {"href1": "https://www.youtube.com/watch?v=313WZrJnZCk", "label1": "Open How To Setup Keymapping | Primebook on YouTube", "text1": "How To Setup Keymapping | Primebook"},
];

function RoundedLg({ href1, label1, text1 }) {
  return (
    <a
      href={href1}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label1}
      className="rounded-lg border border-prime-neon inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm max-w-[280px] bg-transparent hover:bg-prime-neon-faint transition-colors"
    >
      <span className="truncate text-prime-neon">
        {text1}
      </span>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-square-arrow-out-up-right size-3.5 text-prime-neon shrink-0"
        aria-hidden="true"
      >
        <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
        <path d="m21 3-9 9" />
        <path d="M15 3h6v6" />
      </svg>
    </a>
  );
}

const relative2Data = [
  {"id1": "fullName", "type1": "text", "name1": "fullName", "htmlFor1": "fullName", "text1": "Full Name *"},
  {"id1": "email", "type1": "email", "name1": "email", "htmlFor1": "email", "text1": "Your Email *"},
  {"id1": "phone", "type1": "number", "name1": "phone", "htmlFor1": "phone", "text1": "Phone *"},
  {"id1": "subject", "type1": "text", "name1": "subject", "htmlFor1": "subject", "text1": "Subject *"},
];

function Relative2({ id1, type1, name1, htmlFor1, text1 }) {
  return (
    <div className="relative ">
      <input
        id={id1}
        type={type1}
        placeholder=" "
        required
        className="peer w-full bg-transparent border-0 border-b border-white/15 pt-6 pb-2 text-white text-base outline-none focus:border-prime-neon transition-colors"
        name={name1}
       />
      <label
        htmlFor={htmlFor1}
        className="absolute left-0 top-6 text-white/50 text-base transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-focus:tracking-[0.14em] peer-focus:uppercase peer-focus:text-prime-neon peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-prime-neon"
      >
        {text1}
      </label>
    </div>
  );
}

const swiperSlideData = [
  {"text1": "Muzaffer", "text2": "Primebook customer support is very fast and professional. For the past year, whenever I’ve needed support, it has been available right away. My issues are resolved with detailed assistance. Highly professional service and very reliable support. Love it!"},
  {"text1": "Durgam Kishor", "text2": "Excellent customer support! The representative was polite, patient and resolved my issue quickly. They explained everything clearly and made the entire process smooth. I’m very satisfied with the service and appreciate the professional assistance."},
  {"text1": "Aman Sharma", "text2": "The customer support representative answered my questions very well and explained the issue clearly. I was a little upset about the problem initially, but he handled my concern patiently and guided me through the solution. I really appreciated the way he resolved my issue."},
];

function SwiperSlide({ text1, text2 }) {
  return (
    <div className="swiper-slide h-auto!">
      <div className="relative flex h-full flex-col pt-4">
        <div
          className="absolute right-0 top-0 z-10 flex items-center gap-2 rounded-full bg-prime-neon py-1 pl-1 pr-4 sm:gap-2.5 sm:pr-5"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0C0C0B] sm:h-8 sm:w-8">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-white sm:h-[18px] sm:w-[18px]">
              <path
                d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.5-8 5.5V22h16v-2.5c0-3-3.6-5.5-8-5.5Z"
               />
            </svg>
          </span>
          <span
            className="font-prime-display text-sm font-semibold text-black sm:text-base min-[100rem]:text-[max(16px,1vw)]"
          >
            {text1}
          </span>
        </div>
        <div
          className="flex flex-1 flex-col rounded-2xl border border-prime-neon/60 bg-gradient-to-br from-[#243300]/90 via-[#0C1200]/85 to-black/70 p-4 pt-5 text-left sm:p-5 sm:pt-6 min-[100rem]:p-7 min-[100rem]:pt-8"
        >
          <svg viewBox="0 0 24 18" aria-hidden="true" className="h-4 w-5 shrink-0 fill-white/85 sm:h-5 sm:w-6">
            <path
              d="M0 18V9.6C0 4.3 3.1 0.7 8.2 0l1 2.6C6.1 3.6 4.4 5.6 4.3 8.4H9V18H0Zm14 0V9.6c0-5.3 3.1-8.9 8.2-9.6l1 2.6c-3.1 1-4.8 3-4.9 5.8H23V18H14Z"
             />
          </svg>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1.5 block text-[11px]! leading-[1.45]! text-white/75 line-clamp-4 sm:text-[11.5px]! lg:text-xs! min-[100rem]:text-[max(12px,0.82vw)]!"
          >
            {text2}
          </p>
          <div className="mt-auto pt-3">
            <div className="flex gap-0.5 text-[11px] leading-none">
              <span className="relative text-prime-neon/30">
                ★
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden text-prime-neon"
                  style={{"width": "100%"}}
                  aria-hidden="true"
                >
                  ★
                </span>
              </span>
              <span className="relative text-prime-neon/30">
                ★
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden text-prime-neon"
                  style={{"width": "100%"}}
                  aria-hidden="true"
                >
                  ★
                </span>
              </span>
              <span className="relative text-prime-neon/30">
                ★
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden text-prime-neon"
                  style={{"width": "100%"}}
                  aria-hidden="true"
                >
                  ★
                </span>
              </span>
              <span className="relative text-prime-neon/30">
                ★
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden text-prime-neon"
                  style={{"width": "100%"}}
                  aria-hidden="true"
                >
                  ★
                </span>
              </span>
              <span className="relative text-prime-neon/30">
                ★
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden text-prime-neon"
                  style={{"width": "100%"}}
                  aria-hidden="true"
                >
                  ★
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactUsPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main className="bg-prime-neon-glow overflow-hidden">
        <section
          className="relative isolate flex min-h-svh flex-col overflow-hidden [--u:min(1vw,0.46svh)] sm:[--u:min(1vw,0.75svh)]"
        >
          <picture>
            <source
              media="(min-width: 1280px), (min-width: 568px) and (orientation: landscape)"
              srcSet="/site-assets/a145ab331d6deabd3a7d.webp"
             />
            <source media="(min-width: 640px)" srcSet="/site-assets/3b2b49483a13b76eec0a.webp" />
            <img
              src="/site-assets/81d74cf106c3e3a41938.webp"
              alt="Primebook customer support — woman with headphones holding a Primebook laptop under a skylight"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
             />
          </picture>
          <div
            className="absolute inset-y-0 left-0 -z-10 hidden w-[72%] bg-gradient-to-r from-black/90 via-black/50 to-transparent wide:block"
           />
          <div className="px-[9.4vw] pt-[calc(71px+var(--u)*9)] sm:pt-28 wide:px-[10.35vw] wide:pt-[24svh]">
            <h1
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon max-w-[calc(var(--u)*60)] !text-[length:calc(var(--u)*9.2)] !leading-[1.02] wide:max-w-none wide:!text-[5.55vw] wide:!leading-none"
            >
              {"Somethings up? "}
              <br className="hidden wide:block" />
              {" Or just exploring"}
            </h1>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white mt-2 !text-[length:max(12px,calc(var(--u)*2.75))] wide:!text-[2.3vw] wide:!leading-[1.32]"
            >
              {"Skip the queue & get instant help."}
            </p>
          </div>
          <div
            className="mt-auto flex items-center gap-[calc(var(--u)*2.5)] pt-10 pb-[9.4svh] pl-[9.4vw] pr-[7.8vw] wide:gap-[2.2vw] wide:px-[10.35vw] wide:pb-[9svh]"
          >
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed shrink-0 text-white !text-[length:max(11px,calc(var(--u)*2.93))] !leading-[1.2] wide:!text-[2.5vw]"
            >
              {"Where can "}
              <br />
              {" we take you?"}
            </p>
            <svg
              viewBox="0 0 119 8"
              aria-hidden="true"
              className="w-[calc(var(--u)*9.6)] shrink-0 text-white wide:w-[8.25vw]"
            >
              <path d="M0 4h117M112 0.5l5.5 3.5-5.5 3.5" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div
              className="ml-auto flex min-w-0 flex-1 justify-end gap-[calc(var(--u)*0.9)] wide:flex-none wide:gap-[0.83vw]"
            >
              {flexData.map((item, index) => (
                <Flex key={index} {...item} />
              ))}
            </div>
          </div>
        </section>
        <section className="px-6 pt-6 lg:pt-12">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon"
            >
              Where can we help?
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-0 lg:gap-4 pt-6">
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10] max-lg:border-r max-lg:border-prime-neon/50 max-lg:border-b max-lg:border-prime-neon/50"
              >
                <img
                  alt={"Order & Delivery icon"}
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/1f2f6b8797517cb20e0e.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    {"Order & Delivery"}
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Track, update, or resolve your order.
                  </p>
                </div>
              </div>
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10] max-lg:border-b max-lg:border-prime-neon/50"
              >
                <img
                  alt="Technical Support icon"
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/6dc58bac1647d20ba90e.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    Technical Support
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Hardware or software, we’ve got you covered.
                  </p>
                </div>
              </div>
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10] max-lg:border-r max-lg:border-prime-neon/50 max-lg:border-b max-lg:border-prime-neon/50"
              >
                <img
                  alt="Warranty Support icon"
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/deb8b0980ee8425491e2.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    Warranty Support
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Avail, renew, or get help with your warranty.
                  </p>
                </div>
              </div>
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10] max-lg:border-b max-lg:border-prime-neon/50"
              >
                <img
                  alt="Bulk / Business Enquiries icon"
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/5eebaa657790f3f7fc60.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    Bulk / Business Enquiries
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Get cutting-edge tech at scale.
                  </p>
                </div>
              </div>
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10] max-lg:border-r max-lg:border-prime-neon/50"
              >
                <img
                  alt="Partnership Enquiries icon"
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/4d767faf230d3be79540.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    Partnership Enquiries
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Let’s build something together.
                  </p>
                </div>
              </div>
              <div
                className="p-5 flex flex-col items-center text-center gap-2 lg:rounded-2xl lg:border lg:border-prime-neon lg:p-5 lg:shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:text-left lg:gap-4 lg:bg-[#2f3f10]"
              >
                <img
                  alt="Pre-Purchase Guidance icon"
                  width="56"
                  height="56"
                  decoding="async"
                  data-nimg="1"
                  className="size-14 lg:size-14 shrink-0"
                  style={{"color": "transparent"}}
                  src="/site-assets/8fc390c070b9fc4bbe72.gif"
                 />
                <div className="min-w-0">
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon !font-prime-heading !font-medium !text-[18px] sm:!text-base lg:!text-[20px] !leading-[1.15] mb-1 lg:mb-1.5"
                  >
                    Pre-Purchase Guidance
                  </h3>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 !font-prime-heading !font-normal text-[11px] sm:text-xs lg:!text-[14px] !leading-[1.35]"
                  >
                    Get help choosing the right Primebook for you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="ways-to-reach-us" className="scroll-mt-[71px] px-6 pt-6 lg:scroll-mt-[83px] lg:pt-12">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="relative">
              <h2
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon"
              >
                How you can contact us ?
              </h2>
            </div>
            <Relative />
          </div>
        </section>
        <section id="warranty-check" className="scroll-mt-[71px] px-6 pt-6 lg:scroll-mt-[83px] lg:pt-12">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div
              className="rounded-2xl border border-prime-neon p-4 lg:p-6 overflow-hidden"
              style={{"background": "radial-gradient(ellipse at top left, rgba(183,255,0,0.28) 0%, transparent 55%), radial-gradient(ellipse at bottom right, rgba(183,255,0,0.28) 0%, transparent 55%), #0a1408"}}
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
              >
                Get a Quick Support
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-sm mt-1"
              >
                Troubleshoot Your Primebook
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 text-prime-neon mt-3">
                {roundedLgData.map((item, index) => (
                  <RoundedLg key={index} {...item} />
                ))}
              </div>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-6"
              >
                Check Your Warranty
              </p>
              <span
                className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed block text-white/70 mt-1"
              >
                Use your serial number to check warranty coverage and validity.
              </span>
              <form className="flex flex-row items-center justify-between gap-3 mt-3" onSubmit={preventSubmit}>
                <input
                  type="text"
                  placeholder="Enter your Serial Key"
                  aria-label="Primebook serial number"
                  required
                  className="w-full sm:w-3/5 lg:w-2/3 xl:w-3/4 rounded-xl border border-prime-neon bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
                  name="serialkey"
                  defaultValue=""
                 />
                <button
                  className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed shrink-0 whitespace-nowrap"
                >
                  Submit Now
                </button>
              </form>
              <div aria-live="polite" />
            </div>
          </div>
        </section>
        <section
          id="contact-form"
          className="scroll-mt-[71px] px-6 pt-6 pb-6 lg:scroll-mt-[83px] lg:pt-12 lg:pb-12"
        >
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div>
              <h2
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center sm:text-left"
              >
                Tell us what’s up?
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-center sm:text-left"
              >
                Shoot us your question, query, confusion or anything
                <br />
                you feel. We’ll get back within 24 hours. No chasing needed.
              </p>
              <div
                className="relative mt-6 overflow-hidden rounded-2xl border border-prime-neon p-8 lg:p-12  bg-[radial-gradient(ellipse_at_bottom_right,rgba(183,255,0,0.18),transparent_60%)]"
              >
                <form className="grid sm:grid-cols-2 gap-y-6 gap-x-8" onSubmit={preventSubmit}>
                  <input type="hidden" name="_subject" />
                  <input type="hidden" name="_captcha" />
                  {relative2Data.map((item, index) => (
                    <Relative2 key={index} {...item} />
                  ))}
                  <div className="relative sm:col-span-2">
                    <textarea
                      id="message"
                      name="message"
                      placeholder=" "
                      required
                      rows="3"
                      className="peer w-full bg-transparent border-0 border-b border-white/15 pt-6 pb-2 text-white text-base outline-none focus:border-prime-neon transition-colors resize-none"
                      defaultValue=""
                     />
                    <label
                      htmlFor="message"
                      className="absolute left-0 top-6 text-white/50 text-base transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-focus:tracking-[0.14em] peer-focus:uppercase peer-focus:text-prime-neon peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-prime-neon"
                    >
                      Message *
                    </label>
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed "
                    >
                      Submit Now
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="pb-6 lg:pb-12">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 px-6 lg:px-8">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon"
            >
              Real Stories. Real Feedback.
            </h2>
            <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70">
              Hear directly from our happy customers.
            </p>
          </div>
          <div className="pt-6">
            <div className="swiper w-full">
              <div className="swiper-wrapper">
                {swiperSlideData.map((item, index) => (
                  <SwiperSlide key={index} {...item} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
