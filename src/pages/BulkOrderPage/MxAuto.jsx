const swiperSlideData = [
  {"alt1": "AI-Ready Computer Labs", "src1": "/site-assets/04c8e29200fc084b6cb1.webp"},
  {"alt1": "Smarter Digital Classrooms", "src1": "/site-assets/1e57f205ab1ba792306e.webp"},
  {"alt1": "Robotics & Coding Labs", "src1": "/site-assets/5031a32a4eb180b9102b.webp"},
  {"alt1": "Scalable Enterprise Deployment", "src1": "/site-assets/ef9b72d1e8a8245eacbf.webp"},
  {"alt1": "Smarter Tools for Growing Businesses", "src1": "/site-assets/d0c6705a00d5f32aeb04.webp"},
  {"alt1": "Built-In Device Management", "src1": "/site-assets/034ff1d264d701e8a1d0.webp"},
  {"alt1": "AI-Ready Computer Labs", "src1": "/site-assets/04c8e29200fc084b6cb1.webp"},
  {"alt1": "Smarter Digital Classrooms", "src1": "/site-assets/1e57f205ab1ba792306e.webp"},
  {"alt1": "Robotics & Coding Labs", "src1": "/site-assets/5031a32a4eb180b9102b.webp"},
  {"alt1": "Scalable Enterprise Deployment", "src1": "/site-assets/ef9b72d1e8a8245eacbf.webp"},
  {"alt1": "Smarter Tools for Growing Businesses", "src1": "/site-assets/d0c6705a00d5f32aeb04.webp"},
  {"alt1": "Built-In Device Management", "src1": "/site-assets/034ff1d264d701e8a1d0.webp"},
];

function SwiperSlide({ alt1, src1 }) {
  return (
    <div className="swiper-slide">
      <div
        className="relative mx-auto aspect-[1717/1960] w-full max-w-[calc(52svh*1717/1960)] lg:max-w-[calc(min(42svh,100svh_-_470px)*1717/1960)] rounded-3xl overflow-hidden border transition-colors duration-300 border-prime-neon/30 cursor-pointer"
      >
        <img
          alt={alt1}
          decoding="async"
          data-nimg="fill"
          className="object-cover"
          style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
          src={src1}
         />
        <div aria-hidden="true" className="absolute inset-0 transition-opacity duration-300 bg-black/60" />
      </div>
    </div>
  );
}

export default function MxAuto() {
  return (
    <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 ">
      <h2
        className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight text-prime-neon text-center !font-medium"
      >
        Who We Enable
      </h2>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white text-center mt-2 max-w-2xl mx-auto px-4"
      >
        From educational institutions to large enterprises, Primebook delivers computing solutions tailored to diverse needs
      </p>
      <div className="mt-8 lg:mt-5">
        <div className="swiper w-full">
          <div className="swiper-wrapper">
            {swiperSlideData.map((item, index) => (
              <SwiperSlide key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
      <div className="text-center mt-4 max-w-3xl mx-auto px-4">
        <h3
          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon text-2xl! lg:text-3xl!"
        >
          AI-Ready Computer Labs
        </h3>
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-sm! lg:text-base! mt-2"
        >
          CBSE curriculum-aligned computing solutions to support AI education and digital learning.
        </p>
      </div>
      <div className="flex items-center gap-4 mt-4 max-w-2xl mx-auto px-4">
        <button
          aria-label="Previous slide"
          className="text-prime-neon cursor-pointer hover:opacity-70 transition-opacity shrink-0"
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
            className="lucide lucide-chevron-left w-6 h-6"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-prime-neon transition-all duration-300"
            style={{"width": "13%", "marginLeft": "0%"}}
           />
        </div>
        <button
          aria-label="Next slide"
          className="text-prime-neon cursor-pointer hover:opacity-70 transition-opacity shrink-0"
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
            className="lucide lucide-chevron-right w-6 h-6"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
      <div className="flex items-center justify-center gap-2 mt-3">
        <button
          aria-label="Go to slide 1"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-6 bg-prime-neon" />
        </button>
        <button
          aria-label="Go to slide 2"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
        </button>
        <button
          aria-label="Go to slide 3"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
        </button>
        <button
          aria-label="Go to slide 4"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
        </button>
        <button
          aria-label="Go to slide 5"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
        </button>
        <button
          aria-label="Go to slide 6"
          className="h-6 px-2 -my-2 -mx-2 flex items-center justify-center cursor-pointer"
        >
          <span className="block h-2 rounded-full transition-all w-2 bg-white/30" />
        </button>
      </div>
    </div>
  );
}
