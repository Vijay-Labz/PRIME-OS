const absoluteData = [
  {"alt1": "AI-Ready Performance", "src1": "/site-assets/c489629c158e472575da.webp", "alt2": "AI-Ready Performance", "src2": "/site-assets/217f69055aa267836bd0.webp", "text1": "AI-Ready Performance", "text2": "Powered by MediaTek Genio 720 with a dedicated NPU for on-device AI workloads."},
  {"alt1": "Best-in-Class Battery", "src1": "/site-assets/be7165e9c3de444e9445.webp", "alt2": "Best-in-Class Battery", "src2": "/site-assets/a5022a72efd6a97b922a.webp", "text1": "Best-in-Class Battery", "text2": "60.3 Watt-Hour Battery + Intelligent optimisation = Up to 12 Hours of nonstop power."},
  {"alt1": "Truly Cinematic", "src1": "/site-assets/8067f026894dac62302b.webp", "alt2": "Truly Cinematic", "src2": "/site-assets/429380acd6d7898d8a7b.webp", "text1": "Truly Cinematic", "text2": "Full HD IPS Anti-Glare display that gives crisp & vibrant visuals."},
  {"alt1": "Your PC. In the Cloud", "src1": "/site-assets/3385d4ea19adaba2ab9e.webp", "alt2": "Your PC. In the Cloud", "src2": "/site-assets/bc140a33dc19bc1904b8.webp", "text1": "Your PC. In the Cloud", "text2": "Access powerful desktop apps like Tally Prime and more via PrimeX Cloud PC."},
  {"alt1": "Apps Without Limits", "src1": "/site-assets/9bedb2e12e35e9f01a23.webp", "alt2": "Apps Without Limits", "src2": "/site-assets/28a83a8a39aabd6d54d1.webp", "text1": "Apps Without Limits", "text2": "Get a massive ecosystem of Android & select Linux apps, built for the way you work and play."},
];

function Absolute({ alt1, src1, alt2, src2, text1, text2 }) {
  return (
    <div
      className="absolute top-[80px] bottom-[80px] left-0 max-lg:inset-0 desk:w-[50vw] flex flex-col overflow-hidden will-change-transform bg-[#0a0a0a] desk:rounded-xl"
      style={{"backfaceVisibility": "hidden"}}
    >
      <img
        alt={alt1}
        decoding="async"
        data-nimg="fill"
        className="object-cover desk:hidden"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src1}
       />
      <img
        alt={alt2}
        decoding="async"
        data-nimg="fill"
        className="object-cover hidden desk:block"
        style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
        src={src2}
       />
      <div
        className="relative z-10 pl-6 [@media(max-width:319px)]:pl-3 pr-[59px] [@media(max-width:319px)]:pr-[44px] [@media(max-width:319px)]:pt-4 [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:pt-3 desk:px-7 pt-8 desk:pt-12 text-center desk:text-left"
      >
        <span
          className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight font-prime-heading font-medium text-white whitespace-pre-line !text-xl [@media(max-width:319px)]:!text-[5.5vw] [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:!text-base desk:!text-[22px] !leading-[1.3] drop-shadow-lg"
        >
          {text1}
        </span>
      </div>
      <div className="flex-1" />
      <div
        className="relative z-10 pl-6 [@media(max-width:319px)]:pl-3 pr-[59px] [@media(max-width:319px)]:pr-[44px] [@media(max-width:319px)]:pb-4 [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:pb-3 desk:px-7 pb-8 desk:pb-12 desk:[@media(max-height:820px)]:pb-4 text-center desk:text-left"
      >
        <span
          className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed block min-h-[2.6em] font-prime-body font-normal text-prime-neon whitespace-pre-line !text-base [@media(max-width:319px)]:!text-[4.6vw] [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:!text-xs desk:!text-xl !leading-[1.3] drop-shadow-lg"
        >
          {text2}
        </span>
      </div>
    </div>
  );
}

export default function Sticky() {
  return (
    <div
      className="sticky top-0 h-lvh overflow-hidden flex flex-col justify-center desk:flex-row desk:justify-start desk:gap-0"
    >
      <div
        className="desk:w-auto desk:max-w-[40%] flex-shrink-0 flex flex-col justify-center items-center desk:items-start px-6 pt-[80px] pb-4 [@media(max-width:767px)_and_(max-height:500px)_and_(orientation:landscape)]:pt-[72px] [@media(max-width:767px)_and_(max-height:500px)_and_(orientation:landscape)]:pb-1 desk:py-0 desk:pl-10 desk:pr-[75px] desk:[@media(max-height:500px)]:pt-[71px]"
      >
        <h2
          className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight font-prime-display font-semibold text-prime-neon mb-4 [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:mb-1 desk:mb-6 text-center desk:text-left !text-4xl sm:!text-6xl [@media(max-width:319px)]:!text-[9vw] [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:!text-2xl [@media(max-width:767px)_and_(min-height:311px)_and_(max-height:500px)_and_(orientation:landscape)]:!text-3xl desk:!text-[min(6rem,calc(7.7vw-20px),11vh)] [@media(min-width:1921px)]:!text-[min(5vw,11vh)] desk:[@media(max-height:500px)]:!text-[9vh] desk:[@media(max-height:500px)]:mb-3 !leading-[1.05]"
        >
          <span className="hidden desk:inline whitespace-pre-line">
            Why Different?
          </span>
          <span className="desk:hidden whitespace-nowrap">
            Why Different?
          </span>
        </h2>
        <span
          className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed font-prime-heading font-normal text-white !text-[21px] !leading-[36px] [@media(min-width:1921px)]:!text-[1.1vw] [@media(min-width:1921px)]:!leading-[1.7] mb-6 desk:mb-10 hidden desk:block desk:[@media(min-height:501px)_and_(max-height:700px)]:!text-base desk:[@media(min-height:501px)_and_(max-height:700px)]:!leading-[26px] desk:[@media(min-height:501px)_and_(max-height:700px)]:mb-5 desk:[@media(max-height:500px)]:!text-xs desk:[@media(max-height:500px)]:!leading-4 desk:[@media(max-height:500px)]:mb-2"
        >
          Because this isn’t just another laptop trying to fit in. It’s built to break the pattern for a generation that thinks differently, works differently, and deserves more than usual.
        </span>
        <div className="flex items-baseline gap-1">
          <span
            className="font-prime-body text-3xl desk:text-5xl [@media(min-width:1921px)]:text-[2.5vw] desk:[@media(max-height:500px)]:text-3xl text-prime-neon font-medium leading-[1.35] tabular-nums"
          >
            01
          </span>
          <span
            className="font-prime-body text-sm desk:text-lg [@media(min-width:1921px)]:text-[0.94vw] text-white/60 leading-[1.35] tabular-nums"
          >
            / 06
          </span>
        </div>
      </div>
      <div className="flex-1 relative max-h-[calc(88vw+230px)] desk:max-h-none desk:-ml-[400px]">
        {absoluteData.map((item, index) => (
          <Absolute key={index} {...item} />
        ))}
        <div
          className="absolute top-[80px] bottom-[80px] left-0 max-lg:inset-0 desk:w-[50vw] flex flex-col overflow-hidden will-change-transform bg-[#0a0a0a] desk:rounded-xl"
          style={{"backfaceVisibility": "hidden"}}
        >
          <img
            alt="AI That Works For You."
            decoding="async"
            data-nimg="fill"
            className="object-cover desk:hidden"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/8d0314f828292f5db6e3.webp"
           />
          <img
            alt="AI That Works For You."
            decoding="async"
            data-nimg="fill"
            className="object-cover hidden desk:block"
            style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}}
            src="/site-assets/f080db99c6b7fc55edb8.webp"
           />
          <div
            className="relative z-10 pl-6 [@media(max-width:319px)]:pl-3 pr-6 [@media(max-width:319px)]:pr-3 [@media(max-width:319px)]:pt-4 [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:pt-3 desk:px-7 pt-8 desk:pt-12 text-center desk:text-left"
          >
            <span
              className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight font-prime-heading font-medium text-white whitespace-pre-line !text-xl [@media(max-width:319px)]:!text-[5.5vw] [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:!text-base desk:!text-[22px] !leading-[1.3] drop-shadow-lg"
            >
              AI That Works For You.
            </span>
          </div>
          <div className="flex-1" />
          <div
            className="relative z-10 pl-6 [@media(max-width:319px)]:pl-3 pr-6 [@media(max-width:319px)]:pr-3 [@media(max-width:319px)]:pb-4 [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:pb-3 desk:px-7 pb-8 desk:pb-12 desk:[@media(max-height:820px)]:pb-4 text-center desk:text-left"
          >
            <span
              className="font-prime-body text-[10px] sm:text-xs lg:text-sm leading-relaxed block min-h-[2.6em] font-prime-body font-normal text-prime-neon whitespace-pre-line !text-base [@media(max-width:319px)]:!text-[4.6vw] [@media(max-height:310px)_and_(orientation:landscape)_and_(max-width:767px)]:!text-xs desk:!text-xl !leading-[1.3] drop-shadow-lg"
            >
              Powered by India’s First Operator AI, PrimeAGNT, which performs tasks on your behalf.
            </span>
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-4 desk:bottom-6 left-6 desk:left-12 right-6 desk:right-12 h-[2px] bg-white/10 rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-prime-neon origin-left will-change-transform"
          style={{"transform": "scaleX(0)"}}
         />
      </div>
    </div>
  );
}
