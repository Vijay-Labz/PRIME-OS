import Flex3 from "./Flex3.jsx";
import Flex4 from "./Flex4.jsx";
import Flex5 from "./Flex5.jsx";
import Grid2 from "./Grid2.jsx";

const borderTData = [
  {"text1": "Kurnool, Andhra Pradesh", "text2": "Anwar Communications, No-40/383/A1, 1st Floor, Bhupal Complex, Park Road, Kurnool, Andhra Pradesh-518001"},
  {"text1": "Nellore, Andhra Pradesh", "text2": "Unique Mobiles, 15-306,First Floor, Bsrr Complex, Indira Bhavan Road,Nellore-524001"},
  {"text1": "Tirupati, Andhra Pradesh", "text2": "Vasavi Associates, Central Park,204&205,1St Floor ,Near Municipal Office Tilak Road,Varada Raja Nagar-517501"},
  {"text1": "Vijaywada, Andhra Pradesh", "text2": "SRI JISHNU COMMUNICATIONS, #28-19-1/1,1stfloor,OppRatnaBagShowroom,JandaStreet,Arundupet,EluruRoad,Vijayawada.,Andhrapradesh-52002"},
  {"text1": "Kadapa, Andhra Pradesh", "text2": "DS DIGITALS, D.NO:14-137 , SAINATHAPURAM , KADAPA DISTRIC, MYDUKUR ,ANDHRA PRADHESH 516172"},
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
  {"text1": "Dwarka, Delhi", "text2": "Omkar Services, 1st Floor, H No. 140, Kakrola Housing Complex, Near Tarak Hospital, Dwarka, Delhi-110078"},
  {"text1": "Bhajanpura, Delhi", "text2": "Jbv Communcation, F-396, 1st Floor, Main Wazirabad Road, Opp. Main Bhajunpura Market, Delhi-110090"},
  {"text1": "Laxmi Nagar, Delhi", "text2": "Strength Services Pvt. Ltd, Wa 88, Shakarpur, Above ICICI Bank, Laxmi Nagar, New Delhi-110092"},
  {"text1": "Lajpar Nagar, Delhi", "text2": "Jbv Communcation, 09, Block O Lajpat Nagar 2 Rd, Vinoba Puri, Block M, Lajpat Nagar II, Lajpat Nagar, New Delhi, Delhi 110024"},
  {"text1": "Karolbagh, Delhi", "text2": "ASHWANI COMMUNICATION, ASHWANI COMMUNICATION, Shop No : 23/10/54, D.B Chamber, Desh Bandhu Gupta Road, Opp- Vijya Sales, Karolbagh, New Delhi, 110005"},
  {"text1": "Pritampura, Delhi", "text2": "Simran Service Point, Pd 117A/5 Pitampura Delhi"},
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
  {"text1": "Vapi, Gujarat", "text2": "Shivam Enterprise, Shop No 9/10 Valadin Plaza Imran Nagar,opp Shoper Stop Silvassa Road Vapi Gujarat ,396191"},
  {"text1": "Ahmedabad, Gujarat", "text2": "Cell Service, Ff/1, Shivalik, Opp. Bank Of Baroda, Near Ahmedabad Central Mall, Panchavati, Ambawadi, Ahmedabad -380006"},
  {"text1": "Vadodara, Gujarat", "text2": "Pyramid Solutions, 609-C, Time Square, Beside IOCL Petrol Pump, Fatehgunj, Vadodara."},
  {"text1": "Rajkot, Gujarat", "text2": "ARIHANT COMPUTER, Apurva Complex 1st Floor Shop No 3 Opp Sadguru Tirth Dham Complex Raiya Road Rajkot 360007"},
  {"text1": "Surat, Gujarat", "text2": "Mobile Services, 418, Arihant Complex, Opposite Hari Nagar-1 Main Road Udhana Surat -394210Surat,Gujarat"},
  {"text1": "Ahmedabad, Gujarat", "text2": "Techcom Service, Thakor Bhai House, Back Side Opp . Parshwanath Tower, Subhash Chowk, Gurukul Road, Memnagar, Ahmedabad 380052, Mob 9016686009"},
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
  {"text1": "Bokarao, Jharkhand", "text2": "GINIA CARE, GINIA CARE K/F - 8 CITY CENTER SECTOR 4 BOKARO STEEL CITY , JHARKHAND 827004"},
  {"text1": "Ramgarh, Jharkhand", "text2": "SHREYASEMPIRE, VATIKA COMPLEX,PLOT NO. 69,BLOCK CHOWK, RAMGARH CANTT.,JHARKHAND,829122"},
  {"text1": "Ranchi, Jharkhand", "text2": "Siddhivinayak Services, Services Housing Co-operative Society Ltd ,Shop 44 Market Complex, Ashok Nagar Gat No-3 Argora Ranchi Jharkhand Pin- 834002"},
  {"text1": "Bokarao, Jharkhand", "text2": "Maa gayatri telecom, Plot No- Hf/7, City Center ,Sector-4 , B.S.City,Jharkhand Pin-827004"},
  {"text1": "Jamshedpur, Jharkhand", "text2": "Tech Solution, Holding No 77A 2Nd Floor Naina Neha Palace Tank Road Near Suhagan Building"},
  {"text1": "Dhanbad, Jharkhand", "text2": "M/S Mobile World, 341, 342, Bartand, City Center, Bartand, Dhanbad, Pincode - 826001 Jharkhand"},
  {"text1": "Deoghar, Jharkhand", "text2": "Pushp Enterprises, Baju Mandir Gali Ke Samnee Shivganga Muhalla Deoghar 814112 Ph7717775759"},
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
  {"text1": "Manjeri, Kerala", "text2": "Aspire Solutions, First Floor- Jaseera Tower, Near Medical College, Court Road ,Manjeri. PIN 676121"},
  {"text1": "Palakkad, Kerala", "text2": "Acme Technologies, 1st Floor, Metro Complex, Opp. Govt. Ayurveda Hospital, H.P.O. Road, Sulthanpet, Palakkad-678001"},
  {"text1": "Trivandrum, Kerala", "text2": "Neo Tech, 2Nd Floor, Ms Tower, Bakery Junction, Thampanoor Po, Trivandrum - 695001"},
  {"text1": "Kannur, Kerala", "text2": "Appa Sons Mobile Gallery, 2Nd Floor, Rabby Tower, Opp. Railway Station Road, Kannur-670001"},
  {"text1": "Calicut, Kerala", "text2": "Riadham Mobiles, 61/11240, CK ARCADE, MAVOOR ROAD, BEHIND KANNANKANDY, Kozhikode Kerala-673004 , City:Calicut-673004"},
  {"text1": "Cochin, Kerala", "text2": "EXCLUSIVE CARE, 39/4967B, USNAZ TOWERS, OPP. MEDICAL TRUST HOSPITAL, PALLIMUKKU, M G ROAD, COCHIN, PIN-682016"},
  {"text1": "Wayanad, Kerala", "text2": "IVA Systems, 1St Floor,City Centre Shoping Complex ,Near Akbar Travels ,Sulthan Bathery Wayanad Kerala ,673592"},
  {"text1": "Alappuzha, Kerala", "text2": "MS Communication, First Floor, AMCW-45/1317D, Bismi Complex, Vazhichery Road, Alappuzha, Kerala, 688001"},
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

const borderT6Data = [
  {"text1": "Jagtial, Telangana", "text2": "Maruthi Mobiles, H. No. 1-4-302/5 1st Floor, Yawar Road, Opp. Muncipal Part, Jagtial, Telangana-505327"},
  {"text1": "Khammam, Telangana", "text2": "Sri Durga Communication, Dwaraka Plaza, Shope No 1, Beside Flyover Bridge, Mayuri Centre,khammam 507001"},
  {"text1": "Karimnagar, Telangana", "text2": "MOBI CARE SOLUTIONS, 2-9-37,Groundfloor,SSAResidency,OppDhangarwadiPrimarySchool,Mukarampura Karimnagar-505001"},
  {"text1": "Hyderabad, Telangana", "text2": "Sri Mobiles, F209, 2nd Floor, Rajnigandha Complex, Beside HDFC Bank, Metro Pillar No 1563, Chaitanyapuri, Hyderabad, Telangana F209, 2nd Floor, Rajnigandha Complex, Beside HDFC Bank, Metro Pillar No 1563, Chaitanyapuri, Hyderabad, Telangana"},
  {"text1": "Nizamabad, Telangana", "text2": "Sri Vinayak Services, 5-7-269, beside bharath gas, near sindh bhavan, fire station lane, tilak gardan road, nizamabad-503001"},
  {"text1": "Gadwal, Telangana", "text2": "KVR Mobiles, Shop No : 2&3, Mvs Complex, Telangana State, opp. New Busstand, beside Dhanush Gas Agencies, Bheem Nagar, Gadwal, Telangana 509125"},
  {"text1": "suryapet, Telangana", "text2": "Cell Care, VIJAYA DIAGNOSTIC CENTER, 1-183/B, above MG Road, near G SHOPPING MALL, Manasa Nagar, Suryapet, Telangana 508213"},
  {"text1": "Hyderabad, Telangana", "text2": "Smart Fix Service, Moin Sir Institute Madan Colony Jahanuma Falaknuma Telangana Hyderabad 500053"},
  {"text1": "Sangareddy, Telangana", "text2": "R S ELECTRONICS, Kethana,Hospital,10-19/1,Road No,Vidya Nagar Colony,Pothreddipalle,SangaReddy,Teleangana-502001."},
  {"text1": "MAHABUB NAGAR, Telangana", "text2": "AtoZauthority Service Center, H No, 1-5-88, Mallikarjuna Enter Prasses Back Side New Town, Mahabubnagar Dist 509001"},
  {"text1": "SMK Technologies", "text2": "H.No:11-1-8, 1st Floor, Opp Golden Bakery, Medak Road, Siddipet, Telangana-502103"},
  {"text1": "Adilabad, Telangana", "text2": "Modern Communications, Modern Communications Shop No. 4-2-197/E, Pattiwar Complex,Margadarshi Building,Cinema Road,Adilabad-504001Telangana"},
  {"text1": "Warangal, Telangana", "text2": "ALFA MOBILE SOLUTIONS, Shop.No. G-14, Graund Floor, Nirmala Mahal, Old,Laxmi Theatre,JPN Road,,Warangal, Telangana,pincode- 506002· Ph.9397888886,8328448199"},
];

function BorderT6({ text1, text2 }) {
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

const borderT7Data = [
  {"text1": "Hooghly, West Bengal", "text2": "Shivam Mobile Service Centre, 4/8, Municipal Market Complex, Tarakeswar, Hooghly, West Bengal-712410"},
  {"text1": "Haldia, West Bengal", "text2": "Rana Service, Vill-Deulpota . Po-Barbasudevpur. Ps-Sutahata. Dist-Purba Medini Pur. Pin-721645"},
  {"text1": "Siliguri, West Bengal", "text2": "Repair Factory, SHOP No. 21, GROUND FLOOR, INTERNATIONAL MARKET, NEAR PANITANKI MORE, SILIGURI, WEST BENGAL.-734001"},
  {"text1": "Kolkata, West Bengal", "text2": "Everest Mobicare, 184,Lenin Sarani,Next To Tipu Sultan Masjid,Esplanade, 1st Flore"},
  {"text1": "Barrackpore, West Bengal", "text2": "ANANNAYA INFOTEL, GROUND FLOOR ,50/29, FEEDER ROAD TITAGRAH P.O TALPUKUR, BARRACKPORE WESTBENGAL-700123"},
  {"text1": "Siliguri, West Bengal", "text2": "Priya Infotech, Shop No.14, International Market , Third Floor, Sevoke Road , Near Panitanki More, Siliguri-734001"},
  {"text1": "Asansol, West Bengal", "text2": "Om Enterprise, Near Chachi Misti Bhandar Rahalane , Asansol , 713303"},
  {"text1": "BARDHAMAN, West Bengal", "text2": "ANIRUDDHA ENTERPRISE, SRIPALLY, NATUNPARA, BARA NILPUR, BURDWAN, DIST - PURBA BARDHAMAN, WEST BENGAL"},
  {"text1": "Howrah, West Bengal", "text2": "AIR VOICE, 235/4/1 Panchanantala Road,Near Panchanantala Mandir- 711101"},
  {"text1": "Bankura, West Bengal", "text2": "M S ENGINERRING, KARANIBAND, Bankura, 722101"},
  {"text1": "Ranaghat, West Bengal", "text2": "J.B Mobile, NEW LOACTION ADDRESS – 173, P.C. STREET , BISWAS PARA , 1st FLOOR , NEAR PUNJAB & SIND BANK , RANAGHAT , NADIA , PIN 741201"},
  {"text1": "South 24 Parganas, West Bengal", "text2": "SARDAR COOLING CARE & SERVICES, MAGRAHAT, KALASH MELATOLA, 743608 SOUTH 24 PARGANAS, WEST BENGAL"},
  {"text1": "East Medinipur, West Bengal", "text2": "Prashyam Infotech, Mecheda Bust Stsans, 3 No, Mini Market, Kolaghat, Purb Medinipur, City - Purb Medinipur, State - West Bengal, Pincode - 721137"},
  {"text1": "Bankura, West Bengal", "text2": "OINDRILA SERVICES, J.L. NO - 109, KHATIYAN NO - 6108, GANGAJALGHATI, DISTRICT - BANKURA, WEST BENGAL"},
  {"text1": "Berhampore, West Bengal", "text2": "AASTHA SERVICE, Gorabazar Berhampore Murshidabad -742101"},
  {"text1": "Raiganj, West Bengal", "text2": "Shankari Debi Enterprise, Vill+Po-Debinagar ,P.S-Raiganj Near Debinagar Bagha Jatin Park More, U/D West Bengal - 733123"},
];

function BorderT7({ text1, text2 }) {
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

export default function Flex6() {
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
              Andhra Pradesh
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
              Bihar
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
            <Flex3 />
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
              Delhi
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
              Gujarat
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
              Himachal Pradesh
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
                  Solan, Himachal Pradesh
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  Shoolini Communication, Shop No. 14 First Sheel Complex Old Court Road Solan H.P 173212
                </p>
              </div>
              <div className="border-t border-prime-neon/20 pt-4 first:border-t-0 first:pt-0">
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium"
                >
                  Kangra, Himachal Pradesh
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  R S Communication, Near New Bus Stand ( Near Sbi Atm )Â  Kangra Hp 176001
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
              Jharkhand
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
              Kerala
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
              Maharashtra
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
            <Flex4 />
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
              Puducherry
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
                  Puducherry, Puducherry
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white/60 italic !text-sm mt-1 leading-relaxed"
                >
                  Smart Care, No.284, 1st Floor, Maraimali Adigal Salai, Near Nelithope Signal, Raja Nagar, Puducherry-605013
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
              Rajasthan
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
        <Grid2 />
      </div>
      <div className="scroll-mt-20 border border-prime-neon rounded-xl">
        <button
          className={"w-full flex items-center justify-between gap-4\n                   border border-prime-neon rounded-md\n                   px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5\n                   cursor-pointer select-none !border-0 !rounded-none"}
        >
          <div className="flex-1 text-left">
            <p
              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed text-white font-medium lg:!text-[18px]"
            >
              Telangana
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
              {borderT6Data.map((item, index) => (
                <BorderT6 key={index} {...item} />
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
              Uttar Pradesh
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
            <Flex5 />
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
              West Bengal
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
              {borderT7Data.map((item, index) => (
                <BorderT7 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
