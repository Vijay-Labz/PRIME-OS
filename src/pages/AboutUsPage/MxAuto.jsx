const swiperSlideData = [
  {"srcSet1": "/site-assets/b26a62b038f2b94dd53a.webp", "src1": "/site-assets/0f183ef1db16db862a3c.webp", "alt1": "Coder in a grey hoodie and reflective glasses typing on a Primebook laptop", "text1": "CODER", "text2": "Those who debug whatever bugs them."},
  {"srcSet1": "/site-assets/6f72a50a5b4337d260b9.webp", "src1": "/site-assets/3cef8165ba95b8c2991b.webp", "alt1": "Professional in a black jacket with headphones round his neck holding a closed Primebook laptop in a subway passage", "text1": "PROFESSIONAL", "text2": "Those who multitask without compromise"},
  {"srcSet1": "/site-assets/0f71f3c33d471ac712e6.webp", "src1": "/site-assets/c268463a095de9cae234.webp", "alt1": "Gamer in orange headphones on a bean bag playing with a controller beside a Primebook laptop", "text1": "GAMERS", "text2": "Those who play by their own rules"},
  {"srcSet1": "/site-assets/eda2a279f6f8677c1295.webp", "src1": "/site-assets/660ac8a3cc6847c4576d.webp", "alt1": "Student in glasses holding up an open Primebook laptop with two floating app windows beside it", "text1": "STUDENTS", "text2": "Those who learn beyond the syllabus"},
  {"srcSet1": "/site-assets/5914d1a8704e83828a31.webp", "src1": "/site-assets/d02fa998a24c255519f2.webp", "alt1": "Creator in a denim jacket and yellow glasses making a peace sign while holding an open Primebook laptop", "text1": "CREATORS", "text2": "Those who create without permission"},
];

function SwiperSlide({ srcSet1, src1, alt1, text1, text2 }) {
  return (
    <div className="swiper-slide h-full">
      <div className="text-center lg:text-left">
        <div className="relative aspect-[532/587] overflow-hidden rounded-2xl border border-prime-neon/60">
          <picture>
            <source media="(min-width: 1024px)" srcSet={srcSet1} />
            <img src={src1} alt={alt1} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
        </div>
        <h3
          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon !text-[24px] sm:!text-[18px]"
        >
          {text1}
        </h3>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 text-white/70 !font-light !text-[14px] !leading-snug sm:!text-[13px]"
        >
          {text2}
        </p>
      </div>
    </div>
  );
}

const wCalc1002rem3Data = [
  {"srcSet1": "/site-assets/b26a62b038f2b94dd53a.webp", "src1": "/site-assets/0f183ef1db16db862a3c.webp", "alt1": "Coder in a grey hoodie and reflective glasses typing on a Primebook laptop", "text1": "CODER", "text2": "Those who debug whatever bugs them."},
  {"srcSet1": "/site-assets/6f72a50a5b4337d260b9.webp", "src1": "/site-assets/3cef8165ba95b8c2991b.webp", "alt1": "Professional in a black jacket with headphones round his neck holding a closed Primebook laptop in a subway passage", "text1": "PROFESSIONAL", "text2": "Those who multitask without compromise"},
  {"srcSet1": "/site-assets/0f71f3c33d471ac712e6.webp", "src1": "/site-assets/c268463a095de9cae234.webp", "alt1": "Gamer in orange headphones on a bean bag playing with a controller beside a Primebook laptop", "text1": "GAMERS", "text2": "Those who play by their own rules"},
  {"srcSet1": "/site-assets/eda2a279f6f8677c1295.webp", "src1": "/site-assets/660ac8a3cc6847c4576d.webp", "alt1": "Student in glasses holding up an open Primebook laptop with two floating app windows beside it", "text1": "STUDENTS", "text2": "Those who learn beyond the syllabus"},
  {"srcSet1": "/site-assets/5914d1a8704e83828a31.webp", "src1": "/site-assets/d02fa998a24c255519f2.webp", "alt1": "Creator in a denim jacket and yellow glasses making a peace sign while holding an open Primebook laptop", "text1": "CREATORS", "text2": "Those who create without permission"},
];

function WCalc1002rem3({ srcSet1, src1, alt1, text1, text2 }) {
  return (
    <li className="w-[calc((100%-2rem)/3)] lg:w-auto">
      <div className="text-center lg:text-left">
        <div className="relative aspect-[532/587] overflow-hidden rounded-2xl border border-prime-neon/60">
          <picture>
            <source media="(min-width: 1024px)" srcSet={srcSet1} />
            <img src={src1} alt={alt1} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
        </div>
        <h3
          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-4 text-prime-neon !text-[24px] sm:!text-[18px]"
        >
          {text1}
        </h3>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-1 text-white/70 !font-light !text-[14px] !leading-snug sm:!text-[13px]"
        >
          {text2}
        </p>
      </div>
    </li>
  );
}

export default function MxAuto() {
  return (
    <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8 lg:!max-w-[86rem] lg:!px-12">
      <h2
        className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium lg:text-left"
      >
        Who We Build For?
      </h2>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-3 text-center text-white lg:mt-4 lg:text-left"
      >
        We are fit for those who don’t fit in
      </p>
      <div className="mx-auto mt-10 max-w-[20rem] sm:hidden">
        <div className="flex flex-col  w-full   ">
          <div className="relative flex-1 min-h-0  ">
            <div className="swiper h-full w-full">
              <div className="swiper-wrapper">
                {swiperSlideData.map((item, index) => (
                  <SwiperSlide key={index} {...item} />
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
          </div>
        </div>
      </div>
      <ul className="mt-10 hidden flex-wrap justify-center gap-4 sm:flex lg:mt-14 lg:grid lg:grid-cols-5">
        {wCalc1002rem3Data.map((item, index) => (
          <WCalc1002rem3 key={index} {...item} />
        ))}
      </ul>
    </div>
  );
}
