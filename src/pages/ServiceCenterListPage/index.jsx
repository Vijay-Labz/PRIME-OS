import { PageFrame, ShadowHost, ShadowTree } from "../../router.jsx";
import Fixed from "./Fixed.jsx";
import FixedHeader2 from "../../components/FixedHeader2.jsx";
import Flex2 from "./Flex2.jsx";
import Flex6 from "./Flex6.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook Service Center List - Service Centers Near You",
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

export default function ServiceCenterListPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader2 />
      <Fixed />
      <main>
        <section className="pb-0 pt-18 lg:pt-20">
          <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/7]">
            <picture>
              <source media="(min-width: 640px)" srcSet="/site-assets/c12651ea9239e9346f26.webp" />
              <img
                src="/site-assets/9ee5da3c2a9b5d13b2e0.webp"
                alt="Primebook service centre list — find your nearest Primebook service point"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
               />
            </picture>
            <div
              className="absolute inset-0 flex flex-col items-center justify-start px-6 pt-12 text-center sm:max-w-[45%] sm:items-start sm:justify-center sm:pt-0 sm:pl-10 sm:pr-0 sm:text-left lg:max-w-[40%] lg:pl-16 xl:pl-24"
              style={{"translate": "none", "rotate": "none", "scale": "none", "opacity": "1", "transform": "translate(0px, 0px)"}}
            >
              <h1
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon !text-3xl sm:!text-5xl lg:!text-6xl xl:!text-7xl !leading-[0.95]"
              >
                Service Centre List
              </h1>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white mt-2 sm:mt-3 !text-sm sm:!text-base lg:!text-lg"
              >
                {"Contact Us at "}
                <a href="tel:+919667413981" className="text-prime-neon font-medium">
                  +91 9667413981
                </a>
              </p>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/80 !text-xs sm:!text-sm"
              >
                {"to book your visit "}
                <span>
                  ↓
                </span>
              </p>
            </div>
          </div>
        </section>
        <section className="pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-28">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
            <h2
              className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight sr-only"
            >
              Service centres by state
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-x-6 items-start px-4 lg:px-0">
              <Flex2 />
              <Flex6 />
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
