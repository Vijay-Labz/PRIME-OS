const groupData = [
  {"href1": "https://www.primebook.in/blog-category/all-about-primebook", "text1": "01", "alt1": "All About Primebook", "text2": "All About Primebook", "text3": "Primebook is one of the fastest-growing laptop brands in India. Learn more about Primebook laptops, their features, specifications, and pricing."},
  {"href1": "https://www.primebook.in/blog-category/customer-reviews", "text1": "02", "alt1": "Customer Reviews", "text2": "Customer Reviews", "text3": "Hear what our users have to say about their Primebook experience and what makes it different, from first impressions to everyday use."},
  {"href1": "https://www.primebook.in/blog-category/trendy-tech-talks", "text1": "03", "alt1": "Trendy Tech Talks", "text2": "Trendy Tech Talks", "text3": "Explore what’s trending in tech, from the latest news and innovations to the ideas shaping the digital world around you, all in one place."},
  {"href1": "https://www.primebook.in/blog-category/educational-bytes", "text1": "04", "alt1": "Educational Bytes", "text2": "Educational Bytes", "text3": "Discover educational tips, tricks, and insights at Primebook. Explore relevant educational bytes and learn something new with ease."},
  {"href1": "https://www.primebook.in/blog-category/how-to", "text1": "05", "alt1": "How To", "text2": "How To", "text3": "Get answers to your technical queries across software, hardware, and everything in between. Explore useful how-tos and tips at Primebook."},
  {"href1": "https://www.primebook.in/blog-category/students-corner", "text1": "06", "alt1": "Student's Corner", "text2": "Student's Corner", "text3": "If you’re a student, this is your go-to corner for all your queries. Explore top colleges, exams, & everything you need to know for a seamless student life."},
];

function Group({ href1, text1, alt1, text2, text3 }) {
  return (
    <a
      className="group flex flex-col gap-3 rounded-2xl p-5 border border-prime-neon/10 bg-[#080b08] bg-[radial-gradient(130%_130%_at_5%_100%,rgba(183,255,0,0.14),transparent_60%)] transition-colors hover:border-prime-neon/40"
      href={href1}
    >
      <div className="flex flex-row items-center justify-between">
        <span
          className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight inline-flex items-center justify-center rounded-full px-4 py-1.5 border border-prime-neon/50 bg-[radial-gradient(120%_140%_at_50%_130%,rgba(183,255,0,0.35),transparent_70%)]"
        >
          {text1}
        </span>
        <img
          alt={alt1}
          width="24"
          height="24"
          decoding="async"
          data-nimg="1"
          style={{"color": "transparent"}}
          src="/site-assets/d6d1d6bb0cf3ac1bf1b4.svg"
         />
      </div>
      <h3
        className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
      >
        {text2}
      </h3>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed line-clamp-2 text-white/60 lg:text-base!"
      >
        {text3}
      </p>
      <span
        className="mt-auto self-end inline-flex items-center gap-1 text-prime-neon text-sm font-prime-heading"
      >
        {"See all "}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-arrow-right transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </a>
  );
}

export default function Mt8() {
  return (
    <div className="mt-8 grid auto-rows-fr grid-cols-2 gap-4 lg:mt-6 lg:grid-cols-3 lg:gap-6">
      {groupData.map((item, index) => (
        <Group key={index} {...item} />
      ))}
    </div>
  );
}
