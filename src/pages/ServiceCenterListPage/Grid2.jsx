const borderTData = [
  {"text1": "Sri Ganganagar, Rajasthan", "text2": "S R Quick Solutions, 121, L Block, 1st Floor, Behind Hanuman Mandir, Ramlila Ground Road, Sri Ganganagar-335001"},
  {"text1": "Jodhpur, Rajasthan", "text2": "The Mobile World, Ground Floor, Behind SBI Bank, Jalori Gate, Jodhpur, Rajasthan-342003"},
  {"text1": "Alwar, Rajasthan", "text2": "Pareek Electronics, Ridhi Sidhi Complex Behind Jai Complex, 3Rd Floor, Alwar 301001"},
  {"text1": "Jaipur, Rajasthan", "text2": "Tech Solutions, Plot No 7-A. 1st Floor, Opp. Metro Pillar No 120, N. S. Road, Sodala, Jaipur, Rajasthan â€“ 302019"},
  {"text1": "Bikaner, Rajasthan", "text2": "I-Care, Old Ginani Near Pugal Dera Front Of Pooja Mava Bhandar Bikaner 334001"},
  {"text1": "Bhilwara, Rajasthan", "text2": "Star It Solution, Shop No. Ch, Bhaleshwar, Bhawan, Opp. Shani Dev Temple, Gandhinagar, Pur Road, Bhilwara (Raj.) 311001"},
  {"text1": "Udaipur, Rajasthan", "text2": "Master Cool, 41-42, First Floor, Sarang Marg, Near Surajpole, Udaipur-313001"},
  {"text1": "Sikar, Rajasthan", "text2": "Divya Services, First Floor, Sanjivani Doctors Complex, Opp Sri Ram Troma Hospital, Near Radhakishanpura Underpass Sikar (Raj)"},
  {"text1": "Bharatpur, Rajasthan", "text2": "Bala Ji Enterprises, Kumer Get Kamla Road Sunny Ice Factory Ke Pas Bharatpur 321001"},
  {"text1": "Jaipur, Rajasthan", "text2": "Anuraj Communication, F-3 1st Floor Salasar Plaza Opp. Raisar Plaza, Indira Bazar Jaipur Raj"},
  {"text1": "Sawai Madhopur, Rajasthan", "text2": "SAROJ SARVICE CANTER, Saroj Service Center, Front Of Medicine Market, Indra Colony Bajaria, Sawai Madhopur Rajsthan 322001"},
  {"text1": "Ajmer, Rajasthan", "text2": "C.K. Traders, F-7 First Floor Amar Plza Complex Opp.Daulat Bagh Ajmer -305001(Raj.)"},
  {"text1": "Rajgarh, Rajasthan", "text2": "FL Hira Lal Sharma, Hiralal Sharma S/o Ram Singh Sharma Kishanpuraiya Ramsara Sidhmukh Rajgarh 331701"},
  {"text1": "Jodhpur, Rajasthan", "text2": "VIJAY COMMUNICATION, BEHIND OFF ANDHRA BANK GALI NO.2 NEW KOHINOOR CINEMA MASURIYA JODHPUR-342001"},
  {"text1": "Alwar, Rajasthan", "text2": "Jony Electronics, Ridhi Sidhi Complex Behind Jai Complex Alwar-301001"},
  {"text1": "Tonk, Rajasthan", "text2": "Jain Care Center, Old Bus Stand, Sabji Mandi Road,Ghanthaghar,Tonk-304001"},
  {"text1": "Kota, Rajasthan", "text2": "Shree Balji Mobile Point, 26, A- Opp.Krishana Roatry Blood Bnak Near By HDFC Bank Sheela Choadhry Road Talwandi Kota Rajsthan 324005"},
  {"text1": "Jaipur, Rajasthan", "text2": "Kushal Services, Behind Thaneshwar Mahadev Mandir, Near Hdfc Bank, Airport Circle, Tonk Road, Jaipur-302029"},
  {"text1": "Parbatsar, Rajasthan", "text2": "FL - Rakesh Joshi, Purana Police Thane Ke Samne Parbatsar 341512"},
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

export default function Grid2() {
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
