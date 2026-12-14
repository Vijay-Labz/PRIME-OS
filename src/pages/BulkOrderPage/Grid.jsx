const rounded2xlData = [
  {"href1": "https://cxotoday.com/press-release/primebook-delivers-over-20000-laptops-to-empower-indias-digital-libraries/", "alt1": "Primebook Deploys 20,000+ Laptops to Power India’s Digital Libraries", "src1": "/site-assets/b793ce79cd162a4ca6ff.webp", "text1": "Primebook Deploys 20,000+ Laptops to Power India’s Digital Libraries", "text2": "https://cxotoday.com/press-release/primebook-delivers-over-20000-laptops-to-empower-indias-digital-libraries/"},
  {"href1": "https://inc42.com/buzz/laptop-maker-primebook-bags-2-mn-from-inflection-point-ventures-others/", "alt1": "Primebook Raised $2 Million to Accelerate Innovation and Expansion", "src1": "/site-assets/6c0dffe4600ea217550f.webp", "text1": "Primebook Raised $2 Million to Accelerate Innovation and Expansion", "text2": "https://inc42.com/buzz/laptop-maker-primebook-bags-2-mn-from-inflection-point-ventures-others/"},
  {"href1": "https://www.businessworld.in/article/primebook-receives-dsir-recognition-for-in-house-rd-559340", "alt1": "Primebook Receives DSIR Recognition for Indigenous Research & Development", "src1": "/site-assets/a2dce2226494aafa85b5.webp", "text1": "Primebook Receives DSIR Recognition for Indigenous Research & Development", "text2": "https://www.businessworld.in/article/primebook-receives-dsir-recognition-for-in-house-rd-559340"},
  {"href1": "https://www.thehansindia.com/business/primebook-expands-offline-footprint-through-strategic-partnerships-with-sangeetha-mobiles-and-pai-international-1052103", "alt1": "Primebook Expands Retail Presence Through Sangeetha and Pai Partnerships", "src1": "/site-assets/f034cde6c8e1f555a078.webp", "text1": "Primebook Expands Retail Presence Through Sangeetha and Pai Partnerships", "text2": "https://www.thehansindia.com/business/primebook-expands-offline-footprint-through-strategic-partnerships-with-sangeetha-mobiles-and-pai-international-1052103"},
  {"href1": "https://retail.economictimes.indiatimes.com/news/consumer-durables-and-information-technology/primebook-targets-rs-500-crore-revenue-milestone-eyes-ebitda-profitability-as-it-doubles-down-on-ai-and-retail-expansion/131477663", "alt1": "Primebook Eyes ₹500 Crore Revenue Milestone in FY26-27", "src1": "/site-assets/d1e3f48ecc4d5a9f6b00.webp", "text1": "Primebook Eyes ₹500 Crore Revenue Milestone in FY26-27", "text2": "https://retail.economictimes.indiatimes.com/news/consumer-durables-and-information-technology/primebook-targets-rs-500-crore-revenue-milestone-eyes-ebitda-profitability-as-it-doubles-down-on-ai-and-retail-expansion/131477663"},
  {"href1": "https://bwretailworld.com/sector/electronics/primebook-eyes-global-growth-with-ai-first-student-pcs", "alt1": "Primebook Targets Global Growth with AI-First Personal Computers", "src1": "/site-assets/9a6b14e7c85efa72ad19.webp", "text1": "Primebook Targets Global Growth with AI-First Personal Computers", "text2": "https://bwretailworld.com/sector/electronics/primebook-eyes-global-growth-with-ai-first-student-pcs"},
];

function Rounded2xl({ href1, alt1, src1, text1, text2 }) {
  return (
    <a
      href={href1}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-2xl border border-prime-neon/40 p-3 sm:p-5 flex flex-col items-center text-center gap-2 lg:grid lg:grid-cols-[2fr_1fr] lg:items-center lg:text-left lg:gap-4 hover:opacity-90 transition"
    >
      <div className="flex justify-center lg:justify-end lg:order-2 shrink-0">
        <img
          alt={alt1}
          width="120"
          height="60"
          decoding="async"
          data-nimg="1"
          className="w-16 sm:w-20 lg:w-24 h-auto object-contain"
          style={{"color": "transparent"}}
          src={src1}
         />
      </div>
      <div className="min-w-0 lg:order-1">
        <p
          className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-prime-neon text-xs! sm:text-sm! lg:text-base!"
        >
          {text1}
        </p>
        <span className="hidden lg:flex items-start gap-2 mt-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-square-arrow-out-up-right text-prime-neon shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
            <path d="m21 3-9 9" />
            <path d="M15 3h6v6" />
          </svg>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/70 text-xs! break-all leading-snug"
          >
            {text2}
          </p>
        </span>
        <span className="flex lg:hidden justify-center items-center gap-1 mt-1 text-prime-neon text-[10px]">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-square-arrow-out-up-right"
            aria-hidden="true"
          >
            <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
            <path d="m21 3-9 9" />
            <path d="M15 3h6v6" />
          </svg>
          {" Read more"}
        </span>
      </div>
    </a>
  );
}

export default function Grid() {
  return (
    <div className="grid grid-cols-2 gap-3 mt-8">
      {rounded2xlData.map((item, index) => (
        <Rounded2xl key={index} {...item} />
      ))}
    </div>
  );
}
