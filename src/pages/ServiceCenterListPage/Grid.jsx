const borderTData = [
  {"text1": "Vellore, Tamil Nadu", "text2": "Siva Micro System, 2/10, 1st Floor, Vellore City Centre, Anna Salai, Opp. Voohrees School, Vasanthapuram, Kosapet, Vellore, Tamil Nadu-632001"},
  {"text1": "Hosur, Tamil Nadu", "text2": "Tech DPI, No 41/1, 1st Floor, Thanga Mayil Jewellery, Opp. Bagalur Road, Hosur, Tamil Nadu-635109"},
  {"text1": "Chennai, Tamil Nadu", "text2": "Fone Tech, No.29, 1st Floor GST Road, Kadaperi, Above ASUS Store, West Tambaram, Chennai, Tamil Nadu-600045"},
  {"text1": "Kanchipuram, Tamil Nadu", "text2": "Smiley Communication, No.322, 1st Floor, Gandhi Road, Kanchipuram (Near Theradi), Tamil Nadu-631501"},
  {"text1": "Salem, Tamil Nadu", "text2": "We Care, Shop 112 & 113, Light House Complex, Onmalur Mainroad, 4-Roads, Salem, Tamil Nadu-636009"},
  {"text1": "Nagercoil, Tamil Nadu", "text2": "Mobifix, 88A, Star Studio Building, Tower Junction, SP Office Road, Nagercoil, Tamil Nadu-629001"},
  {"text1": "Coimbatore, Tamil Nadu", "text2": "Xtreme Care, 46C, 1st Floor, 8th Street, Tatabad, Coimbatore, Tamil Nadu-641012"},
  {"text1": "Chennai, Tamil Nadu", "text2": "Smile Solutions, Shop No. 373/338, 1st Floor, T.I. Cycles Road, Ambattur, Chennai, Tamil Nadu-600053"},
  {"text1": "Tiruppur, Tamil Nadu", "text2": "One Planet, 66B, GG Towers, Kumaran Road, Tirupur, Tamil Nadu-641601"},
  {"text1": "Tirunelveli, Tamil Nadu", "text2": "Mobi Care, 55/18, Jeni Complex, Near Aravind Eye, Hospital, Junction, Tirunelveli, Tamil Nadu-627001"},
  {"text1": "Erode, Tamil Nadu", "text2": "Sri Care, 18/1,M.K.Complex, 2nd Nachiappa Street, Erode, Tamil Nadu- 638001"},
  {"text1": "Kumbakonam, Tamil Nadu", "text2": "Elite Communication, No-48, Raman & Raman Shopping Complex, Near Pidaari Kulam, Kumbakonam, Tamil Nadu -.612001"},
  {"text1": "Kancheepuram, Tamil Nadu", "text2": "MR MOBILE DOCTOR, NO-12-A,PUTHERI STREET ,KANCHIPURAM,TAMIL NADAU -631502"},
  {"text1": "Chennai, Tamil Nadu", "text2": "Todays Mobile, 21/4, 2nd Floor, Balaji Complex, Narasingapuram Street, Mount Road, Chennai-600002"},
  {"text1": "Nagapattinam, Tamil Nadu", "text2": "Sree Velan Technology, 21q/1 Melaveethi Kilvelur Nagapattinam Tamilnadu 611104"},
  {"text1": "Madurai, Tamil Nadu", "text2": "Sact Communication, 274 Good Shed Street, MADURAI-625001"},
  {"text1": "Karaikudi, Tamil Nadu", "text2": "RG ELECTRONICS, AR.T Complex,Railway Road,Near Old Govt.Hospital Karaikudi,Tamil Nadu -630001"},
  {"text1": "Coimbatore, Tamil Nadu", "text2": "Celltronix, No.218,1st Floor 2nd Street, Gandhipuram, Coimbatore 641012"},
  {"text1": "Trichy, Tamil Nadu", "text2": "Sriram Engineers, Indian Bank Colony , 1st Cross , Kk-nagar, Trichy -620021"},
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

export default function Grid() {
  return (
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
  );
}
