import { Link, PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Mt8 from "./Mt8.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook Blogs - Technology, Education, Student Life & More",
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

const inlineFlexData = [
  {"href1": "https://www.primebook.in/blog-category/all-about-primebook", "text1": "All About Primebook"},
  {"href1": "https://www.primebook.in/blog-category/customer-reviews", "text1": "Customer Reviews"},
  {"href1": "https://www.primebook.in/blog-category/trendy-tech-talks", "text1": "Trendy Tech Talks"},
  {"href1": "https://www.primebook.in/blog-category/educational-bytes", "text1": "Educational Bytes"},
  {"href1": "https://www.primebook.in/blog-category/how-to", "text1": "How To"},
  {"href1": "https://www.primebook.in/blog-category/students-corner", "text1": "Student's Corner"},
];

function InlineFlex({ href1, text1 }) {
  return (
    <a
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] sm:px-5 border-prime-neon/70 text-white hover:border-prime-neon hover:text-prime-neon"
      href={href1}
    >
      {text1}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-arrow-right size-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </a>
  );
}

const swiperSlideData = [
  {"href1": "https://www.primebook.in/blog/what-is-an-agentic-operating-system", "alt1": "What Is An Agentic Operating System?", "src1": "/site-assets/6e0f2ec11d09b0c6873e.webp"},
  {"href1": "https://www.primebook.in/blog/using-linux-applications-on-primeos-a-primelinux-guide", "alt1": "Using Linux Applications on PrimeOS: A PrimeLinux Guide", "src1": "/site-assets/8f2a10c236ca95e97947.webp"},
  {"href1": "https://www.primebook.in/blog/ai-laptops-vs-agentic-laptops-what-is-the-difference", "alt1": "AI Laptops Vs. Agentic Laptops: What is the Difference?", "src1": "/site-assets/d388cd3bda7088e5128f.webp"},
  {"href1": "https://www.primebook.in/blog/what-is-the-ai-workspace-in-primeagnt-and-how-does-it-work", "alt1": "What Is the AI Workspace in PrimeAGNT and How Does It Work", "src1": "/site-assets/40c81ec999a802be4ee3.webp"},
  {"href1": "https://www.primebook.in/blog/how-to-compare-two-versions-of-a-document-in-google-docs", "alt1": "How to Compare Two Versions of a Document in Google Docs", "src1": "/site-assets/498aa9a0805a1ea35809.webp"},
  {"href1": "https://www.primebook.in/blog/chromeos-vs-primeos-whats-the-difference", "alt1": "Chromeos Vs Primeos: What's The Difference", "src1": "/site-assets/1453b8a55c504d9d2a5b.webp"},
];

function SwiperSlide({ href1, alt1, src1 }) {
  return (
    <div className="swiper-slide h-full">
      <a className="block lg:landscape:h-full" href={href1}>
        <div
          className="relative aspect-video w-full overflow-hidden rounded-2xl lg:landscape:mx-auto lg:landscape:h-full lg:landscape:w-auto lg:landscape:max-w-full"
        >
          <img
            alt={alt1}
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src={src1}
           />
        </div>
      </a>
    </div>
  );
}

const swiperSlide2Data = [
  {"text1": "NEW LAUNCH", "text2": "Primebook 3 Max", "text3": "Our best-ever Primebook. Built with OP performance, vivid display, killer battery, PrimeOS & AI that works smarter.", "alt1": "Primebook 3 Max", "src1": "/site-assets/afe9ae3ce6cc5375b51b.webp", "text4": "₹35,990/-", "href1": "https://shop.primebook.in/products/primebook-3-max", "href2": "https://shop.primebook.in/products/primebook-3-max", "label1": "View Primebook 3 Max on the Primebook store"},
  {"text1": "POPULAR", "text2": "Primebook 2 Max", "text3": "The fastest-selling laptop of 2025, built with a massive display and powerful performance to help you do more.", "alt1": "Primebook 2 Max", "src1": "/site-assets/22ccb60c090c87da2654.webp", "text4": "₹30,990/-", "href1": "https://shop.primebook.in/products/primebook-2-max-new-launch", "href2": "https://shop.primebook.in/products/primebook-2-max-new-launch", "label1": "View Primebook 2 Max on the Primebook store"},
  {"text1": "MOST PURCHASED", "text2": "Primebook 2 Pro", "text3": "Our best-selling laptop yet, combining all-day battery life with a portable powerhouse built for everything you do.", "alt1": "Primebook 2 Pro", "src1": "/site-assets/2030aa280c1b97f537a0.webp", "text4": "₹28,990/-", "href1": "https://shop.primebook.in/products/primebook-2-pro-new-launch", "href2": "https://shop.primebook.in/products/primebook-2-pro-new-launch", "label1": "View Primebook 2 Pro on the Primebook store"},
];

function SwiperSlide2({ text1, text2, text3, alt1, src1, text4, href1, href2, label1 }) {
  return (
    <div className="swiper-slide h-full">
      <div
        className="flex flex-col rounded-2xl border border-prime-neon/10 bg-[#080b08] bg-[radial-gradient(120%_130%_at_0%_25%,rgba(183,255,0,0.22),transparent_72%)] p-5 lg:p-4 "
      >
        <span
          className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight w-fit rounded-full border border-white/40 bg-prime-black px-4 py-1.5 uppercase tracking-wider text-white"
        >
          {text1}
        </span>
        <h3
          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon"
        >
          {text2}
        </h3>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 text-white/60 text-xs! sm:text-sm! lg:text-base!"
        >
          {text3}
        </p>
        <div
          className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-xl lg:mt-4 lg:landscape:aspect-auto lg:landscape:h-[22svh]"
        >
          <img
            alt={alt1}
            decoding="async"
            data-nimg="fill"
            className="object-cover"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src={src1}
           />
        </div>
        <div className="mt-auto flex flex-col">
          <p
            className="font-prime-body leading-none text-4xl sm:text-6xl lg:text-7xl mt-5 text-prime-neon text-3xl! lg:mt-4 lg:text-4xl!"
          >
            {text4}
          </p>
          <div className="mt-5 flex items-center justify-between lg:mt-4">
            <a
              href={href1}
              target="_blank"
              rel="noopener noreferrer"
              className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-white! hover:text-prime-black! active:text-prime-black!"
            >
              Shop now
            </a>
            <a
              href={href2}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label1}
              className="text-prime-neon transition-transform hover:translate-x-1"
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
                className="lucide lucide-arrow-right h-6 w-6"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <PageFrame meta={meta}>
      <FixedHeader />
      <main>
        <section
          className="relative flex flex-col justify-start overflow-hidden bg-prime-black pt-18 lg:pt-20 md:landscape:min-h-svh md:landscape:justify-center lg:min-h-svh"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-[radial-gradient(40%_55%_at_0%_0%,rgba(183,255,0,0.20),transparent_60%),radial-gradient(200%_160%_at_100%_100%,rgba(183,255,0,0.30),transparent_95%)]"
           />
          <div
            className="absolute inset-0 z-0 "
            style={{"backgroundImage": "linear-gradient(rgba(183,255,0,0.10) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(183,255,0,0.10) 1px, transparent 1px)", "backgroundSize": "60px 60px"}}
           />
          <div
            className="relative z-10 mx-auto grid w-full max-w-[1280px] min-[100rem]:max-w-[max(80rem,86vw)] grid-cols-1 items-center gap-8 px-6 pt-12 pb-0 sm:px-10 lg:static lg:grid-cols-2 lg:gap-4 lg:px-16 lg:py-16"
          >
            <div className="relative z-10">
              <h1
                className="font-prime-display text-4xl sm:text-6xl lg:text-8xl leading-none font-bold lg:text-7xl! xl:text-8xl! min-[100rem]:text-[max(6rem,5.6vw)]!"
              >
                <span className="whitespace-nowrap text-prime-neon">
                  Prime Time
                </span>
                <br />
                <span className="text-white">
                  Blogs
                </span>
              </h1>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-md text-white/80 lg:mt-6 min-[100rem]:max-w-[max(28rem,24vw)] min-[100rem]:text-[max(20px,1.15vw)]!"
              >
                Explore our ideas, innovations, and the disruptions reshaping the tech universe.
              </p>
            </div>
            <div className="relative lg:static">
              <img
                alt="Primebook blog articles previewed across tilted phone screens"
                width="2369"
                height="2152"
                decoding="async"
                data-nimg="1"
                className="ml-auto h-auto w-full max-w-[580px] lg:absolute lg:bottom-0 lg:right-0 lg:z-10 lg:h-[calc(100svh-83px-3rem)] lg:w-auto lg:max-w-[52vw] lg:object-contain lg:object-right-bottom"
                style={{"color": "transparent"}}
                src="/site-assets/0544bff29bf83cde4630.webp"
               />
            </div>
          </div>
        </section>
        <div className="px-4 pt-8 lg:pt-10">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="relative mx-auto max-w-2xl">
              <div
                className="flex items-center gap-3 rounded-full border border-prime-neon/40 bg-[#080b08] px-5 py-3 transition-colors focus-within:border-prime-neon"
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
                  className="lucide lucide-search h-5 w-5 shrink-0 text-prime-neon"
                  aria-hidden="true"
                >
                  <path d="m21 21-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
                <input
                  type="search"
                  placeholder="Search blogs..."
                  aria-label="Search blogs"
                  className="w-full bg-transparent font-prime-heading text-white outline-none placeholder:text-white/40"
                  defaultValue=""
                 />
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 pt-8 lg:pt-10">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              <Link
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 font-prime-heading text-sm transition-colors bg-[radial-gradient(130%_150%_at_50%_150%,rgba(183,255,0,0.55),transparent_62%)] sm:px-5 border-prime-neon text-prime-neon"
                href="/blog"
              >
                All Blogs
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-arrow-right size-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              {inlineFlexData.map((item, index) => (
                <InlineFlex key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
        <section className="flex flex-col px-4 pb-8 lg:px-0 justify-start pt-8 lg:pt-10 md:landscape:min-h-svh">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-center text-prime-neon sm:text-left"
            >
              Our Latest Drops
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 text-center text-white/70 sm:text-left lg:-mt-3"
            >
              Check out our newest blogs, trends, updates, and more
            </p>
            <div className="mt-8 lg:mt-3">
              <div
                className="flex flex-col  w-full   lg:landscape:h-[min(calc(100svh-194px),calc((min(100vw,80rem)-4rem)*0.5625))]"
              >
                <div className="relative flex-1 min-h-0  ">
                  <div className="swiper h-full w-full">
                    <div className="swiper-wrapper">
                      {swiperSlideData.map((item, index) => (
                        <SwiperSlide key={index} {...item} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 sm:gap-3 mt-10 shrink-0 px-4 w-full max-w-none lg:!mt-5">
                  <button
                    type="button"
                    aria-label="Go to slide 1"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span
                      style={{"animationDuration": "4000ms"}}
                      className="block h-full bg-prime-neon rounded-full animate-dot-progress"
                     />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 2"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 3"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 4"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 5"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 6"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="flex flex-col px-4 pt-24 pb-12 lg:px-0 lg:pb-8 lg:landscape:min-h-svh lg:landscape:justify-center"
        >
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-center text-prime-neon sm:text-left"
            >
              Explore by category
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 text-center sm:text-left"
            >
              {"Check out different perspectives, ideas, insights, and everything shaping "}
              <br className="hidden sm:block" />
              how you learn, create, and compute.
            </p>
            <Mt8 />
          </div>
        </section>
        <section
          className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-prime-black px-4 pt-24 pb-8 lg:px-0 md:portrait:min-h-0 md:portrait:justify-start"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-[radial-gradient(95%_95%_at_0%_0%,rgba(183,255,0,0.26),transparent_70%),radial-gradient(95%_95%_at_100%_100%,rgba(183,255,0,0.22),transparent_70%)]"
           />
          <div
            className="absolute inset-0 z-0 "
            style={{"backgroundImage": "linear-gradient(rgba(183,255,0,0.10) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(183,255,0,0.10) 1px, transparent 1px)", "backgroundSize": "60px 60px"}}
           />
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 relative z-10">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-center text-prime-neon sm:text-left"
            >
              {"Buy Primebook "}
              <span className="text-white">
                Today
              </span>
            </h2>
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mx-auto mt-4 max-w-xl text-center text-white/70 sm:mx-0 sm:text-left"
            >
              Explore the next generation of Primebook, made to match the way you learn, work, create, and move.
            </p>
            <div className="mt-8 md:hidden">
              <div className="flex flex-col  w-full   ">
                <div className="relative flex-1 min-h-0  ">
                  <div className="swiper h-full w-full">
                    <div className="swiper-wrapper">
                      {swiperSlide2Data.map((item, index) => (
                        <SwiperSlide2 key={index} {...item} />
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  className="flex gap-2 sm:gap-3 mt-10 shrink-0 px-4 w-full max-w-[220px] sm:max-w-sm lg:max-w-md mx-auto"
                >
                  <button
                    type="button"
                    aria-label="Go to slide 1"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span
                      style={{"animationDuration": "4000ms"}}
                      className="block h-full bg-prime-neon rounded-full animate-dot-progress"
                     />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 2"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                  <button
                    type="button"
                    aria-label="Go to slide 3"
                    className="flex-1 h-1 rounded-full bg-prime-neon/20 overflow-hidden cursor-pointer"
                  >
                    <span className="block h-full rounded-full w-0" />
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
              <div
                className="flex flex-col rounded-2xl border border-prime-neon/10 bg-[#080b08] bg-[radial-gradient(120%_130%_at_0%_25%,rgba(183,255,0,0.22),transparent_72%)] p-5 lg:p-4 "
              >
                <span
                  className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight w-fit rounded-full border border-white/40 bg-prime-black px-4 py-1.5 uppercase tracking-wider text-white"
                >
                  NEW LAUNCH
                </span>
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon"
                >
                  Primebook 3 Max
                </h3>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 text-white/60 text-xs! sm:text-sm! lg:text-base!"
                >
                  {"Our best-ever Primebook. Built with OP performance, vivid display, killer battery, PrimeOS & AI that works smarter."}
                </p>
                <div
                  className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-xl lg:mt-4 lg:landscape:aspect-auto lg:landscape:h-[22svh]"
                >
                  <img
                    alt="Primebook 3 Max"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/afe9ae3ce6cc5375b51b.webp"
                   />
                </div>
                <div className="mt-auto flex flex-col">
                  <p
                    className="font-prime-body leading-none text-4xl sm:text-6xl lg:text-7xl mt-5 text-prime-neon text-3xl! lg:mt-4 lg:text-4xl!"
                  >
                    ₹35,990/-
                  </p>
                  <div className="mt-5 flex items-center justify-between lg:mt-4">
                    <a
                      href="https://shop.primebook.in/products/primebook-3-max"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-white! hover:text-prime-black! active:text-prime-black!"
                    >
                      Shop now
                    </a>
                    <a
                      href="https://shop.primebook.in/products/primebook-3-max"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Primebook 3 Max on the Primebook store"
                      className="text-prime-neon transition-transform hover:translate-x-1"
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
                        className="lucide lucide-arrow-right h-6 w-6"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div
                className="flex flex-col rounded-2xl border border-prime-neon/10 bg-[#080b08] bg-[radial-gradient(120%_130%_at_0%_25%,rgba(183,255,0,0.22),transparent_72%)] p-5 lg:p-4 "
              >
                <span
                  className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight w-fit rounded-full border border-white/40 bg-prime-black px-4 py-1.5 uppercase tracking-wider text-white"
                >
                  POPULAR
                </span>
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon"
                >
                  Primebook 2 Max
                </h3>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 text-white/60 text-xs! sm:text-sm! lg:text-base!"
                >
                  The fastest-selling laptop of 2025, built with a massive display and powerful performance to help you do more.
                </p>
                <div
                  className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-xl lg:mt-4 lg:landscape:aspect-auto lg:landscape:h-[22svh]"
                >
                  <img
                    alt="Primebook 2 Max"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/22ccb60c090c87da2654.webp"
                   />
                </div>
                <div className="mt-auto flex flex-col">
                  <p
                    className="font-prime-body leading-none text-4xl sm:text-6xl lg:text-7xl mt-5 text-prime-neon text-3xl! lg:mt-4 lg:text-4xl!"
                  >
                    ₹30,990/-
                  </p>
                  <div className="mt-5 flex items-center justify-between lg:mt-4">
                    <a
                      href="https://shop.primebook.in/products/primebook-2-max-new-launch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-white! hover:text-prime-black! active:text-prime-black!"
                    >
                      Shop now
                    </a>
                    <a
                      href="https://shop.primebook.in/products/primebook-2-max-new-launch"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Primebook 2 Max on the Primebook store"
                      className="text-prime-neon transition-transform hover:translate-x-1"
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
                        className="lucide lucide-arrow-right h-6 w-6"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div
                className="flex flex-col rounded-2xl border border-prime-neon/10 bg-[#080b08] bg-[radial-gradient(120%_130%_at_0%_25%,rgba(183,255,0,0.22),transparent_72%)] p-5 lg:p-4 md:col-span-2 md:mx-auto md:w-[calc(50%_-_0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
              >
                <span
                  className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight w-fit rounded-full border border-white/40 bg-prime-black px-4 py-1.5 uppercase tracking-wider text-white"
                >
                  MOST PURCHASED
                </span>
                <h3
                  className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon"
                >
                  Primebook 2 Pro
                </h3>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-2 text-white/60 text-xs! sm:text-sm! lg:text-base!"
                >
                  Our best-selling laptop yet, combining all-day battery life with a portable powerhouse built for everything you do.
                </p>
                <div
                  className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-xl lg:mt-4 lg:landscape:aspect-auto lg:landscape:h-[22svh]"
                >
                  <img
                    alt="Primebook 2 Pro"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
                    src="/site-assets/2030aa280c1b97f537a0.webp"
                   />
                </div>
                <div className="mt-auto flex flex-col">
                  <p
                    className="font-prime-body leading-none text-4xl sm:text-6xl lg:text-7xl mt-5 text-prime-neon text-3xl! lg:mt-4 lg:text-4xl!"
                  >
                    ₹28,990/-
                  </p>
                  <div className="mt-5 flex items-center justify-between lg:mt-4">
                    <a
                      href="https://shop.primebook.in/products/primebook-2-pro-new-launch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-white! hover:text-prime-black! active:text-prime-black!"
                    >
                      Shop now
                    </a>
                    <a
                      href="https://shop.primebook.in/products/primebook-2-pro-new-launch"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Primebook 2 Pro on the Primebook store"
                      className="text-prime-neon transition-transform hover:translate-x-1"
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
                        className="lucide lucide-arrow-right h-6 w-6"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  </div>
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
