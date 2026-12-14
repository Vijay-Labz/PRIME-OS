import { PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import MxAuto from "./MxAuto.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "About Primebook - Our Journey in Computing",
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

const swiperSlideData = [
  {"text1": "Ravi Saxena", "text2": "Perfect machine for managers.", "text3": "The build quality is amazing. The price is perfect, and it’s incredible. It is much better for any office-related task, media task, or web browsing."},
  {"text1": "Sanjeev", "text2": "Excellent yet economical!", "text3": "Great laptop for daily use with smooth performance and fast boot time. Value-for-money product with amazing build quality and battery life."},
  {"text1": "Rishikesh", "text2": "Must-buy for daily light use.", "text3": "This is an awesome laptop and a great value for what it offers. It's lightweight, durable, and has a sleek, hinge-less design. It runs very smoothly."},
];

function SwiperSlide({ text1, text2, text3 }) {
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
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 block text-[13px]! font-medium leading-[1.35]! text-prime-neon sm:text-[14px]! lg:text-[15px]! min-[100rem]:text-[max(15px,1vw)]!"
          >
            {text2}
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1.5 block text-[11px]! leading-[1.45]! text-white/75 line-clamp-4 sm:text-[11.5px]! lg:text-xs! min-[100rem]:text-[max(12px,0.82vw)]!"
          >
            {text3}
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

export default function AboutUsPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main>
        <section
          className="relative mt-20 flex flex-col overflow-hidden wide:block wide:h-[calc(100svh-5rem)] wide:min-h-[35rem]"
        >
          <div className="relative order-last aspect-[2007/2863] wide:absolute wide:inset-0 wide:aspect-auto">
            <picture>
              <source
                media="(min-width: 1280px), (min-width: 568px) and (orientation: landscape)"
                srcSet="/site-assets/038aa880b48caf1de0ee.webp"
               />
              <img
                src="/site-assets/efcf8319d9b64e61cc48.webp"
                alt="Two Primebook laptops floating in a dark corridor lit by green ceiling lights"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
               />
            </picture>
          </div>
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 absolute inset-x-0 top-0 z-10 pt-[9vw] pb-6 text-center sm:pt-12 sm:pb-8 wide:relative wide:!max-w-none wide:!pl-[10.5vw] wide:pt-0 wide:pb-0 wide:text-left wide:flex wide:h-full wide:flex-col wide:justify-center"
          >
            <h1
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon !text-[min(8.6vw,3.5rem)] !leading-[1.05] wide:!text-[min(6.5vw,5.5rem)] wide:!leading-[0.95]"
            >
              {"Forever "}
              <br className="hidden wide:block" />
              Prime.
              <br />
              <span className="text-white">
                {"Forever "}
                <br className="hidden wide:block" />
                Different
              </span>
            </h1>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-3 !text-[clamp(12px,3vw,18px)] !leading-[1.3] wide:mt-12 wide:!text-[clamp(18px,1.6vw,24px)] wide:!leading-[1.3]"
            >
              This is not a laptop brand. This is how computing
              <br />
              should feel in 2026
            </p>
          </div>
        </section>
        <section
          className="bg-[radial-gradient(ellipse_75%_60%_at_50%_50%,rgba(130,180,0,0.45),transparent_75%)] py-16 sm:py-20 lg:pt-[16.5rem] lg:pb-[11rem]"
        >
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8 lg:!max-w-[86rem] lg:!px-12"
          >
            <div
              className="relative mx-auto flex max-w-[34rem] flex-col items-center text-center lg:block lg:aspect-[2664/1560] lg:max-w-none lg:text-left lg:@container"
            >
              <span className="absolute -top-14 -left-8 hidden size-3 bg-prime-neon lg:block" />
              <span className="absolute -top-14 -right-7 hidden size-3 bg-prime-neon lg:block" />
              <span className="absolute -bottom-16 -left-8 hidden size-3 bg-prime-neon lg:block" />
              <span className="absolute -right-7 -bottom-16 hidden size-3 bg-prime-neon lg:block" />
              <div
                className="relative order-2 mt-8 aspect-[550/702] w-[88%] overflow-hidden rounded-2xl shadow-[9px_9px_0_rgba(183,255,0,0.5)] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:w-auto lg:rounded-[28px] lg:shadow-[16px_16px_0_rgba(183,255,0,0.5)]"
              >
                <picture>
                  <source media="(min-width: 1024px)" srcSet="/site-assets/726f976eafb16abe0412.webp" />
                  <img
                    src="/site-assets/2912483b85af29723b99.webp"
                    alt="Primebook's two founders in dark suits, one seated and one standing"
                    decoding="async"
                    aria-hidden="false"
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 opacity-100"
                   />
                </picture>
                <picture>
                  <source media="(min-width: 1024px)" srcSet="/site-assets/5347b72cb7ce48b4ef73.webp" />
                  <img
                    src="/site-assets/7e9434c1d39dfb98e910.webp"
                    alt="The Primebook team on the Shark Tank India stage holding cheques beside the Primebook board"
                    decoding="async"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 opacity-0"
                   />
                </picture>
                <picture>
                  <source media="(min-width: 1024px)" srcSet="/site-assets/bec2be4742f217c06c38.webp" />
                  <img
                    src="/site-assets/aa31c9647d44411146c5.webp"
                    alt="A Primebook laptop beside the DeepTech Startup of the Year winner trophy on a boardroom table"
                    decoding="async"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 opacity-0"
                   />
                </picture>
              </div>
              <div className="contents lg:absolute lg:top-[17%] lg:right-[5%] lg:left-[54%] lg:block">
                <div className="order-1">
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium !text-[12px] sm:!text-[14px] lg:!text-[1.69cqw]"
                  >
                    WHERE IT ALL BEGAN?
                  </p>
                  <h2
                    className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon mt-1 !font-medium !text-[min(9.3vw,3.25rem)] !leading-none lg:mt-2 lg:!text-[5.19cqw]"
                  >
                    Built for
                    <br />
                    the generation
                  </h2>
                </div>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed order-4 text-white/90 mt-8 !text-[13px] !leading-[1.75] sm:max-w-[30rem] sm:!text-[15px] sm:!leading-[1.9] lg:mt-7 lg:max-w-none lg:!text-[1.47cqw] lg:!leading-[1.75]"
                >
                  Contrary to earlier beliefs, The world didn’t move to desktops. It moved to apps that are fast, simple, always ready. Today, technology is app-driven.
                  <br />
                  But laptops haven’t caught up. They’re still heavy, complex, and built for workflows that no longer fit how people work.
                  <br />
                  There’s where Primebook entered.
                  <br />
                  Instead of upgrading the old system, we chose to rebuild it, creating laptops designed around the app ecosystem, for a faster, simpler, uninterrupted way to work
                </p>
              </div>
              <div
                className="order-3 mt-8 inline-flex max-w-full items-center rounded-full border border-prime-neon/30 bg-black p-1 shadow-[0_0_14px_rgba(183,255,0,0.25)] lg:absolute lg:bottom-[11%] lg:left-[4.7%] lg:mt-0"
              >
                <button
                  type="button"
                  aria-pressed="true"
                  className="cursor-pointer whitespace-nowrap rounded-full px-[min(2.2vw,1rem)] py-2 font-prime-body text-prime-neon text-[min(2.4vw,11px)] leading-none transition-colors lg:px-[1.8cqw] lg:py-[1.35cqw] lg:text-[1.13cqw] bg-prime-neon/20"
                >
                  Founded by 2 Ex-IITians
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="cursor-pointer whitespace-nowrap rounded-full px-[min(2.2vw,1rem)] py-2 font-prime-body text-prime-neon text-[min(2.4vw,11px)] leading-none transition-colors lg:px-[1.8cqw] lg:py-[1.35cqw] lg:text-[1.13cqw] hover:bg-prime-neon/10"
                >
                  Shark Tank Season 2
                </button>
                <button
                  type="button"
                  aria-pressed="false"
                  className="cursor-pointer whitespace-nowrap rounded-full px-[min(2.2vw,1rem)] py-2 font-prime-body text-prime-neon text-[min(2.4vw,11px)] leading-none transition-colors lg:px-[1.8cqw] lg:py-[1.35cqw] lg:text-[1.13cqw] hover:bg-prime-neon/10"
                >
                  India’s finest deep tech
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="relative overflow-hidden bg-prime-black pb-16 lg:min-h-[56.8vw] lg:pb-0">
          <div className="relative aspect-[2008/2522] sm:aspect-square lg:absolute lg:inset-0 lg:aspect-auto">
            <picture>
              <source media="(min-width: 1024px)" srcSet="/site-assets/9505f776ed308e7d6840.webp" />
              <img
                src="/site-assets/6a451568aa76fac60f71.webp"
                alt="Primebook laptop running PrimeOS with the app drawer and quick settings open, on a purple-lit desk"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
               />
            </picture>
          </div>
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-7 pt-10 sm:!px-10 lg:!max-w-none lg:!px-0 lg:!pl-[15.8vw] lg:pt-[6vw] xl:pt-[7.8vw] lg:pb-[5vw]"
          >
            <div
              className="mx-auto max-w-xl text-center sm:max-w-lg text-white lg:relative lg:mx-0 lg:max-w-none lg:text-left"
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug absolute inset-x-0 top-[9vw] px-6 text-prime-neon !font-medium !text-[min(5.45vw,2.5rem)] !leading-[1.15] sm:top-12 lg:static lg:mb-[2vw] lg:px-0 lg:!text-[3.2vw] lg:!leading-[1.13]"
              >
                PrimeOS,
                <br />
                india’s first operating system
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed !text-[13px] !leading-[1.9] sm:!text-[15px] sm:!leading-[2] lg:max-w-[33vw] lg:!text-[max(11px,0.94vw)] lg:!leading-[1.75] xl:!leading-[2]"
              >
                We didn’t stop at building a modern laptop, we redefined how it performs.
                <br />
                PrimeOS, built on Android, combines simplicity and flexibility with access to the entire app ecosystem, making computing faster and more intuitive.
                <br />
                With seamless multitasking and keyboard-first workflows, it brings a true desktop experience to Android.
                <br />
                In 2025, PrimeOS expanded with Cloud PC, enabling access to Windows and Linux. In 2026, it introduced India’s first Operator AI, PrimeAGNT, capable of executing end-to-end tasks with a single command.
                <br />
                PrimeOS isn’t built on complexity.
                <br />
                It’s built for how this generation actually computes, fast, simple, and powerful.
              </p>
              <div className="mt-14 lg:mt-[2.5vw] xl:mt-[4.5vw]">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon font-medium !text-[15px] lg:!text-[max(14px,1.25vw)]"
                >
                  Our belief
                </p>
                <span
                  className="mx-auto mt-2 block h-px w-[60%] bg-[linear-gradient(90deg,transparent,#b7ff00,transparent)] lg:mx-0 lg:w-full lg:max-w-[26.5vw] lg:min-w-[16rem] lg:bg-[linear-gradient(90deg,#b7ff00,transparent)]"
                 />
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-3 text-white/90 !text-[13px] !leading-[1.55] lg:!text-[max(11px,0.94vw)]"
                >
                  We don’t believe in gatekeeping or overcomplicating tech.
                  <br />
                  Tech should adapt to people. Not the other way around.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-prime-black pt-16 pb-12 sm:pt-20 sm:pb-14 lg:pt-28 lg:pb-20">
          <MxAuto />
        </section>
        <section className="bg-prime-black pb-16 sm:pb-20 lg:pb-24">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8">
            <ul className="flex justify-center gap-3 sm:gap-4 lg:gap-5">
              <li
                className="flex w-[calc(50%-0.375rem)] max-w-[18.5rem] flex-col items-center justify-center rounded-xl border border-prime-neon/60 bg-[#212318] px-3 py-4 text-center sm:py-5 lg:rounded-2xl lg:py-6"
              >
                <p
                  className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-prime-neon !font-semibold !leading-none !text-[26px] sm:!text-[36px] lg:!text-[46px]"
                >
                  100,000+
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1.5 text-white !text-[11px] sm:!text-[13px] lg:mt-2 lg:!text-[15px]"
                >
                  {"Users & growing"}
                </p>
              </li>
              <li
                className="flex w-[calc(50%-0.375rem)] max-w-[18.5rem] flex-col items-center justify-center rounded-xl border border-prime-neon/60 bg-[#212318] px-3 py-4 text-center sm:py-5 lg:rounded-2xl lg:py-6"
              >
                <p
                  className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-prime-neon !font-semibold !leading-none !text-[26px] sm:!text-[36px] lg:!text-[46px]"
                >
                  4.4
                </p>
                <div className="mt-1 flex gap-0.5" role="img" aria-label="Five star rating">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-star size-2.5 fill-prime-neon text-prime-neon sm:size-3 lg:size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                     />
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
                    className="lucide lucide-star size-2.5 fill-prime-neon text-prime-neon sm:size-3 lg:size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                     />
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
                    className="lucide lucide-star size-2.5 fill-prime-neon text-prime-neon sm:size-3 lg:size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                     />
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
                    className="lucide lucide-star size-2.5 fill-prime-neon text-prime-neon sm:size-3 lg:size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                     />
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
                    className="lucide lucide-star size-2.5 fill-prime-neon text-prime-neon sm:size-3 lg:size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                     />
                  </svg>
                </div>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1.5 text-white !text-[11px] sm:!text-[13px] lg:mt-2 lg:!text-[15px]"
                >
                  Ratings
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="bg-prime-black pb-12 sm:pb-14 lg:pb-20">
          <h2
            className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight px-6 text-prime-neon text-center !font-medium"
          >
            Hear it from them.
          </h2>
          <div className="relative mt-8 w-full py-5 lg:mt-12">
            <div className="absolute inset-0">
              <img
                alt="Primebook laptops being assembled on the production line"
                decoding="async"
                data-nimg="fill"
                className="object-cover"
                style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                src="/site-assets/16421983fce49f8aeeb5.webp"
               />
              <div className="absolute inset-0 bg-[#32332D]/35" />
            </div>
            <div className="relative z-10">
              <div className="swiper w-full">
                <div className="swiper-wrapper">
                  {swiperSlideData.map((item, index) => (
                    <SwiperSlide key={index} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-prime-black pb-12 sm:pb-14 lg:pt-3 lg:pb-20">
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8 lg:!max-w-[86rem] lg:!px-12"
          >
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium"
            >
              The work speaks.
              <br />
              The recognition follows.
            </h2>
            <ul
              className="mx-auto mt-10 flex max-w-5xl flex-wrap lg:max-w-none justify-center gap-3 sm:gap-4 lg:mt-14 lg:gap-5"
            >
              <li
                className="order-1 flex w-[calc(50%-0.375rem)] flex-col items-center justify-between gap-3 rounded-2xl border border-prime-neon/60 bg-[#212318] px-3 py-5 text-center sm:w-[calc(50%-0.5rem)] sm:px-5 sm:py-6 lg:order-none lg:w-[calc((100%-2.5rem)/3)]"
              >
                <picture className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
                  <source media="(min-width: 1024px)" srcSet="/site-assets/cc225a49d5586099be42.webp" />
                  <img
                    src="/site-assets/c49c68a4fe68d4a0ba31.webp"
                    alt="Startup Mahakumbh 5.0 logo in gold lettering"
                    decoding="async"
                    className="max-h-full max-w-[85%] object-contain"
                   />
                </picture>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white !font-medium !text-[11px] !leading-snug sm:!text-[14px] lg:!text-[15px]"
                >
                  DeepTech Startup of the Year
                </p>
              </li>
              <li
                className="order-3 flex w-[calc(50%-0.375rem)] flex-col items-center justify-between gap-3 rounded-2xl border border-prime-neon/60 bg-[#212318] px-3 py-5 text-center sm:w-[calc(50%-0.5rem)] sm:px-5 sm:py-6 lg:order-none lg:w-[calc((100%-2.5rem)/3)]"
              >
                <picture className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
                  <source media="(min-width: 1024px)" srcSet="/site-assets/db6e976469471cc5a729.webp" />
                  <img
                    src="/site-assets/00852d8eec30cd787cec.webp"
                    alt="Local Samosa 100 Brands to Watch Out For in 2026 badge"
                    decoding="async"
                    className="max-h-full max-w-[85%] object-contain"
                   />
                </picture>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white !font-medium !text-[11px] !leading-snug sm:!text-[14px] lg:!text-[15px]"
                >
                  Top 100 Brands to Watch Out for 2026
                </p>
              </li>
              <li
                className="order-4 flex w-[calc(50%-0.375rem)] flex-col items-center justify-between gap-3 rounded-2xl border border-prime-neon/60 bg-[#212318] px-3 py-5 text-center sm:w-[calc(50%-0.5rem)] sm:px-5 sm:py-6 lg:order-none lg:w-[calc((100%-2.5rem)/3)]"
              >
                <picture className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
                  <source media="(min-width: 1024px)" srcSet="/site-assets/57558c0c401adebb91aa.webp" />
                  <img
                    src="/site-assets/1c6539388508d986cd29.webp"
                    alt="Amazon Seller Rewards 2025 wordmark"
                    decoding="async"
                    className="max-h-full max-w-[85%] object-contain"
                   />
                </picture>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white !font-medium !text-[11px] !leading-snug sm:!text-[14px] lg:!text-[15px]"
                >
                  Highest Selling Laptop
                </p>
              </li>
              <li
                className="order-2 flex w-[calc(50%-0.375rem)] flex-col items-center justify-between gap-3 rounded-2xl border border-prime-neon/60 bg-[#212318] px-3 py-5 text-center sm:w-[calc(50%-0.5rem)] sm:px-5 sm:py-6 lg:order-none lg:w-[calc((100%-2.5rem)/3)]"
              >
                <picture className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
                  <source media="(min-width: 1024px)" srcSet="/site-assets/40b7b26da0d3865823be.webp" />
                  <img
                    src="/site-assets/130be778c7db393af11a.webp"
                    alt="DeviceNext Tech Awards 2025 logo"
                    decoding="async"
                    className="max-h-full max-w-[85%] object-contain"
                   />
                </picture>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white !font-medium !text-[11px] !leading-snug sm:!text-[14px] lg:!text-[15px]"
                >
                  Best Entry-Level Laptop 2025 (Primebook 2 Max)
                </p>
              </li>
              <li
                className="order-5 flex w-[calc(50%-0.375rem)] flex-col items-center justify-between gap-3 rounded-2xl border border-prime-neon/60 bg-[#212318] px-3 py-5 text-center sm:w-[calc(50%-0.5rem)] sm:px-5 sm:py-6 lg:order-none lg:w-[calc((100%-2.5rem)/3)]"
              >
                <picture className="flex h-16 w-full items-center justify-center sm:h-20 lg:h-24">
                  <source media="(min-width: 1024px)" srcSet="/site-assets/e879ddbf262413e687b7.webp" />
                  <img
                    src="/site-assets/461ce83929f5edef539b.webp"
                    alt="Social Samosa Yearbook of Campaigns logo"
                    decoding="async"
                    className="max-h-full max-w-[85%] object-contain"
                   />
                </picture>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white !font-medium !text-[11px] !leading-snug sm:!text-[14px] lg:!text-[15px]"
                >
                  Top Campaign Recognition
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section
          className="bg-prime-black bg-[radial-gradient(ellipse_70%_55%_at_45%_55%,rgba(183,255,0,0.2),transparent_75%)] pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16"
        >
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8 lg:!max-w-[86rem] lg:!px-12"
          >
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium"
            >
              OUR FUTURE
            </h2>
            <div
              className="mx-auto mt-8 max-w-5xl rounded-3xl lg:max-w-none border border-prime-neon/60 px-6 py-8 text-center sm:px-10 sm:py-10 lg:mt-12 lg:px-16 lg:py-12"
            >
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mx-auto max-w-[44rem] text-white !text-[15px] !leading-[1.6] sm:!text-[17px] lg:!text-[20px]"
              >
                Primebook is just the beginning. We’re moving beyond devices into a full-stack, OS-led ecosystem. At par with global, future-ready standards.
              </p>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-6 text-white !text-[15px] !leading-[1.6] sm:!text-[17px] lg:!text-[20px]"
              >
                Less friction.
                <br />
                More output.
              </p>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-6 text-prime-neon !text-[15px] !leading-[1.6] sm:!text-[17px] lg:!text-[20px]"
              >
                Built for how the next billion users will compute.
              </p>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
