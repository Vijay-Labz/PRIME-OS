import Flex from "./Flex.jsx";
import Grid from "./Grid.jsx";

const borderTData = [
  {"text1": "Raigarh, Chhattisgarh", "text2": "Vimal Electronic, Bluechip Building Near Gangaur Sweets Palace Road, Raigarh, Chhattisgarh -496001"},
  {"text1": "Jagdalpur, Chhattisgarh", "text2": "Amit Mobi Tech, Sanjay Market, Hanuman Mandir Line, Jagdalpur, Chhatisgarh-494001"},
  {"text1": "Bilaspur, Chhattisgarh", "text2": "Atharv Mobile Bilaspur, Shop No 109 Jain Plaza C.M.D.Chowk Bilaspur Near Off Appolo City Center (C.G) Ph 9754212504 Pin No : 495001"},
  {"text1": "Raipur, Chhattisgarh", "text2": "Perfect Services, SHOP NO 26 1st FLR SAMVED SHIKHAR COMPLEX RAJBANDHA MAIDAN INFRONT OF BJP KARYALAY RAIPUR, CHHATTISGARH - 492001"},
];

function BorderT({ text1, text2 }) {
  return (
    <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium">
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
      >
        {text2}
      </p>
    </div>
  );
}

const borderT2Data = [
  {"text1": "Gurgaon, Haryana", "text2": "Sai Om Mobile Service, Shop No.11,opp-Hariyana Roadways Workshop, Near-Raghunath Mandir, Main Bus Stand Road 122001"},
  {"text1": "Yamunanagar, Haryana", "text2": "Teleworld, 1st Floor, 78 B Block, Thapar Colony, Yamuna Nagar, Haryana-135001"},
  {"text1": "Kurukshetra, Haryana", "text2": "Saini Computer Care, 1st Floor, 1, Opp Parshu Ram Chowk, Railway Road, Kurukshetra, Haryana-136118"},
  {"text1": "Ambala, Haryana", "text2": "Rohit Trading Company, 5252 Anaj Mandi, Opp. Water Tank, Ambala Cantt, Haryana-133001"},
  {"text1": "Panipat, Haryana", "text2": "Nitin Communication, Shop No. 467-A/4, Near City Heart Hotal And Bus Stand, West Colony, Panipat-132103"},
  {"text1": "Bhiwani, Haryana", "text2": "Nandani Enterprises, Shop No. 4, 1st Floor, City Mall, Bhiwani, Haryana-127021"},
  {"text1": "Panipat, Haryana", "text2": "Gaurav Communication, 1091, BISHAN SWROOP COLONY NEAR PREM HOSPITAL OPP ICS COACHING CENTER PANIPAT 132103"},
  {"text1": "Fatehabad, Haryana", "text2": "Express Services, First & Second Floor Shop No 22 Palika Bazar Fatehabad-125050"},
  {"text1": "Rohtak, Haryana", "text2": "Kalash Mobile Repairing, Shop Number Gf-17 Leberty Mall,bjrang Bhawan Fatak, Delhi Rd, Rohtak, Haryana 124001"},
  {"text1": "Charkhi Dadri, Haryana", "text2": "Verma Enterprises, Rs Phogat Market,Ist Floor,Rohtak Chouk,Charkhi,Dadri,Pin Code 127306"},
  {"text1": "Rohatk, Haryana", "text2": "Balaji Service, Chaman Pura Opp Saini Dharamsala Nr Prem Nagar Chowk Rohtak-124001"},
];

function BorderT2({ text1, text2 }) {
  return (
    <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium">
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
      >
        {text2}
      </p>
    </div>
  );
}

const borderT3Data = [
  {"text1": "Sirsi, Karnataka", "text2": "Shri Mahalasa Communication, 1st Floor, Ward No 21, Property No.23-1-13-26, Shop No. 4 & 5, M G Naik Complex, Devikere Road, Sirsi, Uttara Kannada, Karnataka-581402"},
  {"text1": "Bagalkot, Karnataka", "text2": "S Mobiles Services, CTS No 39/A, Ward No 10, Laturkar Building, Bagalkot - 587101"},
  {"text1": "Mysore, Karnataka", "text2": "Supreme Services, ABOVE MULTIPLES GARMENT SHOP, FIRST FLOOR NO.30/A, 30/A, D Devaraj Urs Road, Devraj Mohalla, Mysuru, Mysuru, Karnataka, 570001"},
  {"text1": "Belgaum, Karnataka", "text2": "Gsm Solutions, 3528/3/4,OppFedralBank,NearTarunBharatPress,NarvekarGalli,Belgaum590002"},
  {"text1": "Raichur, Karnataka", "text2": "Aamina Telecommunication, 10-4-94/1, Opp CMC Complex, Near Hero Showroom, Gunj Road, Raichur â€“ 584101, (Karnataka)"},
  {"text1": "Hubli, Karnataka", "text2": "Raghavendra Enterprises, G6 GROUND FLOOR KEDAR PLAZA OPP SRI LAXMI MALL SRI SHAKTHI ROAD HUBLI-580020"},
  {"text1": "Hassan, Karnataka", "text2": "Maruti Infotech, #14, 1St Floor, Eregowda Complex, Aralikatte Circle, Salagame Raod, Hassan - Pin 573201"},
  {"text1": "Tumkur, Karnataka", "text2": "Slanz Communication, #4&5 Sri Siddaganga Complex B H Road Tumkur"},
  {"text1": "Davangere, Karnataka", "text2": "N R Marketing, #35,36 1St Floor Muslim Hostel Complex,Opp Ddpi Office Ambedkar Circle P J Extension,"},
  {"text1": "Mangalore, Karnataka", "text2": "TelecomIndia, No.13,mangaluruEsselCentre,basement,Opp.Ibroseomplex,MGRoad,kodialbail,Mangaluru-575003"},
  {"text1": "Udupi, Karnataka", "text2": "Royal Communication, D.No 11-1-5A 6, Shambhavi Fortune, Near Ksrtc Bus Stand, Moodanidamboor, Udupi,Karnataka. Pin Code -576101"},
  {"text1": "Bangalore, Karnataka", "text2": "Silicon Solutions, NO.6 & 7, AKSHAYA COMPLEX,16TH MAIN ROAD, BTM 2ND STAGE, BENGALURU-560076"},
  {"text1": "Hubli, Karnataka", "text2": "Shree Electronics, Behind Pradeep Canteen, Old Income Tax Office Road, Vidyanagar, Hubli-580021"},
  {"text1": "Gulbarga, Karnataka", "text2": "M.R SERVICES, G-14 Asian, Complex Opp. City Bus Stand, Post Office Road, Super Market Kalaburagi-Karnataka-585101"},
];

function BorderT3({ text1, text2 }) {
  return (
    <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium">
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
      >
        {text2}
      </p>
    </div>
  );
}

const borderT4Data = [
  {"text1": "Nuapada, Odisha", "text2": "Aayush Infotech, Ward No-8, Near Sumit Bazar, Main Road, Khariar Road, Dist.Nuapada, Odisha -766104"},
  {"text1": "Bargarh, Odisha", "text2": "Meher Telecom, Bhatli Chowk, Jayasing Complex, (Near Kishori Nurshing Home), Bargarh, Odisha- 768028"},
  {"text1": "Bhadrak, Odisha", "text2": "M/S AB Associates, M/S AB ASSOCIATES,MATHASAHI, BHADRAK, NEAR SHIV TEMPLE, MATHASAHI, Bhadrak, Odisha, 756100"},
  {"text1": "Balasore, Odisha", "text2": "RD Enterprises, 1st Floor, Municipality Holding No 648 (32), Plot No. 891/1632, Near Station Chhak, Balasore, Odisha-756001"},
  {"text1": "Cuttack, Odisha", "text2": "M/s Aditya Telecom, Singh Plaza, Ground Floor, In Front Of Sree Leather Show Room, Dolamundai, Cuttack â€“ 753001"},
  {"text1": "Behrampur, Odisha", "text2": "Mobile Campus, Mobile Campus 2nd Military Lane In Front Of Tpsodl Seva Kendra Berhampur -760001 Office - 06802220131 PH -7008087058"},
  {"text1": "Sambalpur, Odisha", "text2": "M S Services, 1ST FLOOR, The Arvind Store , Main road Budharaja ODISHA, 768004"},
  {"text1": "RAYAGADA, Odisha", "text2": "Sreevani Traders, New Colony, Hotel Kapilas Lane, Near JMD Bakers, 1st Floor, Khata No 700 And Plot No 1566/2062 MOUZA-Rayagada Nagar, Rayagada.Pin - 765001"},
  {"text1": "Bhubaneshwar, Odisha", "text2": "MAHAVEER COMPUTER CARE, PLOT NO.- SCR59, AT- KHARAVELA NAGAR, BHUBANESWAR, PIN-751001, NEAR HOTEL PRIYA"},
  {"text1": "Jagatshingpur, Odisha", "text2": "FL-Satya Ranjan Das, Mr Satya Ranjan Das Bisalyakarani Lane, Madhupatana, Near By Samrat Cinema Hall, Cuttack - 753010 PH-6371304522 753010"},
];

function BorderT4({ text1, text2 }) {
  return (
    <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium">
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
      >
        {text2}
      </p>
    </div>
  );
}

const borderT5Data = [
  {"text1": "Ludhiana, Punjab", "text2": "RND Solutions, 3357/1,Near Gucharan Park,New Model Town,Ludhiana-141001"},
  {"text1": "Panchkula, Punjab", "text2": "Navya Enterprises, Sco No.270 B-8 Sector 14 Panchkula Near Jio Office Haryana-134107"},
  {"text1": "Amritsar, Punjab", "text2": "Cell Point, Shop No. 105, Sunrise Plaza, 1st Floor, Cooper Road, Above Bakewell Bakery, Amritsar-143001"},
];

function BorderT5({ text1, text2 }) {
  return (
    <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
      <p className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium">
        {text1}
      </p>
      <p
        className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
      >
        {text2}
      </p>
    </div>
  );
}

export default function Flex2() {
  return (
    <div className="flex flex-col gap-4 transform-gpu isolate ">
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Andaman and Nicobar Islands
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Port Blair, Andaman and Nicobar Islands
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  {"Mobitech, Shop No.5, Survey No.98/1/5, Opp. Mahamati Complex, Polytechnic Road, Old Pahargaon Village, South Andaman, Andaman & Nicobar Islands-744103"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Assam
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Silchar, Assam
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  Navnit Kumar Singh, Navnit Singh 1st Floor,Ankur Park Road Near Rajiv Bhavan Silchar,Assam PIN-788001
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Chhattisgarh
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              {borderTData.map((item, index) => (
                <BorderT key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Goa
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Margao, Goa
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  BM Enterprises, Shop No:G12, Shreeram Chember, Malbhat Pajifond, Margao, Goa - 403601
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Haryana
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              {borderT2Data.map((item, index) => (
                <BorderT2 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Jammu and Kashmir
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Jammu, Jammu and Kashmir
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  {"Sawhney Communication, 1st Floor, Tanshiq Jewelers, Near Hotel Fortune, Riviera Gulab Singh Marg Road, Jammu, Jammu & Kashmir-180001"}
                </p>
              </div>
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Sopore, Jammu and Kashmir
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  FRIENDZ COMMUNICATION, H/O: SHIREEN ALI COMMERCIAL COMPLEX IQBAL MARKET SOPORE, B:O: HAMDANIA MARKET KUPWARA-193201
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Karnataka
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              {borderT3Data.map((item, index) => (
                <BorderT3 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Madhya Pradesh
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <Flex />
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Odisha
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              {borderT4Data.map((item, index) => (
                <BorderT4 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Punjab
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              {borderT5Data.map((item, index) => (
                <BorderT5 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Tamil Nadu
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
        </button>
        <Grid />
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Tripura
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Agartala, Tripura
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  Global Infotech, HGB Road Battala Dasamighat Road Opposite Nabadiganata Club Agartala West Tripura,Pin-799001
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Uttarakhand
            </p>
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
            className={"lucide lucide-plus size-5 sm:size-6 lg:size-7 text-prime-neon shrink-0\n                      transition-transform duration-300 ease-in-out\n                      rotate-0"}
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
            <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Dehradun, Uttarakhand
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  {"Mahavir It Sales & Services, Shop No.57, Old Cannaught Place Near Capri Trade Centre Chakrata Road Dehradun Uttrakhand -248001"}
                </p>
              </div>
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  UDHAM SINGH NAGAR, Uttarakhand
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  IT Mart, D1-D2,/ 46, Civil Lines, Rudrapur, Udham Singh Nagar, Uttarakhand-263153
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
