const gridData = [
  {"href1": "https://www.techinasia.com/shark-tank-funded-startup-hits-profitability-building-budget-laptops", "style1": {"backgroundImage": "url(\"/site-assets/61464ed87790e149a6d4.webp\")"}, "text1": "Shark Tank-Funded Startup, Primebook, Hits Profitability", "text2": "The Shark Tank India-funded laptop brand Primebook has become profitable by building and selling budget-friendly laptops for students and learners.", "href2": "https://tech.hindustantimes.com/laptops-pc/news/on-shark-tank-first-of-its-kind-rs-15000-primebook-laptop-by-iitians-gets-rs-75-lakh-offer-71674132289038.html", "style2": {"backgroundImage": "url(\"/site-assets/9c0e748a3cadb35b5d25.webp\")"}, "text3": "On Shark Tank, first-of-its-kind Primebook laptop by IITians gets Rs. 75 lakh offer", "text4": "Shark Tank India 2 judges have been impressed so much by the Primebook laptop that they have offered an investment of Rs. 75 lakh to the startup"},
  {"href1": "https://www.thehindu.com/sci-tech/technology/primebook-to-offer-cloud-as-a-service-model-with-its-next-affordable-laptop-launch/article68760534.ece", "style1": {"backgroundImage": "url(\"/site-assets/dee9fa517d66e867bfc4.webp\")"}, "text1": "Primebook to Offer Prebundled Windows Cloud PC Solution", "text2": "Primebook is all set to offer a pre-bundled Windows Cloud PC solution within its Android Laptops. Users will now be able to run Windows-based apps and software seamlessly on their Primebook laptops.", "href2": "https://economictimes.indiatimes.com/tech/technology/primebook-maker-has-grabbed-3-of-indian-laptop-market-cofounder-chitranshu-mahant/articleshow/106067099.cms?from=mdr", "style2": {"backgroundImage": "url(\"/site-assets/6f14197abd909f14046e.webp\")"}, "text3": "Primebook Laptop Grabs 3% Market Share in The Launch Year", "text4": "Primebook grabs 3% of the Indian laptop market within the first year of its product launch. This indicates a promising market presence for the company in the coming years."},
  {"href1": "https://www.entrepreneur.com/en-in/news-and-trends/primeos-raises-1-million-in-seed-funding-round/440283", "style1": {"backgroundImage": "url(\"/site-assets/616f9248556e5b657ec7.webp\")"}, "text1": "PrimeOS Raises $1 Million In Seed Funding Round", "text2": "PrimeOS has launched an ARM-based laptop Primebook, and further plans to License PrimeOS to other international OEMs", "href2": "https://technosports.co.in/best-laptops-under-20000-inr-in-india/", "style2": {"backgroundImage": "url(\"/site-assets/f36693bc167c77034ad1.webp\")"}, "text3": "Primebook 4G: A Leading Contender Among the Top Laptops of 2023", "text4": "Primebook 4G is the perfect choice for students from Classes 2 to 10 and those preparing for competitive exams, particularly as the academic year and examination season begins in India soon."},
  {"href1": "https://www.financialexpress.com/jobs-career/education-prime-book-to-close-fy24-on-the-back-of-net-revenue-of-rs-36-crore-with-net-profit-of-rs-4-crorenbspnbsp-3362420/", "style1": {"backgroundImage": "url(\"/site-assets/12647dd8bb78c263eec3.webp\")"}, "text1": "Primebook Closing FY24 With INR 360 Million In Net Revenue", "text2": "According to data accessed from the business intelligence platform Tofler, the company’s revenue from operations grew 1362.10% to Rs 5.65 crore in FY23 from Rs 0.38 crore.", "href2": "https://inc42.com/startups/how-primebook-raked-in-inr-50-cr-revenue-in-fy24-by-selling-affordable-laptops-for-learners/", "style2": {"backgroundImage": "url(\"/site-assets/5601d671df2bcbd4c825.webp\")"}, "text3": "Primebook Raked INR 50 Cr. Revenue in FY24", "text4": "The Startup, Primebook India, has turned profitable in FY24, with a 10x YoY revenue growth at INR 50 Cr. The company is eyeing higher goals for the upcoming year. The Startup, Primebook India, has turned profitable in FY24, with a 10x YoY revenue growth at INR 50 Cr. The company is eyeing higher goals for the upcoming year."},
  {"href1": "https://varindia.com/news/primebook-selects-with-redington-as-their-national-distributor", "style1": {"backgroundImage": "url(\"/site-assets/c82e80be731bfa8f8f06.webp\")"}, "text1": "Primebook Selects Redington As National Distributor Partner", "text2": "With an aim to reach the last-mile laptop consumers in India, Primebook appoints Redington as the National Distributor Partner.", "href2": "https://timestech.in/chitranshu-mahant-on-primebooks-role-in-revolutionizing-education/", "style2": {"backgroundImage": "url(\"/site-assets/4147e2f753a8b2fc5e0a.webp\")"}, "text3": "Primebook’s Role in Revolutionizing Education", "text4": "Primebook’s CEO Chitranshu Mahant shares insights into how the company is redefining educational accessibility in India."},
];

function Grid({ href1, style1, text1, text2, href2, style2, text3, text4 }) {
  return (
    <div
      className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
    >
      <a
        href={href1}
        target="_blank"
        rel="noopener noreferrer"
        className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
        style={style1}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
          <p
            className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
          >
            {text1}
          </p>
          <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
            {text2}
          </p>
        </div>
      </a>
      <a
        href={href2}
        target="_blank"
        rel="noopener noreferrer"
        className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
        style={style2}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
          <p
            className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
          >
            {text3}
          </p>
          <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
            {text4}
          </p>
        </div>
      </a>
    </div>
  );
}

const grid2Data = [
  {"href1": "https://www.livehindustan.com/gadgets/primebook-gen-2-laptop-will-launched-in-india-in-january-2025-priced-under-rs-20000-201729251549886.html", "style1": {"backgroundImage": "url(\"/site-assets/07504952281672c12dc0.webp\")"}, "text1": "₹२०००० से कम में भारत का सबसे किफायती लैपटॉप", "text2": "देसी ब्रांड Primebook भारत में अपना नया लैपटॉप Primebook Gen 2 लॉन्च करने की तैयारी में है। इसकी कीमत 20 हजार रुपये से कम होगी। इसे जनवरी 2025 में लॉन्च किया जा सकता है। जानिये इसकी सभी खासियत।", "href2": "https://fossbytes.com/primebook-3-max-arrives-with-mediatek-ai-chip-and-built-in-microsoft-office-alternative/", "style2": {"backgroundImage": "url(\"/site-assets/9f6e0111d1aefe5f4c11.webp\")"}, "text3": "Primebook 3 Max Arrives With MediaTek AI Chip and Built-In Microsoft Office Alternative", "text4": "After the success of the Primebook 2 Pro, the company has unveiled its third-generation laptop lineup, led by the new Primebook 3 Max."},
  {"href1": "https://tech.sportskeeda.com/laptops/news-primebook-3-max-brings-linux-terminal-access-android-flexibility-specifications", "style1": {"backgroundImage": "url(\"/site-assets/960dfaa40c7ae00dd948.webp\")"}, "text1": "Primebook 3 Max Brings Linux Terminal Access and Android Flexibility", "text2": "Primebook, an Indian full-stack deeptech startup, has launched the new Primebook 3 Max.", "href2": "https://gadgetsnow.indiatimes.com/tech-news/primebook-3-max-launch-8gb-ram-linux-apps-ai-features-and-more-at-rs-35990/articleshow/134319521.cms", "style2": {"backgroundImage": "url(\"/site-assets/d586b27c7efb7d1ef4bc.webp\")"}, "text3": "Primebook 3 Max Launch: 8GB RAM, Linux Apps, AI Features and More at Rs 35,990", "text4": "Primebook is launching its third-generation laptop lineup in India with the Primebook 3 Max as the first model, priced from Rs 35,990."},
  {"href1": "https://www.techinasia.com/shark-tank-funded-startup-hits-profitability-building-budget-laptops", "style1": {"backgroundImage": "url(\"/site-assets/61464ed87790e149a6d4.webp\")"}, "text1": "Shark Tank-Funded Startup, Primebook, Hits Profitability", "text2": "The Shark Tank India-funded laptop brand Primebook has become profitable by building and selling budget-friendly laptops for students and learners.", "href2": "https://tech.hindustantimes.com/laptops-pc/news/on-shark-tank-first-of-its-kind-rs-15000-primebook-laptop-by-iitians-gets-rs-75-lakh-offer-71674132289038.html", "style2": {"backgroundImage": "url(\"/site-assets/9c0e748a3cadb35b5d25.webp\")"}, "text3": "On Shark Tank, first-of-its-kind Primebook laptop by IITians gets Rs. 75 lakh offer", "text4": "Shark Tank India 2 judges have been impressed so much by the Primebook laptop that they have offered an investment of Rs. 75 lakh to the startup"},
  {"href1": "https://www.thehindu.com/sci-tech/technology/primebook-to-offer-cloud-as-a-service-model-with-its-next-affordable-laptop-launch/article68760534.ece", "style1": {"backgroundImage": "url(\"/site-assets/dee9fa517d66e867bfc4.webp\")"}, "text1": "Primebook to Offer Prebundled Windows Cloud PC Solution", "text2": "Primebook is all set to offer a pre-bundled Windows Cloud PC solution within its Android Laptops. Users will now be able to run Windows-based apps and software seamlessly on their Primebook laptops.", "href2": "https://economictimes.indiatimes.com/tech/technology/primebook-maker-has-grabbed-3-of-indian-laptop-market-cofounder-chitranshu-mahant/articleshow/106067099.cms?from=mdr", "style2": {"backgroundImage": "url(\"/site-assets/6f14197abd909f14046e.webp\")"}, "text3": "Primebook Laptop Grabs 3% Market Share in The Launch Year", "text4": "Primebook grabs 3% of the Indian laptop market within the first year of its product launch. This indicates a promising market presence for the company in the coming years."},
  {"href1": "https://www.entrepreneur.com/en-in/news-and-trends/primeos-raises-1-million-in-seed-funding-round/440283", "style1": {"backgroundImage": "url(\"/site-assets/616f9248556e5b657ec7.webp\")"}, "text1": "PrimeOS Raises $1 Million In Seed Funding Round", "text2": "PrimeOS has launched an ARM-based laptop Primebook, and further plans to License PrimeOS to other international OEMs", "href2": "https://technosports.co.in/best-laptops-under-20000-inr-in-india/", "style2": {"backgroundImage": "url(\"/site-assets/f36693bc167c77034ad1.webp\")"}, "text3": "Primebook 4G: A Leading Contender Among the Top Laptops of 2023", "text4": "Primebook 4G is the perfect choice for students from Classes 2 to 10 and those preparing for competitive exams, particularly as the academic year and examination season begins in India soon."},
  {"href1": "https://www.financialexpress.com/jobs-career/education-prime-book-to-close-fy24-on-the-back-of-net-revenue-of-rs-36-crore-with-net-profit-of-rs-4-crorenbspnbsp-3362420/", "style1": {"backgroundImage": "url(\"/site-assets/12647dd8bb78c263eec3.webp\")"}, "text1": "Primebook Closing FY24 With INR 360 Million In Net Revenue", "text2": "According to data accessed from the business intelligence platform Tofler, the company’s revenue from operations grew 1362.10% to Rs 5.65 crore in FY23 from Rs 0.38 crore.", "href2": "https://inc42.com/startups/how-primebook-raked-in-inr-50-cr-revenue-in-fy24-by-selling-affordable-laptops-for-learners/", "style2": {"backgroundImage": "url(\"/site-assets/5601d671df2bcbd4c825.webp\")"}, "text3": "Primebook Raked INR 50 Cr. Revenue in FY24", "text4": "The Startup, Primebook India, has turned profitable in FY24, with a 10x YoY revenue growth at INR 50 Cr. The company is eyeing higher goals for the upcoming year. The Startup, Primebook India, has turned profitable in FY24, with a 10x YoY revenue growth at INR 50 Cr. The company is eyeing higher goals for the upcoming year."},
  {"href1": "https://varindia.com/news/primebook-selects-with-redington-as-their-national-distributor", "style1": {"backgroundImage": "url(\"/site-assets/c82e80be731bfa8f8f06.webp\")"}, "text1": "Primebook Selects Redington As National Distributor Partner", "text2": "With an aim to reach the last-mile laptop consumers in India, Primebook appoints Redington as the National Distributor Partner.", "href2": "https://timestech.in/chitranshu-mahant-on-primebooks-role-in-revolutionizing-education/", "style2": {"backgroundImage": "url(\"/site-assets/4147e2f753a8b2fc5e0a.webp\")"}, "text3": "Primebook’s Role in Revolutionizing Education", "text4": "Primebook’s CEO Chitranshu Mahant shares insights into how the company is redefining educational accessibility in India."},
];

function Grid2({ href1, style1, text1, text2, href2, style2, text3, text4 }) {
  return (
    <div
      className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
    >
      <a
        href={href1}
        target="_blank"
        rel="noopener noreferrer"
        className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
        style={style1}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
          <p
            className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
          >
            {text1}
          </p>
          <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
            {text2}
          </p>
        </div>
      </a>
      <a
        href={href2}
        target="_blank"
        rel="noopener noreferrer"
        className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
        style={style2}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
          <p
            className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
          >
            {text3}
          </p>
          <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
            {text4}
          </p>
        </div>
      </a>
    </div>
  );
}

export default function Flex() {
  return (
    <div className="flex flex-col gap-5 wide:gap-7 " style={{"animationPlayState": "paused"}}>
      {gridData.map((item, index) => (
        <Grid key={index} {...item} />
      ))}
      <div
        className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
      >
        <div
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center "
          style={{"backgroundImage": "url(\"/site-assets/9e2bdfe98b0944ea0c90.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Primebook x AAS Vidyalaya Closing The Gap in Digital Education
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              {"Primebook & AAS Vidyalaya announce the one-year milestone of joining forces to bridge the digital divide in India. Over their full year of collaboration, they positively impacted the lives of 2000+ students."}
            </p>
          </div>
        </div>
        <a
          href="https://indianexpress.com/article/technology/why-a-startup-led-by-two-iitians-developed-primeos-for-their-maiden-laptop-8412152/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/2a0d185c5cffd6d9f278.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Story Behind The Development of PrimeOS by Two IITians
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              Understanding students' needs, Primebook Founders from IIT-Delhi created a device that would provide faster, smarter, and affordable learning tech.
            </p>
          </div>
        </a>
      </div>
      {grid2Data.map((item, index) => (
        <Grid2 key={index} {...item} />
      ))}
      <div
        className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
      >
        <div
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center "
          style={{"backgroundImage": "url(\"/site-assets/9e2bdfe98b0944ea0c90.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Primebook x AAS Vidyalaya Closing The Gap in Digital Education
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              {"Primebook & AAS Vidyalaya announce the one-year milestone of joining forces to bridge the digital divide in India. Over their full year of collaboration, they positively impacted the lives of 2000+ students."}
            </p>
          </div>
        </div>
        <a
          href="https://indianexpress.com/article/technology/why-a-startup-led-by-two-iitians-developed-primeos-for-their-maiden-laptop-8412152/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/2a0d185c5cffd6d9f278.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Story Behind The Development of PrimeOS by Two IITians
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              Understanding students' needs, Primebook Founders from IIT-Delhi created a device that would provide faster, smarter, and affordable learning tech.
            </p>
          </div>
        </a>
      </div>
      <div
        className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
      >
        <a
          href="https://www.livehindustan.com/gadgets/primebook-gen-2-laptop-will-launched-in-india-in-january-2025-priced-under-rs-20000-201729251549886.html"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/07504952281672c12dc0.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              ₹२०००० से कम में भारत का सबसे किफायती लैपटॉप
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              देसी ब्रांड Primebook भारत में अपना नया लैपटॉप Primebook Gen 2 लॉन्च करने की तैयारी में है। इसकी कीमत 20 हजार रुपये से कम होगी। इसे जनवरी 2025 में लॉन्च किया जा सकता है। जानिये इसकी सभी खासियत।
            </p>
          </div>
        </a>
        <a
          href="https://fossbytes.com/primebook-3-max-arrives-with-mediatek-ai-chip-and-built-in-microsoft-office-alternative/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/9f6e0111d1aefe5f4c11.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Primebook 3 Max Arrives With MediaTek AI Chip and Built-In Microsoft Office Alternative
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              After the success of the Primebook 2 Pro, the company has unveiled its third-generation laptop lineup, led by the new Primebook 3 Max.
            </p>
          </div>
        </a>
      </div>
      <div
        className="grid grid-cols-2 gap-5 wide:gap-7 h-[max(30svh,170px)] sm:h-[max(26svh,180px)] wide:h-[max(36svh,180px)] shrink-0 [@media(max-width:319px)]:grid-cols-1 [@media(max-width:319px)]:h-auto [@media(max-width:319px)]:auto-rows-[max(30svh,170px)]"
      >
        <a
          href="https://tech.sportskeeda.com/laptops/news-primebook-3-max-brings-linux-terminal-access-android-flexibility-specifications"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/960dfaa40c7ae00dd948.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Primebook 3 Max Brings Linux Terminal Access and Android Flexibility
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              Primebook, an Indian full-stack deeptech startup, has launched the new Primebook 3 Max.
            </p>
          </div>
        </a>
        <a
          href="https://gadgetsnow.indiatimes.com/tech-news/primebook-3-max-launch-8gb-ram-linux-apps-ai-features-and-more-at-rs-35990/articleshow/134319521.cms"
          target="_blank"
          rel="noopener noreferrer"
          className="relative rounded-2xl overflow-hidden h-full bg-cover bg-center  block"
          style={{"backgroundImage": "url(\"/site-assets/d586b27c7efb7d1ef4bc.webp\")"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a3a] via-[#0a1a3a]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex flex-col gap-1">
            <p
              className="font-prime-display font-medium text-xs sm:text-sm lg:text-[15px] text-prime-neon leading-snug line-clamp-2"
            >
              Primebook 3 Max Launch: 8GB RAM, Linux Apps, AI Features and More at Rs 35,990
            </p>
            <p className="font-prime-heading text-[10px] sm:text-xs text-white/80 leading-relaxed line-clamp-3">
              Primebook is launching its third-generation laptop lineup in India with the Primebook 3 Max as the first model, priced from Rs 35,990.
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}
