import { PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "PrimeOS - Primebook's Operating System for Laptops",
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

const swiperSlideData = [
  {"alt1": "Supports Android & Select Linux App Universe", "src1": "/site-assets/0093eec3cfa892abd17e.webp", "alt2": "Supports Android & Select Linux App Universe", "src2": "/site-assets/50e92b83a2fcdbc6eaea.webp"},
  {"alt1": "Desktop-Class But Better", "src1": "/site-assets/ca8b04ad332cd096ccf0.webp", "alt2": "Desktop-Class But Better", "src2": "/site-assets/9ec77fb1bdeb1ced8d71.webp"},
  {"alt1": "Multitasking Maestro", "src1": "/site-assets/56db31b0d4ea7e7cff67.webp", "alt2": "Multitasking Maestro", "src2": "/site-assets/7c56720c130e22b204dd.webp"},
  {"alt1": "UI That Glides", "src1": "/site-assets/374fb7947931b57d84a3.webp", "alt2": "UI That Glides", "src2": "/site-assets/5c47f529344d36485608.webp"},
  {"alt1": "Control More at Once", "src1": "/site-assets/ff05ba209c704a31eab9.webp", "alt2": "Control More at Once", "src2": "/site-assets/8e37bb5ce13397ab91ef.webp"},
];

function SwiperSlide({ alt1, src1, alt2, src2 }) {
  return (
    <div className="swiper-slide">
      <div
        className="relative aspect-[2527/2862] w-full overflow-hidden rounded-2xl bg-black sm:aspect-[2617/1797] lg:rounded-3xl"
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
          className="hidden object-cover sm:block"
          style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
          src={src2}
         />
      </div>
    </div>
  );
}

const swiperSlide2Data = [
  {"text1": "App Store", "text2": "A massive library of Android & select Linux apps, built for everything you do."},
  {"text1": "Desktop-Class Browser", "text2": "Faster browsing, lighter on RAM and loaded with desktop features like extension support."},
  {"text1": "File Manager", "text2": "Organise, move and manage files across your Primebook and connected storage with ease."},
  {"text1": "Enhanced Task Manager", "text2": "See what's running, manage resources and take control of your apps."},
  {"text1": "Keymapping", "text2": "Turn touch controls into keyboard + mouse actions and take control of your gameplay with greater precision."},
];

function SwiperSlide2({ text1, text2 }) {
  return (
    <div className="swiper-slide h-full">
      <div
        className="min-h-[116px] w-full rounded-2xl border-[0.5px] border-prime-neon bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.4)_96%)] px-[22px] py-5"
      >
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-semibold! text-[18px]! leading-[1.32]! sm:text-xl!"
        >
          {text1}
        </p>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 text-white text-[14.5px]! leading-[1.32]! sm:text-base!"
        >
          {text2}
        </p>
      </div>
    </div>
  );
}

const flexData = [
  {"text1": "Desktop-Class Browser", "text2": "Faster browsing, lighter on RAM and loaded with desktop features like extension support."},
  {"text1": "File Manager", "text2": "Organise, move and manage files across your Primebook and connected storage with ease."},
  {"text1": "Enhanced Task Manager", "text2": "See what's running, manage resources and take control of your apps."},
  {"text1": "Keymapping", "text2": "Turn touch controls into keyboard + mouse actions and take control of your gameplay with greater precision."},
];

function Flex({ text1, text2 }) {
  return (
    <button
      type="button"
      aria-expanded="false"
      className="flex cursor-pointer flex-col rounded-2xl text-left text-white transition-colors duration-300 bg-[radial-gradient(circle_at_-3%_50%,rgba(183,255,0,0.2)_0%,transparent_94%)] px-[22px] py-2.5 hover:text-prime-neon"
    >
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed font-semibold! text-base! leading-[1.32]! sm:text-lg! lg:text-[min(1.4vw,20px)]!"
      >
        {text1}
      </p>
      <span className="grid transition-[grid-template-rows] duration-300 grid-rows-[0fr]">
        <span className="overflow-hidden">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 block text-sm! leading-[1.32]! sm:text-[15px]! lg:text-[min(1.1vw,16px)]!"
          >
            {text2}
          </p>
        </span>
      </span>
    </button>
  );
}

const swiperSlide3Data = [
  {"alt1": "PrimeDocs editing a CV document on PrimeOS", "src1": "/site-assets/9035da9968c05cd2394d.webp"},
  {"alt1": "PrimeSheet building a pivot table from sales data on PrimeOS", "src1": "/site-assets/7d1c6cc5b7fa0c298c5a.webp"},
  {"alt1": "PrimePresent editing a presentation slide on PrimeOS", "src1": "/site-assets/9e988e516dca554eeae8.webp"},
  {"alt1": "PrimeDocs editing a CV document on PrimeOS", "src1": "/site-assets/9035da9968c05cd2394d.webp"},
  {"alt1": "PrimeSheet building a pivot table from sales data on PrimeOS", "src1": "/site-assets/7d1c6cc5b7fa0c298c5a.webp"},
  {"alt1": "PrimePresent editing a presentation slide on PrimeOS", "src1": "/site-assets/9e988e516dca554eeae8.webp"},
];

function SwiperSlide3({ alt1, src1 }) {
  return (
    <div
      className="swiper-slide !w-[min(82%,calc((100svh-470px)*16/9))] [@media(max-width:319px)]:!w-[86%] sm:!w-[min(70%,max(calc((100svh-515px)*16/9),45%))] lg:!w-[min(62%,max(calc((100svh-500px)*16/9),45%))] [@media(min-width:1280px)_and_(max-height:800px)]:!w-[min(62%,calc((100svh-455px)*16/9))] [@media(max-height:480px)_and_(orientation:landscape)]:!w-[38%]"
    >
      <div className="relative aspect-[16/9] w-full transition-opacity opacity-0 duration-0">
        <img
          alt={alt1}
          decoding="async"
          data-nimg="fill"
          className="object-contain"
          style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
          src={src1}
         />
      </div>
    </div>
  );
}

const flex2Data = [
  {"alt1": "Shield badge with a refresh arrow, marking three years of PrimeOS security updates", "src1": "/site-assets/85c941b1faaac26dcc47.webp", "text1": "3 Years of PrimeOS Security Updates", "text2": "Built to keep your device protected, year after year."},
  {"alt1": "Bug icon with a tick badge, marking continuous bug fixes and performance enhancements", "src1": "/site-assets/57ca1cfdbe1b761892f9.webp", "text1": "Bug Fixes & Performance Enhancements", "text2": "Regular updates that fix bugs, optimise performance and keep PrimeOS secure and fast."},
  {"alt1": "Speedometer icon with a refresh arrow, beside the note on India's data privacy standards", "src1": "/site-assets/80a958eb98e2f743fcdc.webp", "text1": "Built for India’s Data Privacy Standards", "text2": "Designed with DPDP compliance in mind, prioritising privacy and responsible data handling."},
  {"alt1": "Cogwheel icon labelled OS, beside the note on industry-standard security", "src1": "/site-assets/741ceffbf275b090f1c6.webp", "text1": "Security You Can Trust", "text2": "Industry-standard security practices to protect your device, data and everyday computing."},
];

function Flex2({ alt1, src1, text1, text2 }) {
  return (
    <li className="flex items-start gap-3 md:gap-2.5 lg:gap-4">
      <img
        alt={alt1}
        width="189"
        height="189"
        decoding="async"
        data-nimg="1"
        className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12 md:h-10 md:w-10 lg:h-12 lg:w-12 xl:h-16 xl:w-16"
        style={{"color": "transparent"}}
        src={src1}
       />
      <div className="flex flex-col gap-0.5 text-left">
        <p
          className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-prime-neon text-lg! leading-tight! sm:text-2xl! md:text-xl! lg:text-2xl! xl:text-3xl!"
        >
          {text1}
        </p>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-xs! leading-snug! sm:text-sm! lg:text-base! xl:text-lg!"
        >
          {text2}
        </p>
      </div>
    </li>
  );
}

const flex3Data = [
  {"alt1": "Study", "src1": "/site-assets/935021b4fdd260cbec0e.svg", "text1": "Study"},
  {"alt1": "Create", "src1": "/site-assets/face25ef045ebbb6654b.svg", "text1": "Create"},
  {"alt1": "Code", "src1": "/site-assets/97e2acb1182abf4e1631.svg", "text1": "Code"},
  {"alt1": "Game", "src1": "/site-assets/1e094dade38a472856d7.svg", "text1": "Game"},
];

function Flex3({ alt1, src1, text1 }) {
  return (
    <li className="flex items-center gap-3 group cursor-pointer border-b border-prime-neon/30 py-3 sm:py-4">
      <img
        alt={alt1}
        width="40"
        height="40"
        decoding="async"
        data-nimg="1"
        className="h-8 w-8 sm:h-10 sm:w-10 shrink-0"
        style={{"color": "transparent"}}
        src={src1}
       />
      <h3
        className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug !font-medium text-prime-neon/60 group-hover:text-prime-neon"
      >
        {text1}
      </h3>
    </li>
  );
}

export default function PrimeosPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main className="bg-prime-neon-glow overflow-clip">
        <section className="relative w-full bg-prime-black pt-[71px] lg:pt-0">
          <video
            className="hidden landscape:block lg:block w-full h-auto aspect-[1920/1080]"
            poster="/site-assets/e49e95afb0b6e4b906d2.webp"
            muted
            playsInline
            preload="none"
            aria-label="PrimeOS running on a Primebook laptop, moving through its desktop interface"
          >
            <source src="/site-assets/6c8209e2ecf797069ce1.webm" type="video/webm" />
          </video>
          <video
            className="landscape:hidden lg:hidden w-full h-auto aspect-[1080/1820] max-h-[calc(100svh-71px)] object-cover"
            poster="/site-assets/8f6ac62af338d2524094.webp"
            muted
            playsInline
            preload="none"
            aria-label="PrimeOS running on a Primebook laptop, moving through its desktop interface"
          >
            <source src="/site-assets/a09e9c440cfca1cc1f44.webm" type="video/webm" />
          </video>
        </section>
        <section className="w-full overflow-hidden bg-prime-black py-12 sm:py-16 lg:pb-12 lg:pt-20">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 px-4! sm:px-6! lg:px-8!">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center sm:text-left"
            >
              Spotlights on PrimeOS
            </h2>
            <div className="swiper mt-8 overflow-visible! lg:mt-12">
              <div className="swiper-wrapper">
                {swiperSlideData.map((item, index) => (
                  <SwiperSlide key={index} {...item} />
                ))}
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3 lg:mt-8">
              <button
                type="button"
                disabled
                aria-label="Previous spotlight"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-prime-neon hover:text-prime-black disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/10 disabled:hover:text-white"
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
                  className="lucide lucide-chevron-left size-5"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next spotlight"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-prime-neon hover:text-prime-black disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/10 disabled:hover:text-white"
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
                  className="lucide lucide-chevron-right size-5"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section
          className="relative overflow-hidden bg-prime-black px-4 py-12 sm:px-6 sm:py-16 max-lg:portrait:pt-0 lg:px-8 lg:pb-12 lg:pt-[calc(83px+2rem)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-40 bg-[radial-gradient(circle_at_50%_102%,#a0ff00_0%,transparent_90%)] lg:opacity-30 lg:bg-[radial-gradient(circle_at_130%_46%,#b7ff00_0%,transparent_94%)]"
           />
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 w-full lg:max-w-[max(80rem,min(1600px,calc((100svh-300px)*2.85)))]! lg:[@media(min-height:800px)]:max-w-[max(80rem,min(1600px,calc((100svh-300px)*2.65)))]!"
          >
            <div className="relative z-10 text-center lg:text-left">
              <h2
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon font-medium! text-[21px]! leading-[1.23]! max-sm:portrait:text-[26px]! sm:text-4xl! sm:max-lg:portrait:text-5xl! lg:text-5xl! xl:text-[min(3.7vw,54px)]! xl:leading-[1.23]!"
              >
                {"High Productivity. "}
                <span className="whitespace-nowrap">
                  Built-In
                </span>
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mx-auto mt-1 max-w-[300px] text-white text-[10.5px]! leading-[1.32]! max-sm:portrait:text-[13px]! sm:max-w-none sm:text-base! lg:mx-0 lg:mt-2 lg:text-xl! xl:text-[min(1.3vw,19px)]! xl:leading-[1.32]!"
              >
                Desktop-class apps built natively into PrimeOS for a smoother, faster productivity experience.
              </p>
            </div>
            <div
              className="relative z-10 mx-auto mt-4 grid max-w-lg grid-cols-1 gap-4 sm:mt-8 md:max-w-2xl lg:mt-8 lg:max-w-none lg:grid-cols-[754fr_471fr] lg:[@media(min-height:800px)]:grid-cols-[820fr_405fr] lg:items-stretch lg:gap-[18px]"
            >
              <div
                className="relative aspect-video w-full overflow-hidden rounded-xl bg-prime-black lg:h-full lg:rounded-3xl"
              >
                <video
                  src="/site-assets/5c4c8a48a7ebbc04e9a4.webm"
                  preload="metadata"
                  muted
                  playsInline
                  loop
                  aria-label="The PrimeOS App Store browsing Android and Linux apps"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 opacity-100"
                 />
                <video
                  src="/site-assets/585285b701c051b0c81a.webm"
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-label="The desktop-class browser running on PrimeOS"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 pointer-events-none opacity-0"
                 />
                <video
                  src="/site-assets/533ef62f496180e047b4.webm"
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-label="The PrimeOS file manager browsing folders and files"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 pointer-events-none opacity-0"
                 />
                <video
                  src="/site-assets/22b1374dc76ac93c7f75.webm"
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-label="The PrimeOS task manager showing running apps and resource usage"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 pointer-events-none opacity-0"
                 />
                <video
                  src="/site-assets/0212f9a6e6216f4e9fda.webm"
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-label="Keymapping on PrimeOS mapping keyboard keys to on-screen game controls"
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 pointer-events-none opacity-0"
                 />
              </div>
              <div className="flex flex-col  w-full   lg:hidden">
                <div className="relative flex-1 min-h-0  ">
                  <div className="swiper h-full w-full">
                    <div className="swiper-wrapper">
                      {swiperSlide2Data.map((item, index) => (
                        <SwiperSlide2 key={index} {...item} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-center mt-6 shrink-0">
                  <div className="flex items-center gap-2 bg-prime-neon/10 px-6 py-4 rounded-full">
                    <button
                      type="button"
                      aria-label="Go To Slide: 1"
                      className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block w-8 h-2 rounded-full bg-prime-neon/30 overflow-hidden">
                        <span
                          style={{"animationDuration": "12000ms"}}
                          className="block h-full bg-prime-neon rounded-full animate-dot-progress"
                         />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="Go to slide 2"
                      className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block w-2 h-2 rounded-full bg-prime-neon" />
                    </button>
                    <button
                      type="button"
                      aria-label="Go to slide 3"
                      className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block w-2 h-2 rounded-full bg-prime-neon" />
                    </button>
                    <button
                      type="button"
                      aria-label="Go to slide 4"
                      className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block w-2 h-2 rounded-full bg-prime-neon" />
                    </button>
                    <button
                      type="button"
                      aria-label="Go to slide 5"
                      className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
                    >
                      <span className="block w-2 h-2 rounded-full bg-prime-neon" />
                    </button>
                  </div>
                </div>
              </div>
              <div
                className="hidden flex-col justify-center gap-2 rounded-3xl bg-prime-black/90 p-[15px] lg:flex"
              >
                <button
                  type="button"
                  aria-expanded="true"
                  className="flex cursor-pointer flex-col rounded-2xl text-left text-white transition-colors duration-300 border-[0.5px] border-prime-neon px-7 pb-4 pt-5"
                >
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed font-semibold! text-base! leading-[1.32]! sm:text-lg! lg:text-[min(1.4vw,20px)]!"
                  >
                    App Store
                  </p>
                  <span className="grid transition-[grid-template-rows] duration-300 grid-rows-[1fr]">
                    <span className="overflow-hidden">
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 block text-sm! leading-[1.32]! sm:text-[15px]! lg:text-[min(1.1vw,16px)]!"
                      >
                        {"A massive library of Android & select Linux apps, built for everything you do."}
                      </p>
                    </span>
                  </span>
                </button>
                {flexData.map((item, index) => (
                  <Flex key={index} {...item} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          className="relative w-full overflow-hidden bg-prime-black py-12 [@media(max-width:319px)]:pt-[84px] sm:py-16 [@media(max-height:620px)_and_(orientation:landscape)]:pt-[80px] [@media(max-height:620px)_and_(orientation:landscape)]:pb-3 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-24 lg:pb-4 [@media(min-width:1280px)_and_(max-height:800px)]:pt-[88px] cv-auto"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{"background": "linear-gradient(121deg, rgba(183,255,0,0.25) 0%, rgba(183,255,0,0) 73%), linear-gradient(296deg, rgba(183,255,0,0.21) 0%, rgba(183,255,0,0) 55%)"}}
           />
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 relative z-10">
            <div className="flex flex-col items-center text-center">
              <div
                className="flex w-fit items-center gap-2.5 rounded-full border border-[rgba(183,255,0,0.28)] py-1.5 pl-1.5 pr-5 lg:gap-3.5 lg:py-2 lg:pl-2 lg:pr-7"
                style={{"background": "radial-gradient(circle at 15% 50%, rgba(183,255,0,0.08), transparent 60%), rgba(183,255,0,0.14)"}}
              >
                <img
                  alt="PrimeOffice app icon"
                  width="704"
                  height="604"
                  decoding="async"
                  data-nimg="1"
                  className="h-8 w-auto shrink-0 lg:h-11"
                  style={{"color": "transparent"}}
                  src="/site-assets/a22a307c1674922f5cfe.webp"
                 />
                <span className="font-prime-heading text-lg text-white lg:text-2xl">
                  PrimeOffice
                </span>
              </div>
              <h2
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight mt-4 text-prime-neon font-medium! text-[21px]! leading-[1.23]! max-sm:portrait:text-[26px]! sm:text-4xl! sm:max-lg:portrait:text-5xl! lg:mt-5 lg:text-5xl! xl:text-[min(3.7vw,54px)]! xl:leading-[1.23]!"
              >
                Complete Office Suite. Built into PrimeOS.
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mx-auto mt-1 max-w-[300px] text-white text-[10.5px]! leading-[1.32]! max-sm:portrait:text-[13px]! sm:max-w-none sm:text-base! lg:mt-2 lg:text-xl! xl:text-[min(1.3vw,19px)]! xl:leading-[1.32]!"
              >
                Create and edit .docx, .xlsx and .pptx files for assignments, work and more at zero cost.
              </p>
            </div>
          </div>
          <div className="relative z-10 mt-6 w-full sm:mt-8 lg:mt-4">
            <div className={"swiper [perspective:none]! [&_*]:[transform-style:flat]!"}>
              <div className="swiper-wrapper">
                {swiperSlide3Data.map((item, index) => (
                  <SwiperSlide3 key={index} {...item} />
                ))}
              </div>
            </div>
          </div>
          <div
            className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 relative z-10 mt-5 flex flex-col items-center gap-2 text-center sm:mt-6 lg:mt-3 [@media(max-height:620px)_and_(orientation:landscape)]:mt-2 [@media(max-height:620px)_and_(orientation:landscape)]:gap-1"
          >
            <div className="grid w-full">
              <span
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight invisible [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
              >
                PrimeDocs
              </span>
              <span
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight invisible [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
              >
                PrimeSheet
              </span>
              <span
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight invisible [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
              >
                PrimePresent
              </span>
              <h3
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
              >
                PrimeDocs
              </h3>
            </div>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed line-clamp-2 max-w-xl min-h-[40px] text-[15px]! font-medium leading-[1.32]! text-white/70"
            >
              From assignments, scripts to CVs, create documents that make every idea stand out.
            </p>
            <div className="mt-3 flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-prime-neon hover:text-prime-neon [@media(min-width:1280px)_and_(max-height:800px)]:h-9 [@media(min-width:1280px)_and_(max-height:800px)]:w-9"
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
                  className="lucide lucide-chevron-left h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-prime-neon hover:text-prime-neon [@media(min-width:1280px)_and_(max-height:800px)]:h-9 [@media(min-width:1280px)_and_(max-height:800px)]:w-9"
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
                  className="lucide lucide-chevron-right h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section
          aria-label="PrimeAGNT taking a spoken prompt and carrying the task through across apps"
          className="relative bg-prime-black h-[200lvh] sm:h-[220lvh] lg:h-[240lvh]"
        >
          <div className="sticky top-0 h-lvh w-full overflow-hidden flex items-center pt-[71px] lg:pt-[83px]">
            <canvas aria-hidden="true" className="absolute inset-0 w-full h-full will-change-transform" />
            <div aria-hidden="true" className="relative w-full aspect-[1920/1080]" />
          </div>
        </section>
        <section
          className="relative overflow-hidden bg-prime-black px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
          <div
            className="absolute inset-0 z-0 "
            style={{"backgroundImage": "linear-gradient(rgba(160,255,0,0.12) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(160,255,0,0.12) 1px, transparent 1px)", "backgroundSize": "72px 72px"}}
           />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(65%_85%_at_50%_120%,rgba(183,255,0,0.32),transparent_70%)]"
           />
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 z-10 size-2 bg-prime-neon sm:left-8 sm:top-6 sm:size-3 lg:left-10 lg:top-8 lg:size-3.5"
           />
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 z-10 size-2 bg-prime-neon sm:right-8 sm:top-6 sm:size-3 lg:right-10 lg:top-8 lg:size-3.5"
           />
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 z-10 size-2 bg-prime-neon sm:bottom-6 sm:left-8 sm:size-3 lg:bottom-8 lg:left-10 lg:size-3.5"
           />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 z-10 size-2 bg-prime-neon sm:bottom-6 sm:right-8 sm:size-3 lg:bottom-8 lg:right-10 lg:size-3.5"
           />
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div
              className="relative z-10 grid grid-cols-1 items-center gap-y-8 sm:gap-y-6 md:grid-cols-[45%_55%] md:grid-rows-[auto_auto] md:gap-x-5 md:gap-y-0 lg:grid-cols-2 lg:gap-x-12 xl:grid-cols-[1.15fr_1fr]"
            >
              <div className="order-1 text-center md:order-none md:col-start-2 md:row-start-1 md:text-left">
                <h2
                  className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-white text-[26px]! leading-[1.23]! sm:text-5xl! sm:leading-tight! lg:text-4xl! xl:text-[min(3.4vw,50px)]! xl:leading-[1.23]!"
                >
                  Turn Your Primebook
                  <br className="sm:hidden xl:inline" />
                  {" into a "}
                  <span className="text-prime-neon">
                    Productivity Machine
                  </span>
                </h2>
                <div className="mt-3 flex flex-col md:mt-5 lg:mt-4 xl:mt-6">
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-[13px]! leading-[1.32]! sm:text-base! sm:leading-snug! lg:text-xl! xl:leading-[1.32]!"
                  >
                    {"Powered by "}
                    <span className="text-prime-neon">
                      PrimeX Cloud PC
                    </span>
                  </p>
                  <p
                    className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-[13px]! leading-[1.32]! sm:text-base! sm:leading-snug! lg:text-xl! xl:leading-[1.32]!"
                  >
                    Access high-productivity apps like Tally Prime and
                    <br className="sm:hidden xl:inline" />
                    {" more, backed by cloud security."}
                  </p>
                </div>
              </div>
              <div
                className="order-2 flex flex-col items-center gap-6 md:order-none md:col-start-1 md:row-span-2 md:row-start-1 md:gap-5 lg:gap-8"
              >
                <div className="relative mx-auto aspect-[3840/2446] w-full max-w-lg md:max-w-none">
                  <img
                    alt="Primebook laptop streaming a PrimeX Cloud PC session on its screen"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/9097cdeb9dbf51c7e298.webp"
                   />
                  <div className="absolute left-[6.88%] top-[3.8%] h-[73.92%] w-[85.13%] overflow-hidden">
                    <video
                      src="/site-assets/a96b495c6c7996810028.webm"
                      preload="metadata"
                      muted
                      loop
                      playsInline
                      aria-label="Tally Prime running on a Windows PC streamed from PrimeX Cloud PC"
                      className="absolute inset-0 h-full w-full object-cover"
                     />
                  </div>
                </div>
              </div>
              <div
                className="order-3 flex w-full flex-col text-center md:order-none md:col-start-2 md:row-start-2 md:max-w-xl md:text-left"
              >
                <span
                  aria-hidden="true"
                  className="hidden h-0.5 w-full bg-gradient-to-r from-prime-neon to-transparent sm:mt-8 sm:block md:mt-6 lg:mt-8 xl:mt-14"
                 />
                <div
                  className="flex flex-col items-center justify-center sm:flex-row sm:gap-4 sm:py-4 md:justify-between md:gap-2 md:py-3 lg:gap-4 lg:py-5"
                >
                  <p
                    className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-white text-[16px]! leading-snug! sm:text-2xl! lg:text-3xl! xl:text-[min(2.2vw,32px)]! xl:leading-[1.32]!"
                  >
                    Subscription
                    <br className="hidden md:inline" />
                    {" starting from"}
                  </p>
                  <p
                    className="font-prime-body leading-none text-4xl sm:text-6xl lg:text-7xl shrink-0 text-prime-neon [font-family:var(--font-heading)]! font-normal! text-[44px]! sm:font-semibold! sm:text-6xl! md:text-3xl! lg:text-4xl! xl:text-[min(3.85vw,56px)]! xl:font-bold! xl:leading-[1.32]!"
                  >
                    ₹299/month
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="relative overflow-hidden bg-prime-black px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(65%_85%_at_45%_115%,rgba(183,255,0,0.30),transparent_70%)]"
           />
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div
              className="relative z-10 grid grid-cols-1 items-center gap-y-6 md:grid-cols-[55%_45%] md:grid-rows-[auto_auto] md:gap-x-4 md:gap-y-0"
            >
              <div className="order-1 text-center md:order-none md:col-start-1 md:row-start-1 md:text-left">
                <h2
                  className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon lg:text-5xl! xl:text-6xl!"
                >
                  Secure as always
                </h2>
              </div>
              <div
                className="relative order-2 mx-auto w-2/3 max-w-sm md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:max-w-none"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_52%_38%,rgba(183,255,0,0.18),transparent_70%)]"
                 />
                <img
                  alt="Glowing neon green shield with a tick inside, representing PrimeOS security"
                  width="1140"
                  height="1213"
                  decoding="async"
                  data-nimg="1"
                  className="h-auto w-full"
                  style={{"color": "transparent"}}
                  src="/site-assets/a834559a49b5f909b6ba.webp"
                 />
              </div>
              <ul
                className="order-3 flex flex-col gap-6 sm:gap-8 md:order-none md:col-start-1 md:row-start-2 md:mt-6 md:gap-5 lg:mt-8 lg:gap-6 xl:mt-14 xl:gap-9"
              >
                {flex2Data.map((item, index) => (
                  <Flex2 key={index} {...item} />
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="px-4 sm:px-6 lg:px-8 pt-6 lg:pt-12 bg-black">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center lg:text-left"
            >
              Whatever. Wherever. Whenever
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-center lg:text-left"
            >
              PrimeOS makes it possible
            </p>
            <div className="grid lg:grid-cols-[40%_60%] gap-4 sm:gap-8 mt-6 sm:mt-8 lg:mt-6 items-center">
              <ul className="order-2 lg:order-1 w-full lg:w-fit">
                <li
                  className="flex items-center gap-3 group cursor-pointer border-b border-prime-neon/30 py-3 sm:py-4"
                >
                  <img
                    alt="Work"
                    width="40"
                    height="40"
                    decoding="async"
                    data-nimg="1"
                    className="h-8 w-8 sm:h-10 sm:w-10 shrink-0"
                    style={{"color": "transparent"}}
                    src="/site-assets/af06cb7402a4a7f252a9.svg"
                   />
                  <h3
                    className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug !font-medium text-prime-neon"
                  >
                    Work
                  </h3>
                  <span className="text-prime-neon text-xl sm:text-2xl ml-1">
                    →
                  </span>
                </li>
                {flex3Data.map((item, index) => (
                  <Flex3 key={index} {...item} />
                ))}
              </ul>
              <div className="order-1 lg:order-2 mx-auto w-full max-w-md lg:max-w-full">
                <div className="relative w-full aspect-[730/638] lg:aspect-[2832/1803]">
                  <img
                    alt="Work"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain rounded-2xl lg:hidden"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/edbcb033403357f0b2cc.webp"
                   />
                  <img
                    alt="Work"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain hidden lg:block"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/fdb9967131a9471656a0.webp"
                   />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
