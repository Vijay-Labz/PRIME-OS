const borderTData = [
  {"text1": "Shivpuri, Madhya Pradesh", "text2": "Mobile World, AB Road, Near Goyal Family Store, Infront of Panchayati Bageecha, Shivpuri, Madhya Pradesh-473551"},
  {"text1": "Satna, Madhya Pradesh", "text2": "Gupta Enterprises, 1st Floor, Gopal Complex, Holy Church, Rewa Road, Near IIFL Gold Loan, Navrang Park Colony, Satna, Madhya Pradesh-485001"},
  {"text1": "Morena, Madhya Pradesh", "text2": "LN Mobiles, 1st Floor, Ganpat Plaza, Chhoti Bajariya, Near Railway Station, Morena, Madhya Pradesh-476001"},
  {"text1": "Ashoknagar, Madhya Pradesh", "text2": "Rahul Electronics, Mahatma Bada Road,Tayde Colony AshokNagar pin - 473331"},
  {"text1": "Sagar, Madhya Pradesh", "text2": "Shri Hari Telecom, In front of PC Care, Near HDFC Bank, 1st Floor, Parkota Ward, Sagar, Madhya Pradesh-470002"},
  {"text1": "Shajapur, Madhya Pradesh", "text2": "Hitech Mobiles, Opp. Navrang Opticle, Near by Post Office, Nai Sadak, Shajapur, Madhya Pradesh-465001"},
  {"text1": "Bina, Madhya Pradesh", "text2": "Deepak Communication, D.K. Complex, 1st Floor, Station Road, Bina, Madhya Pradesh-470113"},
  {"text1": "Guna, Madhya Pradesh", "text2": "M.S.Electronics & Services, 1st Floor, Mobile Solution, Near My Phone store, Mathur Colony, Guna, Madhya Pradesh-473001"},
  {"text1": "Chhindwara, Madhya Pradesh", "text2": "Bunty Electronics, B2, Stadium Complex, Mlb Road, Chhindwara, M.P - 480001"},
  {"text1": "Bhind, Madhya Pradesh", "text2": "Amit Communication, 1st Floor, Agrawal Market, Near By Surya Ges Agency, Bhind, Madhya Pradesh-477001"},
  {"text1": "Khandwa, Madhya Pradesh", "text2": "Om Shanti Care Center, Pakiza Market, Beside National Motors, Hariganj, Khandwa, Madhya Pradesh-450001"},
  {"text1": "Ujjain, Madhya Pradesh", "text2": "The Best Service, Ground Floor, 18, Sunshine Tower Madhav Club Road, Teen Batti Chouraha, Freegunj, Ujjain, Madhya Pradesh-456010"},
  {"text1": "Gwalior, Madhya Pradesh", "text2": "Ahuja Mobile, In front of Danikbhaskar Press, Bhaskar Lane Jayendraganj, Lashkar, Gwalior, Madhya Pradesh-474001"},
  {"text1": "Sehore, Madhya Pradesh", "text2": "Ramraj Telecom, Near Canara Bank, New Bus Stand Sehore, Madhya Pradesh-466001"},
  {"text1": "Hoshangabad, Madhya Pradesh", "text2": "Jain Tele Communication, Shop No. 9-10, Red Cross Complex, Gandhi Chowk, Hoshangabad (M.P.) 461001"},
  {"text1": "Khargone, Madhya Pradesh", "text2": "Zenith Emporium, Radha Vallabh Market, Jawahaar Nagar, Khargone, Madhya Pradesh-451001"},
  {"text1": "Dhar, Madhya Pradesh", "text2": "Dhaneshwari Communication, Shop No 1, Khedapati Marg, Opp. Sehta Hospital Patidar Square, Dhar, Madhya Pradesh-454001"},
  {"text1": "Shahdol, Madhya Pradesh", "text2": "KGN Enterprises, Shop No 48, Bagat Singh Complex, Near Government Hospitel Shahdol Madhya Pradesh, 484001"},
  {"text1": "Rewa, Madhya Pradesh", "text2": "KANIKA ENTERPRISES, Shop Number 1, First Floor, In Front Justice Court Rewa MP 486001"},
  {"text1": "Morena, Madhya Pradesh", "text2": "Nishant Mobile Plaza, Hakim Dairy Wali Gali Mahadev Naka Near Railway Station Road Morena"},
  {"text1": "Bhopal, Madhya Pradesh", "text2": "Techmate Enterprises, Mezzanine Floor, Plot No 147,Zone-1, MP Nagar, Above Central Bank Of India - 462011"},
  {"text1": "Datia, Madhya Pradesh", "text2": "Mehreen Mobile Solution, Laxmi Talkies Market Datia, Madhya Pradesh, 475661"},
  {"text1": "Indore, Madhya Pradesh", "text2": "Ajay Electronics, Mz-114 Yashwant Plaza Near Railway Station Indore Mp 452001,"},
  {"text1": "Shahdol, Madhya Pradesh", "text2": "Kgn Enterprises, Shop No 48, Bagat Singh Complex, Near Government Hospitel Shahdol Madhya Pradesh, 484001"},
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

export default function Flex() {
  return (
    <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
      {borderTData.map((item, index) => (
        <BorderT key={index} {...item} />
      ))}
    </div>
  );
}
