import { Link } from "../../router.jsx";
import Flex from "./Flex.jsx";
import Sticky from "./Sticky.jsx";

const groupData = [
  {"alt1": "PrimeX Cloud PC", "src1": "/site-assets/c08e97384f5f7bfe1173.svg", "text1": "PrimeX Cloud PC"},
  {"alt1": "Multi-Tasking", "src1": "/site-assets/7e4878c03fe79b7081f2.svg", "text1": "Multi-Tasking"},
  {"alt1": "Keymapping", "src1": "/site-assets/3d3cf4562c745c5701ef.svg", "text1": "Keymapping"},
  {"alt1": "Desktop Class", "src1": "/site-assets/1605d8b04a837817b981.svg", "text1": "Desktop Class"},
];

function Group({ alt1, src1, text1 }) {
  return (
    <button
      type="button"
      aria-pressed="false"
      className={"group flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2\n                                            w-[60px] h-[60px] max-[359px]:w-[16vw] max-[359px]:h-[16vw] [@media(max-width:259px)]:!w-[17vw] [@media(max-width:259px)]:!h-[17vw] [@media(max-width:259px)]:!gap-0.5 [@media(max-width:259px)]:!rounded-lg sm:w-[140px] sm:h-[56px] lg:w-[175px] lg:h-[64px] [@media(min-width:640px)_and_(orientation:portrait)]:!w-[min(120px,17vw)] [@media(min-width:640px)_and_(orientation:portrait)]:!h-[min(120px,17vw)] [@media(min-width:640px)_and_(orientation:portrait)]:!flex-col [@media(max-height:500px)]:h-[44px] [@media(max-width:767px)_and_(orientation:landscape)]:!w-[17vw] [@media(max-width:767px)_and_(orientation:landscape)]:!px-1.5 sm:px-3 lg:px-4\n                                            backdrop-blur-sm border rounded-2xl sm:rounded-xl cursor-pointer transition-colors\n                                            text-prime-neon bg-black/80 border-prime-neon/15"}
    >
      <img
        alt={alt1}
        width="32"
        height="32"
        decoding="async"
        data-nimg="1"
        className="w-6 h-6 [@media(max-width:259px)]:w-4 [@media(max-width:259px)]:h-4 sm:w-7 sm:h-7 lg:w-9 lg:h-9 shrink-0 transition "
        style={{"color": "transparent"}}
        src={src1}
       />
      <span
        className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight text-center [@media(max-width:259px)]:!text-[7px] [@media(max-width:259px)]:!leading-tight sm:text-left lg:!text-[15px] [@media(min-width:640px)_and_(orientation:portrait)]:!text-center [@media(min-width:640px)_and_(orientation:portrait)]:!text-[min(15px,2.2vw)]"
      >
        {text1}
      </span>
    </button>
  );
}

const absoluteData = [
  {"label1": "View PROFESSIONALS character", "style1": {"left": "32.63888888888889%", "top": "40.370370370370374%", "opacity": "1", "pointerEvents": "auto", "transition": "opacity 0.4s ease"}},
  {"label1": "View CODERS character", "style1": {"left": "35.486111111111114%", "top": "53.086419753086425%", "opacity": "1", "pointerEvents": "auto", "transition": "opacity 0.4s ease"}},
  {"label1": "View CREATORS character", "style1": {"left": "47.708333333333336%", "top": "26.296296296296294%", "opacity": "1", "pointerEvents": "auto", "transition": "opacity 0.4s ease"}},
  {"label1": "View GAMERS character", "style1": {"left": "65.625%", "top": "50.74074074074074%", "opacity": "1", "pointerEvents": "auto", "transition": "opacity 0.4s ease"}},
  {"label1": "View STUDENTS character", "style1": {"left": "79.79166666666667%", "top": "24.691358024691358%", "opacity": "1", "pointerEvents": "auto", "transition": "opacity 0.4s ease"}},
];

function Absolute({ label1, style1 }) {
  return (
    <button
      aria-label={label1}
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
      style={style1}
    >
      <span className="absolute -inset-6" />
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-24 h-24 pointer-events-none"
        style={{"background": "radial-gradient(circle, rgba(183,255,0,0.18) 0%, transparent 70%)", "opacity": "0", "transition": "opacity 0.3s ease"}}
       />
      <span className="relative block w-3 h-3 rounded-full bg-prime-neon animate-dot-pulse" />
    </button>
  );
}

const absolute2Data = [
  {"style1": {"opacity": "1", "transition": "opacity 0.5s ease"}, "alt1": "PROFESSIONALS", "src1": "/site-assets/227f961428c637b68288.webp", "alt2": "PROFESSIONALS", "src2": "/site-assets/199e35e677e94762659a.webp"},
  {"style1": {"opacity": "0", "transition": "opacity 0.5s ease"}, "alt1": "CODERS", "src1": "/site-assets/e77a3b064545d64963df.webp", "alt2": "CODERS", "src2": "/site-assets/a8ac08817820c09428d4.webp"},
  {"style1": {"opacity": "0", "transition": "opacity 0.5s ease"}, "alt1": "CREATORS", "src1": "/site-assets/010ae25627632ee03817.webp", "alt2": "CREATORS", "src2": "/site-assets/3b420bc33ee093b0ff01.webp"},
  {"style1": {"opacity": "0", "transition": "opacity 0.5s ease"}, "alt1": "GAMERS", "src1": "/site-assets/f23fd37d051ad96f8a4a.webp", "alt2": "GAMERS", "src2": "/site-assets/2a3adfdfaa0e2fdd3966.webp"},
  {"style1": {"opacity": "0", "transition": "opacity 0.5s ease"}, "alt1": "STUDENTS", "src1": "/site-assets/5ffe5c83aaff4c4b7bbd.webp", "alt2": "STUDENTS", "src2": "/site-assets/4429abff8b216943be8d.webp"},
];

function Absolute2({ style1, alt1, src1, alt2, src2 }) {
  return (
    <div className="absolute inset-0" style={style1}>
      <img
        alt={alt1}
        decoding="async"
        data-nimg="fill"
        className="object-cover min-[600px]:hidden"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src1}
       />
      <img
        alt={alt2}
        decoding="async"
        data-nimg="fill"
        className="hidden object-cover object-top min-[600px]:block"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src2}
       />
    </div>
  );
}

const flex2Data = [
  {"alt1": "PrimeOffice icon", "src1": "/site-assets/7a3513c312efd72644f3.webp", "text1": "PrimeOffice"},
  {"alt1": "PrimeAGNT icon", "src1": "/site-assets/faad522b7f595fe834f7.webp", "text1": "PrimeAGNT"},
  {"alt1": "PrimeX Cloud PC icon", "src1": "/site-assets/d21b880b22425f87c2ae.webp", "text1": "PrimeX Cloud PC"},
  {"alt1": "2K Webcam + Dual NC Mics icon", "src1": "/site-assets/d0c26051c822442150cb.webp", "text1": "2K Webcam + Dual NC Mics"},
];

function Flex2({ alt1, src1, text1 }) {
  return (
    <div className="flex items-center gap-2">
      <img
        alt={alt1}
        width="96"
        height="96"
        decoding="async"
        data-nimg="1"
        className="h-6 w-6 shrink-0"
        style={{"color": "transparent"}}
        src={src1}
       />
      <span className="font-prime-body text-[11px] leading-tight text-white/85">
        {text1}
      </span>
    </div>
  );
}

const swiperSlideData = [
  {"alt1": "PrimeAGNT completing a grocery checkout on a Primebook screen", "src1": "/site-assets/235cd665cb61b67a486c.webp"},
  {"alt1": "PrimeAGNT drafting an email, scheduling a meeting and building a slide deck on a Primebook screen", "src1": "/site-assets/023ef061dea7d6365e87.webp"},
  {"alt1": "PrimeAGNT prompt panel showing 5,000 AI credits and a Top Up button on a Primebook screen", "src1": "/site-assets/f452d40d4b935a5e21d4.webp"},
  {"alt1": "PrimeAGNT completing a grocery checkout on a Primebook screen", "src1": "/site-assets/235cd665cb61b67a486c.webp"},
  {"alt1": "PrimeAGNT drafting an email, scheduling a meeting and building a slide deck on a Primebook screen", "src1": "/site-assets/023ef061dea7d6365e87.webp"},
  {"alt1": "PrimeAGNT prompt panel showing 5,000 AI credits and a Top Up button on a Primebook screen", "src1": "/site-assets/f452d40d4b935a5e21d4.webp"},
];

function SwiperSlide({ alt1, src1 }) {
  return (
    <div
      className="swiper-slide !w-[min(82%,calc((100svh-360px)*16/9))] [@media(max-width:319px)]:!w-[86%] sm:!w-[min(70%,max(calc((100svh-404px)*16/9),45%))] lg:!w-[min(62%,max(calc((100svh-389px)*16/9),45%))] [@media(min-width:1280px)_and_(max-height:800px)]:!w-[min(62%,calc((100svh-345px)*16/9))] [@media(max-height:480px)_and_(orientation:landscape)]:!w-[38%]"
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

const group2Data = [
  {"href1": "/warranty-policy", "alt1": "Primebook's warranty Policy", "src1": "/site-assets/fff9df2244f8e57ea827.svg", "text1": "Primebook's warranty Policy", "text2": "Promise to fix or replace a faulty product"},
  {"href1": "/terms-and-conditions", "alt1": "Website's Terms of Use", "src1": "/site-assets/3c8722cfca2b138ad3c9.svg", "text1": "Website's Terms of Use", "text2": "Website rules and user agreement"},
  {"href1": "/privacy-policy", "alt1": "Primebook's Privacy Policy", "src1": "/site-assets/31e391c47f908b59a2fa.svg", "text1": "Primebook's Privacy Policy", "text2": "Your Privacy, Our Priority"},
];

function Group2({ href1, alt1, src1, text1, text2 }) {
  return (
    <Link
      className="group flex items-center gap-3 sm:gap-4 rounded-lg border border-prime-neon/30 px-4 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5 transition-[border-color,box-shadow] duration-300 ease-out hover:border-prime-neon/70 active:border-prime-neon/70 cursor-pointer shadow-[0_0_20px_rgba(183,255,0,0.12),0_0_50px_rgba(183,255,0,0.05)] hover:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] active:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] focus-visible:outline-none focus-visible:border-prime-neon focus-visible:ring-2 focus-visible:ring-prime-neon/50"
      style={{"transform": "translateZ(0)", "willChange": "transform"}}
      href={href1}
    >
      <img
        alt={alt1}
        width="48"
        height="48"
        decoding="async"
        data-nimg="1"
        className="size-8 sm:size-10 lg:size-12 shrink-0"
        style={{"color": "transparent"}}
        src={src1}
       />
      <div>
        <p
          className="font-prime-heading font-normal text-sm sm:text-base lg:text-[23px] text-prime-neon leading-[1.32]"
        >
          {text1}
        </p>
        <p
          className="font-prime-body font-normal text-xs sm:text-sm lg:text-[16px] text-white mt-0.5 leading-[1.1]"
        >
          {text2}
        </p>
      </div>
    </Link>
  );
}

export default function Main() {
  return (
    <main>
      <section className="relative min-h-svh w-full overflow-hidden bg-prime-black">
        <picture>
          <source
            media="(min-width: 1280px), (min-width: 568px) and (orientation: landscape)"
            srcSet="/site-assets/efd2efd876ec9e66e2b2.webp"
           />
          <source media="(min-width: 768px)" srcSet="/site-assets/ec2193c30a8c8a818365.webp" />
          <img
            src="/site-assets/ec2193c30a8c8a818365.webp"
            alt="A young man in sunglasses and a dark jacket holding out a closed silver Primebook 3 laptop towards the camera"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-x-0 bottom-0 h-[min(100%,calc((100%-min(100px+31.5vw,240px)-16px)/0.72))] w-full object-cover object-top md:h-full md:object-center wide:h-full wide:object-center"
           />
        </picture>
        <svg
          viewBox="0 0 23.31 43.89"
          role="img"
          aria-label="Neon arrow pointing up"
          className="absolute top-[54.9%] z-10 hidden h-[min(2.28vw,44px)] w-auto -translate-y-1/2 fill-[#A5FF04] wide:block left-[2.9%] rotate-180"
        >
          <path
            d="M4.65,34.54v-4.65s-4.65,0-4.65,0v4.65s4.65,0,4.65,0v4.65s4.65,0,4.65,0v4.7s4.7,0,4.7,0v-4.7s4.65,0,4.65,0v-4.65s4.65,0,4.65,0v-4.65s-4.65,0-4.65,0v4.65s-4.7,0-4.7,0v4.65s-4.65,0-4.65,0v-4.65s-4.65,0-4.65,0Z"
           />
          <rect x="9.3" y="0" width="4.69" height="39.19" />
        </svg>
        <svg
          viewBox="0 0 23.31 43.89"
          role="img"
          aria-label="Neon arrow pointing down"
          className="absolute top-[54.9%] z-10 hidden h-[min(2.28vw,44px)] w-auto -translate-y-1/2 fill-[#A5FF04] wide:block right-[2.7%]"
        >
          <path
            d="M4.65,34.54v-4.65s-4.65,0-4.65,0v4.65s4.65,0,4.65,0v4.65s4.65,0,4.65,0v4.7s4.7,0,4.7,0v-4.7s4.65,0,4.65,0v-4.65s4.65,0,4.65,0v-4.65s-4.65,0-4.65,0v4.65s-4.7,0-4.7,0v4.65s-4.65,0-4.65,0v-4.65s-4.65,0-4.65,0Z"
           />
          <rect x="9.3" y="0" width="4.69" height="39.19" />
        </svg>
        <div
          className="relative z-10 flex min-h-svh [@media(max-height:420px)_and_(orientation:landscape)_and_(max-width:567px)]:min-h-[600px] max-[319px]:min-h-[620px] w-full flex-col justify-between gap-8 px-6 pt-24 pb-3 text-center sm:px-10 wide:flex-row wide:items-center wide:gap-12 wide:pt-20 wide:pb-20 wide:pl-[6.6%] wide:pr-[4.3%] wide:text-left"
        >
          <div className="wide:max-w-[max(23vw,240px)]">
            <h1
              className="font-prime-display text-4xl sm:text-6xl lg:text-8xl leading-none !text-[min(6.795vw,46px)] text-white wide:!text-[min(3.712vw,72px)]"
            >
              <span className="block !text-[min(3.418vw,23px)] font-medium wide:!text-[min(1.868vw,36px)]">
                BE
              </span>
              <span className="font-semibold wide:block">
                {"PRIME AND "}
              </span>
              <span className="font-semibold text-prime-neon wide:block">
                DIFFERENT
              </span>
            </h1>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 !text-[min(3.234vw,15px)] max-[319px]:!text-[11px] max-[319px]:mt-2 font-normal text-[#A0A09F] wide:hidden"
            >
              The new generation has a new way of doing things. Deadlines met from bed and gaming breaks between presentations. So why should they settle for a traditional laptop?
            </p>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-6 hidden font-normal text-[#A0A09F] wide:block wide:!text-[max(12px,min(0.988vw,19px))] wide:[@media(max-height:400px)]:!text-[10px]"
            >
              The new generation refuses to live life the old way. Deadlines are met from the bed, presentations are born between gaming breaks. So, why should a traditional laptop hold them back?
            </p>
          </div>
          <div className="wide:max-w-[24vw]">
            <h2
              className="font-prime-display text-4xl sm:text-6xl lg:text-8xl leading-none !text-[min(5.470vw,37px)] max-[319px]:!text-[15px] font-normal text-white wide:!text-[max(17px,min(1.649vw,32px))] wide:[@media(max-height:400px)]:!text-[13px]"
            >
              {"INTRODUCING "}
              <span className="text-prime-neon">
                PRIMEBOOK 3
              </span>
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-0.5 !text-[min(2.601vw,18px)] max-[319px]:!text-[11px] font-medium text-white wide:mt-1 wide:font-normal wide:!text-[max(12px,min(0.954vw,18px))] wide:[@media(max-height:400px)]:!text-[10px]"
            >
              A laptop that is equally Prime and Different.
            </p>
            <ul
              className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 wide:mt-2 wide:flex-col wide:items-start wide:gap-x-0"
            >
              <li className="flex items-center gap-x-1.5">
                <span
                  className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed !text-[min(1.855vw,13px)] max-[319px]:!text-[9px] font-normal text-white wide:!text-[max(12px,min(0.981vw,19px))] wide:[@media(max-height:400px)]:!text-[10px] wide:!leading-[1.4]"
                >
                  <span className="hidden wide:inline">
                    -
                  </span>
                  2X the speed, PrimeOS
                </span>
                <span aria-hidden="true" className="block h-[min(3.2vw,26px)] w-px bg-white/70 wide:hidden" />
              </li>
              <li className="flex items-center gap-x-1.5">
                <span
                  className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed !text-[min(1.855vw,13px)] max-[319px]:!text-[9px] font-normal text-white wide:!text-[max(12px,min(0.981vw,19px))] wide:[@media(max-height:400px)]:!text-[10px] wide:!leading-[1.4]"
                >
                  <span className="hidden wide:inline">
                    -
                  </span>
                  Zero lag. Built in, MediaTek Genio 720
                </span>
                <span aria-hidden="true" className="block h-[min(3.2vw,26px)] w-px bg-white/70 wide:hidden" />
              </li>
              <li className="flex items-center gap-x-1.5">
                <span
                  className="font-prime-body text-sm sm:text-base lg:text-lg leading-relaxed !text-[min(1.855vw,13px)] max-[319px]:!text-[9px] font-normal text-white wide:!text-[max(12px,min(0.981vw,19px))] wide:[@media(max-height:400px)]:!text-[10px] wide:!leading-[1.4]"
                >
                  <span className="hidden wide:inline">
                    -
                  </span>
                  3X battery, up to 12 hours
                </span>
              </li>
            </ul>
            <div
              className="mx-auto mt-3 flex w-full max-w-[420px] items-center justify-between gap-4 max-[319px]:gap-2 max-[319px]:pl-3 [@media(max-width:259px)]:flex-col [@media(max-width:259px)]:gap-1.5 [@media(max-width:259px)]:rounded-2xl [@media(max-width:259px)]:py-2 [@media(max-width:259px)]:px-2 rounded-full bg-neutral-800 py-1.5 pr-1.5 pl-5 wide:absolute wide:right-[3%] wide:bottom-14 wide:mt-0 wide:w-auto wide:max-w-none wide:gap-8 wide:pl-7 wide:[@media(max-height:500px)]:bottom-4 wide:[@media(max-height:500px)]:gap-3 wide:[@media(max-height:500px)]:pl-4 wide:[@media(max-height:500px)]:py-1 wide:[@media(max-height:500px)]:pr-1"
            >
              <span
                className="font-prime-heading text-sm max-[319px]:text-[11px] max-[319px]:whitespace-nowrap text-white sm:text-base wide:text-[max(12px,min(1.04vw,20px))] wide:[@media(max-height:500px)]:text-[11px]"
              >
                Starting price from ₹35,990
              </span>
              <a
                href="https://shop.primebook.in/products/primebook-3-max"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shop Now Primebook 3 Max on the Primebook store"
                className="font-prime-body px-6 py-3 text-base border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed shrink-0 px-5! py-2! text-sm! max-[319px]:px-3! max-[319px]:py-1.5! max-[319px]:text-[11px]! sm:text-base! wide:px-8! wide:py-2.5! wide:[@media(max-height:500px)]:px-3! wide:[@media(max-height:500px)]:py-1! wide:[@media(max-height:500px)]:text-xs!"
              >
                <span className="font-prime-heading">
                  Shop Now
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        className="relative w-full h-lvh [@media(max-height:420px)_and_(orientation:landscape)]:h-[max(100lvh,560px)] [@media(max-width:319px)]:h-[max(100lvh,600px)] bg-prime-black overflow-hidden"
      >
        <div className="hidden xl:block absolute inset-0">
          <img
            alt="Primebook 3 laptop"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/d266a1e687a2284046e5.webp"
           />
        </div>
        <div
          className="hidden xl:block absolute top-6 left-6 w-5 h-5 border-t-2 border-l-2 border-prime-neon z-20"
         />
        <div
          className="hidden xl:block absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-prime-neon z-20"
         />
        <div
          className="hidden xl:block absolute bottom-6 left-6 w-5 h-5 border-b-2 border-l-2 border-prime-neon z-20"
         />
        <div
          className="hidden xl:block absolute bottom-6 right-6 w-5 h-5 border-b-2 border-r-2 border-prime-neon z-20"
         />
        <div
          className="xl:hidden absolute inset-0 pointer-events-none"
          style={{"background": "radial-gradient(ellipse 55% 70% at 70% 50%, rgba(183,255,0,0.18) 0%, rgba(183,255,0,0.05) 35%, transparent 65%)"}}
         />
        <div
          className="xl:hidden absolute inset-0 pointer-events-none opacity-[0.12]"
          style={{"backgroundImage": "linear-gradient(rgba(183,255,0,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(183,255,0,0.6) 1px, transparent 1px)", "backgroundSize": "80px 80px"}}
         />
        <div
          className="relative z-10 flex flex-col xl:grid xl:grid-cols-2 h-full items-center justify-between gap-2 xl:gap-6 px-6 lg:px-16 pt-20 pb-6 [@media(max-height:500px)_and_(orientation:landscape)]:pt-[88px] [@media(orientation:landscape)_and_(max-width:1279px)_and_(min-height:501px)]:pt-[96px] [@media(max-height:500px)_and_(orientation:landscape)]:pb-3 xl:py-16 xl:max-w-[calc(100svh*1.8)] xl:mx-auto"
        >
          <div className="hidden xl:flex flex-col items-center text-center xl:order-1 shrink-0">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon xl:!text-[84px] min-[100rem]:text-[max(108px,5.6vw)]! !leading-tight"
            >
              Primebook 3
            </h2>
            <p
              className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-white font-normal lg:!text-[30px] min-[100rem]:text-[max(38px,2vw)]! mt-2"
            >
              Bolder. Banger. Better than ever
            </p>
            <div className="mt-8 flex items-center gap-10 lg:gap-14 min-[100rem]:mt-10">
              <div className="flex flex-col items-center">
                <span
                  className="font-prime-body font-medium text-prime-neon text-[35px] min-[100rem]:text-[max(44px,2.3vw)] leading-none"
                >
                  MAX
                </span>
                <span
                  className="font-prime-body font-medium text-white text-[50px] min-[100rem]:text-[max(64px,3.3vw)] leading-none mt-2"
                >
                  ₹35,990/-
                </span>
              </div>
            </div>
            <div className="mt-6 min-[100rem]:mt-8">
              <a
                href="https://shop.primebook.in/products/primebook-3-max"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy Now Primebook 3 Max on the Primebook store"
                className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed bg-black min-[100rem]:text-lg! min-[100rem]:px-8! min-[100rem]:py-3!"
              >
                BUY NOW
              </a>
            </div>
          </div>
          <div className="xl:hidden flex flex-col items-center text-center order-1 shrink-0 -mt-4">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon !leading-tight max-sm:!text-5xl [@media(max-width:319px)]:!text-[11vw] [@media(max-height:500px)_and_(orientation:landscape)]:!text-4xl [@media(orientation:landscape)_and_(max-width:1279px)_and_(min-height:501px)]:!text-[min(72px,5.6vw,9vh)]"
            >
              Primebook 3
            </h2>
            <span
              className="font-prime-body font-medium text-prime-neon text-xl [@media(max-width:319px)]:text-base sm:text-2xl [@media(max-height:500px)_and_(orientation:landscape)]:text-lg leading-none"
            >
              MAX
            </span>
            <p
              className="font-prime-heading text-xl sm:text-3xl lg:text-5xl leading-tight text-white font-normal max-sm:!text-xl [@media(max-width:319px)]:!text-[15px] [@media(max-height:500px)_and_(orientation:landscape)]:!text-lg [@media(orientation:landscape)_and_(max-width:1279px)_and_(min-height:501px)]:!text-[min(48px,3vw,5vh)] mt-1"
            >
              Bolder. Banger. Better than ever
            </p>
          </div>
          <div
            className="order-2 xl:order-2 w-full max-w-[580px] sm:max-w-[640px] md:max-w-[720px] lg:max-w-[800px] [@media(orientation:landscape)_and_(max-width:1279px)]:max-w-none mx-auto xl:max-w-none xl:mx-0 xl:h-full relative flex-1 xl:[container-type:size]"
          >
            <div className="absolute inset-0 z-20 pointer-events-none">
              <div
                className="absolute top-9 right-2 sm:top-12 sm:right-4 [@media(orientation:landscape)_and_(max-width:1279px)]:top-[10%] xl:top-20 xl:right-[max(1rem,calc(50%-33cqh))] w-[168px] [@media(max-width:319px)]:w-[118px] sm:w-[228px] [@media(orientation:landscape)_and_(max-width:1279px)]:w-[min(228px,20vw)] xl:w-[238px]"
              >
                <img
                  alt="Crystal Clear Full HD IPS Anti-Glare Display"
                  width="597"
                  height="113"
                  decoding="async"
                  data-nimg="1"
                  className="w-full h-auto"
                  style={{"color": "transparent"}}
                  src="/site-assets/669fdb5325693102b229.webp"
                 />
              </div>
              <div
                className="absolute bottom-14 left-2 sm:bottom-16 sm:left-4 [@media(orientation:landscape)_and_(max-width:1279px)]:bottom-auto [@media(orientation:landscape)_and_(max-width:1279px)]:top-1/2 [@media(orientation:landscape)_and_(max-width:1279px)]:-translate-y-1/2 xl:bottom-24 xl:left-[max(1rem,calc(50%-42cqh))] w-[194px] [@media(max-width:319px)]:w-[130px] sm:w-[263px] [@media(orientation:landscape)_and_(max-width:1279px)]:w-[min(263px,20vw)] xl:w-[274px]"
              >
                <img
                  alt="Powered by Octa-Core MediaTek Genio 720"
                  width="706"
                  height="120"
                  decoding="async"
                  data-nimg="1"
                  className="w-full h-auto"
                  style={{"color": "transparent"}}
                  src="/site-assets/3017ebb79c6b1de2f150.webp"
                 />
              </div>
              <div
                className="absolute bottom-4 right-2 sm:bottom-6 sm:right-4 [@media(orientation:landscape)_and_(max-width:1279px)]:bottom-[12%] xl:bottom-6 xl:right-[max(1rem,calc(50%-42cqh))] w-[170px] [@media(max-width:319px)]:w-[118px] sm:w-[230px] [@media(orientation:landscape)_and_(max-width:1279px)]:w-[min(230px,20vw)] xl:w-[240px]"
              >
                <img
                  alt="Up to 12 Hours Battery Life"
                  width="603"
                  height="67"
                  decoding="async"
                  data-nimg="1"
                  className="w-full h-auto"
                  style={{"color": "transparent"}}
                  src="/site-assets/99ab8b0c17868cf3c32a.webp"
                 />
              </div>
            </div>
            <div className="xl:hidden relative w-full h-full">
              <div className="relative w-full h-full flex items-center justify-center">
                <div
                  className="absolute w-[85%] h-[70%] rounded-full pointer-events-none"
                  style={{"background": "radial-gradient(ellipse, rgba(183,255,0,0.35) 0%, rgba(183,255,0,0.08) 40%, transparent 70%)", "filter": "blur(35px)"}}
                 />
                <div
                  className="relative w-full h-full [@media(orientation:landscape)_and_(max-width:1279px)]:w-[56%]"
                >
                  <img
                    alt="Primebook 3"
                    fetchPriority="low"
                    decoding="async"
                    data-nimg="fill"
                    className="object-contain drop-shadow-[0_20px_40px_rgba(183,255,0,0.25)]"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/9b49713add3c79bfa53a.webp"
                   />
                </div>
              </div>
            </div>
            <div className="hidden xl:block relative w-full h-full [container-type:size]">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{"background": "radial-gradient(circle at center, rgba(183,255,0,0.18) 0%, transparent 55%)", "filter": "blur(30px)"}}
               />
              <div
                className="absolute left-[min(calc(50%+32cqh),calc(100%-71px))] top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <img
                  alt="Drag the laptop to rotate it 360 degrees"
                  width="63"
                  height="37"
                  decoding="async"
                  data-nimg="1"
                  style={{"color": "transparent"}}
                  src="/site-assets/326f65631f9946bd395c.png"
                 />
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="text-prime-neon/70 text-sm">
                  Primebook loading…
                </p>
              </div>
            </div>
          </div>
          <div className="xl:hidden flex flex-col items-center text-center order-3 shrink-0">
            <div className="flex items-center gap-6 sm:gap-10">
              <div className="flex flex-col items-center">
                <span
                  className="font-prime-body font-medium text-white text-3xl [@media(max-width:319px)]:text-2xl sm:text-4xl [@media(max-height:500px)_and_(orientation:landscape)]:text-2xl leading-none"
                >
                  ₹35,990/-
                </span>
              </div>
            </div>
            <div className="mt-3 [@media(max-height:500px)_and_(orientation:landscape)]:mt-1.5">
              <a
                href="https://shop.primebook.in/products/primebook-3-max"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy Now Primebook 3 Max on the Primebook store"
                className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed bg-black"
              >
                BUY NOW
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        className={"relative h-lvh w-full overflow-hidden cv-auto [@media(min-width:768px)_and_(orientation:portrait)]:[&>video:first-of-type]:!hidden [@media(min-width:768px)_and_(orientation:portrait)]:[&>video:last-of-type]:!block"}
      >
        <video
          className="hidden md:block absolute inset-0 w-full h-full object-cover "
          poster="/site-assets/4f0668a8a5eb17a3cd31.webp"
          muted
          loop
          playsInline
          preload="none"
          disableremoteplayback=""
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src="/site-assets/aa5ff51a7ec2434cfe7e.webm" type="video/webm" />
        </video>
        <video
          className="md:hidden absolute inset-0 w-full h-full object-cover "
          poster="/site-assets/3e3877caebc0936d3cc2.webp"
          muted
          loop
          playsInline
          preload="none"
          disableremoteplayback=""
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src="/site-assets/6439f11b582c13c11983.webm" type="video/webm" />
        </video>
      </section>
      <section style={{"height": "400vh"}}>
        <div className="sticky top-0 h-lvh w-full overflow-hidden">
          <canvas
            className="absolute w-full h-full pointer-events-none [@media(min-aspect-ratio:16/9)_and_(max-height:759px)]:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
           />
          <div
            style={{"opacity": "0", "willChange": "opacity"}}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-[5]"
          >
            <div className="relative w-full h-full">
              <picture>
                <source
                  media="(min-width: 1280px), (orientation: landscape)"
                  srcSet="/site-assets/2714a96da63d06a8efd7.webp"
                 />
                <source media="(min-width: 768px)" srcSet="/site-assets/8aaf622afa6c88d6513f.webp" />
                <img
                  src="/site-assets/7b15cb2973453b61d330.webp"
                  alt="Primebook 3 laptop"
                  className="block w-full h-full object-cover xl:object-top [@media(orientation:landscape)]:object-top [@media(min-aspect-ratio:16/9)_and_(max-height:759px)]:object-contain [@media(min-aspect-ratio:16/9)_and_(max-height:759px)]:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
                  draggable="false"
                 />
              </picture>
              <video
                src="/site-assets/838cb7863ca50dc0abd0.webm"
                style={{"opacity": "1", "willChange": "opacity"}}
                className="absolute object-cover"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
               />
              <video
                src="/site-assets/e360fa2d56785582f265.webm"
                style={{"opacity": "0", "willChange": "opacity"}}
                className="absolute object-cover"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
               />
              <video
                src="/site-assets/26e524265f7127896ffb.webm"
                style={{"opacity": "0", "willChange": "opacity"}}
                className="absolute object-cover"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
               />
              <video
                src="/site-assets/d040e41573cf0ea7912c.webm"
                style={{"opacity": "0", "willChange": "opacity"}}
                className="absolute object-cover"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
               />
              <video
                src="/site-assets/b37a49b7aaf6ade05d0e.webm"
                style={{"opacity": "0", "willChange": "opacity"}}
                className="absolute object-cover"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
               />
            </div>
          </div>
          <div
            style={{"opacity": "0", "willChange": "opacity"}}
            className="absolute top-0 left-0 right-0 pt-24 sm:pt-28 lg:pt-24 [@media(max-height:500px)]:pt-[80px] text-center z-10 px-4 sm:px-8"
          >
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon lg:!text-[min(72px,5.6vw,9vh)] [@media(min-width:1280px)_and_(max-height:800px)]:!text-5xl [@media(max-height:500px)]:!text-3xl [@media(max-width:219px)]:!text-[9vw]"
            >
              Experience PrimeOS
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-1 [@media(max-height:500px)]:!text-sm [@media(max-width:219px)]:!text-[4.6vw]"
            >
              India's first laptop OS, fueling Primebook.
            </p>
          </div>
          <div
            style={{"opacity": "0", "willChange": "opacity"}}
            className="absolute bottom-0 left-0 right-0 z-10 pb-10 sm:pb-12 lg:pb-6 [@media(max-height:500px)]:pb-3"
          >
            <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
              <div className="flex justify-center">
                <div
                  className="flex gap-1.5 [@media(max-width:259px)]:gap-1 [@media(max-width:259px)]:p-1 sm:gap-2 bg-[#4B693A]/30 backdrop-blur-md border border-prime-neon/30 rounded-3xl sm:rounded-2xl p-2 sm:p-3"
                >
                  <button
                    type="button"
                    aria-pressed="true"
                    className={"group flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2\n                                            w-[60px] h-[60px] max-[359px]:w-[16vw] max-[359px]:h-[16vw] [@media(max-width:259px)]:!w-[17vw] [@media(max-width:259px)]:!h-[17vw] [@media(max-width:259px)]:!gap-0.5 [@media(max-width:259px)]:!rounded-lg sm:w-[140px] sm:h-[56px] lg:w-[175px] lg:h-[64px] [@media(min-width:640px)_and_(orientation:portrait)]:!w-[min(120px,17vw)] [@media(min-width:640px)_and_(orientation:portrait)]:!h-[min(120px,17vw)] [@media(min-width:640px)_and_(orientation:portrait)]:!flex-col [@media(max-height:500px)]:h-[44px] [@media(max-width:767px)_and_(orientation:landscape)]:!w-[17vw] [@media(max-width:767px)_and_(orientation:landscape)]:!px-1.5 sm:px-3 lg:px-4\n                                            backdrop-blur-sm border rounded-2xl sm:rounded-xl cursor-pointer transition-colors\n                                            !text-prime-black !bg-prime-neon !border-prime-neon"}
                  >
                    <img
                      alt="Android based OS"
                      width="32"
                      height="32"
                      decoding="async"
                      data-nimg="1"
                      className="w-6 h-6 [@media(max-width:259px)]:w-4 [@media(max-width:259px)]:h-4 sm:w-7 sm:h-7 lg:w-9 lg:h-9 shrink-0 transition brightness-0"
                      style={{"color": "transparent"}}
                      src="/site-assets/7c5d8111fd829fcb7de3.svg"
                     />
                    <span
                      className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight text-center [@media(max-width:259px)]:!text-[7px] [@media(max-width:259px)]:!leading-tight sm:text-left lg:!text-[15px] [@media(min-width:640px)_and_(orientation:portrait)]:!text-center [@media(min-width:640px)_and_(orientation:portrait)]:!text-[min(15px,2.2vw)]"
                    >
                      Android based OS
                    </span>
                  </button>
                  {groupData.map((item, index) => (
                    <Group key={index} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative w-full h-lvh bg-prime-black overflow-hidden hidden wide:block cv-auto">
        <div className="absolute inset-0">
          <img
            alt="Primebook characters"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "1", "transform": "scale(1)", "transformOrigin": "50% 50%", "transition": "opacity 1.2s cubic-bezier(0.25, 0.1, 0.25, 1), transform 1.6s cubic-bezier(0.25, 0.1, 0.25, 1)", "willChange": "opacity, transform"}}
            src="/site-assets/2465332ecfed897f4e15.webp"
           />
          <img
            alt="The Primebook characters group photo, dimmed"
            fetchPriority="low"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "opacity"}}
            src="/site-assets/8399aa47dd7c126107e1.webp"
           />
          <img
            alt="PROFESSIONALS"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.3s ease", "willChange": "opacity"}}
            src="/site-assets/11a805889dec7a32cc1b.webp"
           />
          <img
            alt="CODERS"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.3s ease", "willChange": "opacity"}}
            src="/site-assets/d2280ec522fac1d9f90b.webp"
           />
          <img
            alt="CREATORS"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.3s ease", "willChange": "opacity"}}
            src="/site-assets/42eaa8e5c9c618c0adf6.webp"
           />
          <img
            alt="GAMERS"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.3s ease", "willChange": "opacity"}}
            src="/site-assets/90698726b19c72742496.webp"
           />
          <img
            alt="STUDENTS"
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent", "opacity": "0", "transition": "opacity 0.3s ease", "willChange": "opacity"}}
            src="/site-assets/16a5adf8f057608cabc0.webp"
           />
        </div>
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{"opacity": "1", "transition": "opacity 0.4s ease"}}
        >
          <span className="absolute top-6 left-6 w-4 h-4 bg-prime-neon" />
          <span className="absolute top-6 right-6 w-4 h-4 bg-prime-neon" />
          <span className="absolute bottom-6 left-6 w-4 h-4 bg-prime-neon" />
          <span className="absolute bottom-6 right-6 w-4 h-4 bg-prime-neon" />
        </div>
        <div
          className="absolute z-20 flex items-center pointer-events-none"
          style={{"left": "32.63888888888889%", "top": "40.370370370370374%", "transform": "translate(-100%, -50%)", "opacity": "1", "transition": "opacity 0.5s ease"}}
        >
          <span
            className="flex items-center rounded-xl border border-prime-neon/20 bg-black/80 backdrop-blur-sm px-3 py-1.5"
          >
            <span
              className="font-prime-display text-[10px] font-medium uppercase tracking-[0.12em] text-prime-neon whitespace-nowrap"
            >
              Click me
            </span>
          </span>
          <span className="block h-px w-7 bg-gradient-to-r from-prime-neon/30 to-prime-neon" />
        </div>
        <div className="absolute inset-0 z-20">
          {absoluteData.map((item, index) => (
            <Absolute key={index} {...item} />
          ))}
        </div>
        <div
          className="absolute bottom-8 left-0 right-0 z-10 px-8"
          style={{"opacity": "1", "transition": "opacity 0.4s ease"}}
        >
          <div className="text-center">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon [@media(max-width:1279px)_and_(orientation:landscape)]:!text-[min(72px,4.4vw,8vh)]"
            >
              <span className="font-normal">
                {"For Every "}
              </span>
              <br />
              Prime Character Energy
            </h2>
          </div>
        </div>
      </section>
      <div className="wide:hidden">
        <section
          className="w-full min-h-lvh flex flex-col bg-prime-black pt-[88px] pb-10 px-4 overflow-hidden cv-auto"
        >
          <div className="mb-6 text-center">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon [@media(max-width:319px)]:!text-[9vw]"
            >
              <span className="font-normal">
                {"For Every "}
              </span>
              <br />
              Prime Character Energy
            </h2>
          </div>
          <div
            className="relative flex-1 min-h-0 [@media(max-width:319px)]:min-h-[125vw] [@media(max-height:420px)_and_(orientation:landscape)]:min-h-[320px] [@media(orientation:portrait)_and_(max-width:767px)_and_(max-height:700px)_and_(min-aspect-ratio:3/5)]:min-h-[115vw] rounded-2xl overflow-hidden border border-prime-neon/20 touch-pan-y"
          >
            {absolute2Data.map((item, index) => (
              <Absolute2 key={index} {...item} />
            ))}
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 pt-16 z-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
                <div
                  className="inline-block px-6 py-2"
                  style={{"background": "#A0FF00", "clipPath": "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)"}}
                >
                  <span className="font-prime-display font-semibold text-xl text-[#0F0F0E]">
                    PROFESSIONALS
                  </span>
                </div>
                <img
                  alt="PrimeOffice, WPS Office, Google Meet and Gmail app icons"
                  width="580"
                  height="125"
                  decoding="async"
                  data-nimg="1"
                  className="ml-auto h-7 w-auto shrink-0 sm:h-10"
                  style={{"color": "transparent"}}
                  src="/site-assets/89799f1e7beef937df66.webp"
                 />
              </div>
              <p
                className="font-prime-heading font-light text-base text-white whitespace-pre-line leading-snug mb-2"
              >
                For those who stay ahead of the pace.
              </p>
              <div className="overflow-hidden" style={{"maxHeight": "0", "opacity": "0"}}>
                <div className="bg-prime-neon/10 border border-prime-neon/30 rounded-lg p-3 mt-2">
                  <p className="font-prime-display text-xs text-white/85 leading-relaxed">
                    Work doesn't slow down. Neither should you. The latest PrimeOS brings max productivity with desktop-class PrimeOffice and PrimeAGNT AI. Access pro-apps like Tally Prime via PrimeX Cloud PC, plus a 2K webcam with Noise-Cancellation mics for sharper calls.
                  </p>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {flex2Data.map((item, index) => (
                    <Flex2 key={index} {...item} />
                  ))}
                </div>
              </div>
              <p className="text-prime-neon/50 text-[10px] font-prime-body mt-2">
                Tap to read more
              </p>
            </div>
          </div>
          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-2 bg-prime-neon/10 px-6 py-4 rounded-full">
              <div className="w-8 h-2 rounded-full bg-prime-neon/30 overflow-hidden cursor-pointer">
                <div
                  className="h-full bg-prime-neon rounded-full animate-dot-progress"
                  style={{"animationPlayState": "running"}}
                 />
              </div>
              <div className="w-2 h-2 rounded-full bg-prime-neon cursor-pointer" />
              <div className="w-2 h-2 rounded-full bg-prime-neon cursor-pointer" />
              <div className="w-2 h-2 rounded-full bg-prime-neon cursor-pointer" />
              <div className="w-2 h-2 rounded-full bg-prime-neon cursor-pointer" />
            </div>
          </div>
        </section>
      </div>
      <section
        className="relative w-full overflow-hidden bg-prime-black py-12 [@media(max-width:319px)]:pt-[84px] sm:py-16 [@media(max-height:620px)_and_(orientation:landscape)]:pt-[80px] [@media(max-height:620px)_and_(orientation:landscape)]:pb-3 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-24 lg:pb-4 [@media(min-width:1280px)_and_(max-height:800px)]:pt-[88px] cv-auto"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{"background": "linear-gradient(121deg, rgba(183,255,0,0.25) 0%, rgba(183,255,0,0) 73%), linear-gradient(296deg, rgba(183,255,0,0.21) 0%, rgba(183,255,0,0) 55%)"}}
         />
        <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 relative z-10">
          <div
            className="mx-auto flex w-fit items-center gap-[13px] rounded-full bg-[#0C0C0B] py-[1.5px] pl-1 pr-[23px] sm:gap-4 sm:pr-7 lg:gap-[18px] lg:pl-1.5 lg:pr-8"
            style={{"boxShadow": "0 0 10px 0 rgba(183,255,0,0.38), 0 0 26px 2px rgba(183,255,0,0.22), 0 0 46px 8px rgba(183,255,0,0.11)"}}
          >
            <img
              alt="PrimeAGNT voice waveform mark"
              width="157"
              height="157"
              decoding="async"
              data-nimg="1"
              className="h-14 w-14 shrink-0 sm:h-16 sm:w-16 lg:h-[78px] lg:w-[78px] [@media(min-width:1280px)_and_(max-height:800px)]:h-[62px] [@media(min-width:1280px)_and_(max-height:800px)]:w-[62px]"
              style={{"color": "transparent"}}
              src="/site-assets/cde94f5147d3b8e1b333.webp"
             />
            <span className="flex flex-col">
              <span
                className="font-prime-body text-[17px] font-medium leading-[1.35] text-prime-neon sm:text-xl lg:text-[23.69px] [@media(min-width:1280px)_and_(max-height:800px)]:text-[19px]"
              >
                PrimeAGNT
              </span>
              <span
                className="font-prime-heading text-[13.5px] leading-[1.32] text-white sm:text-base lg:text-[18.53px] [@media(min-width:1280px)_and_(max-height:800px)]:text-[15px]"
              >
                One Prompt. Everything Done
              </span>
            </span>
          </div>
        </div>
        <div className="relative z-10 mt-6 w-full sm:mt-8 lg:mt-4">
          <div className={"swiper [perspective:none]! [&_*]:[transform-style:flat]!"}>
            <div className="swiper-wrapper">
              {swiperSlideData.map((item, index) => (
                <SwiperSlide key={index} {...item} />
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
              YOU COMMAND. IT EXECUTES.
            </span>
            <span
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight invisible [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
            >
              YOUR APPS. IT WORKS ACROSS.
            </span>
            <span
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight invisible [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
            >
              YOU TOP UP. IT KEEPS GOING.
            </span>
            <h3
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight [grid-area:1/1] font-prime-heading! text-[28px]! leading-[1.32]! text-white sm:text-[35px]! lg:text-[42.69px]! [@media(min-width:1280px)_and_(max-height:800px)]:text-[34px]! [@media(max-height:620px)_and_(orientation:landscape)]:text-[26px]!"
            >
              YOU COMMAND. IT EXECUTES.
            </h3>
          </div>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed line-clamp-2 max-w-xl min-h-[40px] text-[15px]! font-medium leading-[1.32]! text-white/70"
          >
            Create, order, schedule, research and more. PrimeAGNT takes your tasks from prompt to completion.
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
      <section className="relative z-10 bg-prime-black" style={{"height": "600vh"}}>
        <Sticky />
      </section>
      <section className="relative" style={{"height": "400vh"}}>
        <div className="sticky top-0 h-lvh overflow-hidden bg-black">
          <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{"background": "linear-gradient(0deg, rgba(160,255,0,0.30) 0%, rgba(160,255,0,0) 55%)"}}
           />
          <div
            className="absolute top-0 left-0 right-0 pt-[80px] sm:pt-20 [@media(max-height:500px)_and_(orientation:landscape)]:pt-[76px] text-center z-20 pointer-events-none px-4"
          >
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon lg:!text-[min(72px,5.6vw,9vh)] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!text-3xl [@media(max-width:319px)]:!text-[9vw] [@media(max-height:310px)_and_(orientation:landscape)]:!text-xl"
            >
              Cared By Us. Loved By You.
            </h2>
            <p
              className="font-prime-heading font-normal text-xl [@media(max-width:319px)]:text-[6vw] [@media(max-height:310px)_and_(orientation:landscape)]:!text-sm sm:text-3xl lg:text-[min(48px,3.75vw,6vh)] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:text-lg text-white mt-1 text-center"
            >
              After Sales Service
            </p>
          </div>
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 translate-y-[10svh] sm:translate-y-[30svh]"
          >
            <svg viewBox="0 0 542 542" className="absolute w-[85vw] sm:w-[70svh] lg:w-[90svh]" fill="none">
              <circle
                cx="271"
                cy="271"
                r="261"
                stroke="#b7ff00"
                strokeOpacity="1"
                strokeDasharray="none"
                strokeLinecap="round"
               />
            </svg>
            <svg viewBox="0 0 542 542" className="absolute w-[68vw] sm:w-[56svh] lg:w-[72svh]" fill="none">
              <circle
                cx="271"
                cy="271"
                r="261"
                stroke="#b7ff00"
                strokeOpacity="1"
                strokeDasharray="none"
                strokeLinecap="round"
               />
            </svg>
            <div
              className="absolute top-1/2 left-1/2 w-[65vw] h-[65vw] sm:w-[54svh] sm:h-[54svh] lg:w-[69.3svh] lg:h-[69.3svh]"
              style={{"transform": "translate(-50%, -50%) rotate(0deg)", "transition": "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "transform"}}
            >
              <div
                className="absolute top-0 left-1/2"
                style={{"transform": "translate(-50%, -50%) rotate(0deg)", "transition": "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)"}}
              >
                <img
                  src="/site-assets/d0868d29e90f401644d1.webp"
                  alt="Primebook logo"
                  width="28"
                  height="28"
                  decoding="async"
                  className="w-7 h-7 object-contain"
                  style={{"filter": "drop-shadow(0 0 6px rgba(183,255,0,0.9)) brightness(1.3)"}}
                 />
              </div>
              <div
                className="absolute top-1/2 right-0"
                style={{"transform": "translate(50%, -50%) rotate(0deg)", "transition": "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)"}}
              >
                <img
                  src="/site-assets/d0868d29e90f401644d1.webp"
                  alt="Primebook logo"
                  width="28"
                  height="28"
                  decoding="async"
                  className="w-7 h-7 object-contain"
                  style={{"filter": "drop-shadow(0 0 6px rgba(183,255,0,0.9)) brightness(1.3)"}}
                 />
              </div>
              <div
                className="absolute bottom-0 left-1/2"
                style={{"transform": "translate(-50%, 50%) rotate(0deg)", "transition": "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)"}}
              >
                <img
                  src="/site-assets/d0868d29e90f401644d1.webp"
                  alt="Primebook logo"
                  width="28"
                  height="28"
                  decoding="async"
                  className="w-7 h-7 object-contain"
                  style={{"filter": "drop-shadow(0 0 6px rgba(183,255,0,0.9)) brightness(1.3)"}}
                 />
              </div>
              <div
                className="absolute top-1/2 left-0"
                style={{"transform": "translate(-50%, -50%) rotate(0deg)", "transition": "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)"}}
              >
                <img
                  src="/site-assets/d0868d29e90f401644d1.webp"
                  alt="Primebook logo"
                  width="28"
                  height="28"
                  decoding="async"
                  className="w-7 h-7 object-contain"
                  style={{"filter": "drop-shadow(0 0 6px rgba(183,255,0,0.9)) brightness(1.3)"}}
                 />
              </div>
            </div>
          </div>
          <div
            className="absolute inset-0 z-20"
            style={{"opacity": "1", "transform": "translateY(0px)", "pointerEvents": "auto", "transition": "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "opacity, transform"}}
          >
            <img
              src="/site-assets/0aa17e420caf832e1f9f.webp"
              alt="Tech Buddy"
              decoding="async"
              className="absolute left-1/2 -translate-x-1/2 w-auto max-w-[100vw] sm:max-w-none object-contain object-bottom top-[26%] h-[55%] sm:top-[max(28%,12rem)] sm:h-[min(70%,calc(98%-12rem))] lg:top-[max(30%,15.25rem)] lg:h-[min(70%,calc(98%-15.25rem))] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!top-[140px] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!h-[calc(100%-205px)] [@media(max-width:319px)]:!top-[46%] [@media(max-width:319px)]:!h-[30%] [@media(max-height:310px)_and_(orientation:landscape)]:!top-[118px] [@media(max-height:310px)_and_(orientation:landscape)]:!h-[calc(100%-180px)]"
             />
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
              style={{"height": "30%", "background": "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"}}
             />
            <div
              className="absolute bottom-0 left-0 right-0 pb-10 [@media(max-width:319px)]:pb-4 [@media(max-height:500px)_and_(orientation:landscape)]:pb-3 text-center z-20 px-4"
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white lg:!text-[min(36px,2.6vw,5vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-lg [@media(max-width:319px)]:!text-[6vw]"
              >
                Tech Buddy
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-2 max-w-xl mx-auto lg:!text-[min(20px,1.5vw,2.8vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-xs [@media(max-height:500px)_and_(orientation:landscape)]:mt-1 [@media(max-width:319px)]:!text-[4.6vw] [@media(max-width:319px)]:mt-1"
              >
                Your personal tech side kick by your side from day one, resolving real issues, fast.
              </p>
            </div>
          </div>
          <div
            className="absolute inset-0 z-20"
            style={{"opacity": "0", "transform": "translateY(2rem)", "pointerEvents": "none", "transition": "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "opacity, transform"}}
          >
            <img
              src="/site-assets/132f2fc1805bd0b67ca8.webp"
              alt="Pan India Support"
              decoding="async"
              className="absolute left-1/2 -translate-x-1/2 w-auto max-w-[90vw] sm:max-w-none object-contain object-bottom top-[16%] h-[63%] sm:top-[max(28%,12rem)] sm:h-[min(70%,calc(98%-12rem))] lg:top-[max(28%,15.25rem)] lg:h-[min(70%,calc(98%-15.25rem))] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!top-[140px] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!h-[calc(100%-205px)] [@media(max-width:319px)]:!top-[46%] [@media(max-width:319px)]:!h-[30%] [@media(max-height:310px)_and_(orientation:landscape)]:!top-[118px] [@media(max-height:310px)_and_(orientation:landscape)]:!h-[calc(100%-180px)]"
             />
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
              style={{"height": "30%", "background": "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"}}
             />
            <div
              className="absolute bottom-0 left-0 right-0 pb-10 [@media(max-width:319px)]:pb-4 [@media(max-height:500px)_and_(orientation:landscape)]:pb-3 text-center z-20 px-4"
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white lg:!text-[min(36px,2.6vw,5vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-lg [@media(max-width:319px)]:!text-[6vw]"
              >
                Pan India Support
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-2 max-w-xl mx-auto lg:!text-[min(20px,1.5vw,2.8vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-xs [@media(max-height:500px)_and_(orientation:landscape)]:mt-1 [@media(max-width:319px)]:!text-[4.6vw] [@media(max-width:319px)]:mt-1"
              >
                Need a fix? We’ve got your back. Service centres and pick-and-drop support across India.
              </p>
            </div>
          </div>
          <div
            className="absolute inset-0 z-20"
            style={{"opacity": "0", "transform": "translateY(2rem)", "pointerEvents": "none", "transition": "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "opacity, transform"}}
          >
            <img
              src="/site-assets/878aad6819c90da4778e.webp"
              alt="10AM - 7PM, 7 Days Assistance"
              decoding="async"
              className="absolute left-1/2 -translate-x-1/2 w-auto max-w-[85vw] sm:max-w-none object-contain object-bottom top-[27%] h-[53%] sm:top-[max(28%,12rem)] sm:h-[min(70%,calc(98%-12rem))] lg:top-[max(28%,15.25rem)] lg:h-[min(70%,calc(98%-15.25rem))] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!top-[140px] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!h-[calc(100%-205px)] [@media(max-width:319px)]:!top-[46%] [@media(max-width:319px)]:!h-[30%] [@media(max-height:310px)_and_(orientation:landscape)]:!top-[118px] [@media(max-height:310px)_and_(orientation:landscape)]:!h-[calc(100%-180px)]"
             />
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
              style={{"height": "30%", "background": "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"}}
             />
            <div
              className="absolute bottom-0 left-0 right-0 pb-10 [@media(max-width:319px)]:pb-4 [@media(max-height:500px)_and_(orientation:landscape)]:pb-3 text-center z-20 px-4"
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white lg:!text-[min(36px,2.6vw,5vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-lg [@media(max-width:319px)]:!text-[6vw]"
              >
                10AM - 7PM, 7 Days Assistance
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-2 max-w-xl mx-auto lg:!text-[min(20px,1.5vw,2.8vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-xs [@media(max-height:500px)_and_(orientation:landscape)]:mt-1 [@media(max-width:319px)]:!text-[4.6vw] [@media(max-width:319px)]:mt-1"
              >
                Support that shows up daily, because problems don't wait for weekdays.
              </p>
            </div>
          </div>
          <div
            className="absolute inset-0 z-20"
            style={{"opacity": "0", "transform": "translateY(2rem)", "pointerEvents": "none", "transition": "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)", "willChange": "opacity, transform"}}
          >
            <img
              src="/site-assets/e587ba6a866767d4942c.webp"
              alt="Multi-Channel Support"
              decoding="async"
              className="absolute left-1/2 -translate-x-1/2 w-auto max-w-[85vw] sm:max-w-none object-contain object-bottom top-[7%] h-[68%] sm:top-[max(28%,12rem)] sm:h-[min(68%,calc(98%-12rem))] lg:top-[max(28%,15.25rem)] lg:h-[min(68%,calc(98%-15.25rem))] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!top-[140px] [@media(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!h-[calc(100%-205px)] [@media(max-width:319px)]:!top-[46%] [@media(max-width:319px)]:!h-[30%] [@media(max-height:310px)_and_(orientation:landscape)]:!top-[118px] [@media(max-height:310px)_and_(orientation:landscape)]:!h-[calc(100%-180px)]"
             />
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
              style={{"height": "30%", "background": "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"}}
             />
            <div
              className="absolute bottom-0 left-0 right-0 pb-10 [@media(max-width:319px)]:pb-4 [@media(max-height:500px)_and_(orientation:landscape)]:pb-3 text-center z-20 px-4"
            >
              <h3
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white lg:!text-[min(36px,2.6vw,5vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-lg [@media(max-width:319px)]:!text-[6vw]"
              >
                Multi-Channel Support
              </h3>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon mt-2 max-w-xl mx-auto lg:!text-[min(20px,1.5vw,2.8vh)] [@media(max-height:500px)_and_(orientation:landscape)]:!text-xs [@media(max-height:500px)_and_(orientation:landscape)]:mt-1 [@media(max-width:319px)]:!text-[4.6vw] [@media(max-width:319px)]:mt-1"
              >
                Call, WhatsApp, email, emojis or even memes, reach us your way, we'll respond the Prime way.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="relative w-full min-h-lvh overflow-hidden cv-auto"
        style={{"background": "radial-gradient(circle at 92% 8%,  rgba(183,255,0,0.22) 0%, transparent 45%), radial-gradient(circle at 8% 92%,  rgba(183,255,0,0.14) 0%, transparent 50%), radial-gradient(ellipse 90% 85% at 50% 50%, #030600 0%, #070f00 35%, #0f2000 58%, #1a3500 78%, #2b5200 92%, #3f7000 100%)"}}
      >
        <div
          className="absolute inset-0 z-0 "
          style={{"backgroundImage": "linear-gradient(rgba(0,0,0,0.12) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(0,0,0,0.12) 1px, transparent 1px)", "backgroundSize": "90px 90px"}}
         />
        <div
          className="absolute top-6 left-6 w-4 h-4 border-t-[3px] border-l-[3px] border-prime-neon bg-prime-neon z-20"
         />
        <div
          className="absolute top-6 right-6 w-4 h-4 border-t-[3px] border-r-[3px] border-prime-neon bg-prime-neon z-20"
         />
        <div
          className="absolute bottom-6 left-6 w-4 h-4 border-b-[3px] border-l-[3px] border-prime-neon bg-prime-neon z-20"
         />
        <div
          className="absolute bottom-6 right-6 w-4 h-4 border-b-[3px] border-r-[3px] border-prime-neon bg-prime-neon z-20"
         />
        <div className="relative z-10 grid grid-cols-1 wide:grid-cols-2 min-h-lvh">
          <div
            className="relative flex items-center justify-center px-6 [@media(max-width:319px)]:px-3 py-12 pb-2 wide:py-0 wide:[@media(max-height:700px)]:pt-[83px] min-[100rem]:justify-end min-[100rem]:pr-[12%]"
          >
            <div
              className="flex flex-col items-center gap-4 text-center wide:items-start wide:gap-6 wide:[@media(max-height:500px)]:gap-3 wide:text-left"
            >
              <h2
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon wide:[@media(max-height:500px)]:!text-4xl min-[100rem]:text-[max(96px,5vw)]! [@media(max-width:319px)]:!text-[min(30px,12vw)]"
              >
                PRIMEBOOK
                <span className="wide:hidden">
                  {" "}
                </span>
                <br className="hidden wide:block" />
                IN NEWS
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white wide:max-w-md wide:text-balance wide:[@media(max-height:500px)]:!text-sm min-[100rem]:max-w-[max(36rem,30vw)] min-[100rem]:text-[max(24px,1.25vw)]!"
              >
                {"Catch Primebook making headlines with deep-tech innovations, bold launches and ideas that are Prime & Different."}
              </p>
            </div>
          </div>
          <div className="h-[max(68svh,300px)] wide:h-svh py-0 wide:py-12 px-4 wide:px-8">
            <div className="overflow-hidden h-full mask-fade-y">
              <Flex />
            </div>
          </div>
        </div>
      </section>
      <section className="relative bg-prime-black pt-20 pb-12 lg:pt-24 lg:pb-14 cv-auto">
        <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
          <div className="flex flex-col gap-4 transform-gpu isolate ">
            <div className="scroll-mt-20 ">
              <button
                className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none bg-prime-neon"}
              >
                <div className="flex-1 text-left">
                  <h3
                    className="font-prime-display font-semibold text-lg [@media(max-width:319px)]:text-[5.4vw] [@media(max-width:319px)]:whitespace-normal sm:text-2xl md:text-3xl lg:text-[46px] leading-[1.23] uppercase text-prime-black whitespace-nowrap"
                  >
                    Primebook Promise To You
                  </h3>
                </div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-black shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{"gridTemplateRows": "0fr"}}
              >
                <div className="min-h-0 overflow-hidden transition-opacity duration-300 ease-out opacity-0">
                  <div
                    className="relative flex flex-col justify-between gap-6 sm:gap-8 lg:gap-10 pt-4 sm:pt-6 lg:pt-8 pb-4 sm:pb-6 lg:pb-6"
                  >
                    <div
                      className="absolute inset-0 pointer-events-none -z-10"
                      style={{"background": "radial-gradient(ellipse at 50% 40%, rgba(183,255,0,0.08) 0%, transparent 65%)", "transform": "translateZ(0)", "willChange": "opacity"}}
                     />
                    <div
                      className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none -z-10"
                      style={{"background": "linear-gradient(to top, rgba(183,255,0,0.12) 0%, rgba(183,255,0,0.04) 40%, transparent 100%)", "transform": "translateZ(0)", "willChange": "opacity"}}
                     />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <a
                        className="group flex items-center gap-3 sm:gap-4 rounded-lg border border-prime-neon/30 px-4 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5 transition-[border-color,box-shadow] duration-300 ease-out hover:border-prime-neon/70 active:border-prime-neon/70 cursor-pointer shadow-[0_0_20px_rgba(183,255,0,0.12),0_0_50px_rgba(183,255,0,0.05)] hover:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] active:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] focus-visible:outline-none focus-visible:border-prime-neon focus-visible:ring-2 focus-visible:ring-prime-neon/50"
                        style={{"transform": "translateZ(0)", "willChange": "transform"}}
                        href="https://www.primebook.in/refund-return-policy"
                      >
                        <img
                          alt={"Refund & Shipping Policy"}
                          width="48"
                          height="48"
                          decoding="async"
                          data-nimg="1"
                          className="size-8 sm:size-10 lg:size-12 shrink-0"
                          style={{"color": "transparent"}}
                          src="/site-assets/4b129d3f29bbf0555d60.svg"
                         />
                        <div>
                          <p
                            className="font-prime-heading font-normal text-sm sm:text-base lg:text-[23px] text-prime-neon leading-[1.32]"
                          >
                            {"Refund & Shipping Policy"}
                          </p>
                          <p
                            className="font-prime-body font-normal text-xs sm:text-sm lg:text-[16px] text-white mt-0.5 leading-[1.1]"
                          >
                            Buyer protection for unwanted purchases
                          </p>
                        </div>
                      </a>
                      {group2Data.map((item, index) => (
                        <Group2 key={index} {...item} />
                      ))}
                      <a
                        className="group flex items-center gap-3 sm:gap-4 rounded-lg border border-prime-neon/30 px-4 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5 transition-[border-color,box-shadow] duration-300 ease-out hover:border-prime-neon/70 active:border-prime-neon/70 cursor-pointer shadow-[0_0_20px_rgba(183,255,0,0.12),0_0_50px_rgba(183,255,0,0.05)] hover:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] active:shadow-[inset_0_0_20px_rgba(183,255,0,0.15),inset_0_0_50px_rgba(183,255,0,0.06)] focus-visible:outline-none focus-visible:border-prime-neon focus-visible:ring-2 focus-visible:ring-prime-neon/50"
                        style={{"transform": "translateZ(0)", "willChange": "transform"}}
                        href="https://www.primebook.in/ewaste-policy"
                      >
                        <img
                          alt="E-Waste Management Policy"
                          width="48"
                          height="48"
                          decoding="async"
                          data-nimg="1"
                          className="size-8 sm:size-10 lg:size-12 shrink-0"
                          style={{"color": "transparent"}}
                          src="/site-assets/6a4cfd2c8a102354a665.svg"
                         />
                        <div>
                          <p
                            className="font-prime-heading font-normal text-sm sm:text-base lg:text-[23px] text-prime-neon leading-[1.32]"
                          >
                            E-Waste Management Policy
                          </p>
                          <p
                            className="font-prime-body font-normal text-xs sm:text-sm lg:text-[16px] text-white mt-0.5 leading-[1.1]"
                          >
                            Responsible recycling for a cleaner, safer environment
                          </p>
                        </div>
                      </a>
                    </div>
                    <div className="flex flex-col items-center gap-4 sm:gap-6">
                      <p
                        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed font-prime-heading font-light text-sm sm:text-lg lg:text-[27px] leading-[1.32] text-white text-center max-w-3xl"
                      >
                        From purchase to privacy, our policies are built to keep your experience secure, transparent, and hassle-free.
                      </p>
                      <Link
                        aria-label="Get in touch with Primebook support"
                        className="font-prime-body px-6 py-3 text-base border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed "
                        href="/contact-us"
                      >
                        Get in touch
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
