const borderTData = [
  {"text1": "Noida, Uttar Pradesh", "text2": "Shubham Telecom, Shop No G-15 Basoya Complex Naya Bans Sec-15 Noida-201301 Near Syndicate Bank"},
  {"text1": "Ghaziabad, Uttar Pradesh", "text2": "White Rose Infotech, Mohan Plaza,Ghookna More,Metro Pillar No-538,Ghaziabad,201003"},
  {"text1": "Banda, Uttar Pradesh", "text2": "Nisha Communication, Kanji House, Babulal Chauraha, Banda, Uttar Pradesh-210001"},
  {"text1": "Barabanki, Uttar Pradesh", "text2": "Aysha Electronics, 1st Floor, Rasheed Enclave Nagar, Palika Road, Mughal Darbar, Shop No-5, Barabanki, Uttar Pradesh-225001"},
  {"text1": "Mahoba, Uttar Pradesh", "text2": "Maa Vashnavi Traders, Ram Katha Marg, Sharma Market, Mohaba, Uttar Pradesh-210427"},
  {"text1": "Orai, Uttar Pradesh", "text2": "Aradhya Enterprises, Chand Plaza, Raj Marg, Jalaun, Orai, Uttar Pradesh-285001"},
  {"text1": "Gonda, Uttar Pradesh", "text2": "Mobile Solution, Front of Nooramal Mandir, Station Road, PO-Bargaon, Gonda, Uttar Pradesh-271002"},
  {"text1": "Kanpur, Uttar Pradesh", "text2": "Anaya Enterprises, 13/90 Govind Nagar Near By Amrit Taza Brade Kanpur-208006, Kanpur"},
  {"text1": "Fatehpur, Uttar Pradesh", "text2": "CARE AND CURE, Ground Floor, Jwalaganj, Peeranpur, Fatehpur, Uttar Pradesh 212601"},
  {"text1": "Gorakhpur, Uttar Pradesh", "text2": "Mgs Telecom, Kunal Plaza 1st Floor Khowa Mandi Gali GolGhar Gorakhpur Nr National Hospital 273001"},
  {"text1": "Varanasi, Uttar Pradesh", "text2": "Radiance Technology, S. 6/A-22, 26, 28, 29, 30, 31, 32,, FAHAD COMPLEX, MIYANA MAHAL, SIKRAUL,Police Line Chauraha, OERDERLY BAZAR, Varanasi, Uttar Pradesh, 221002"},
  {"text1": "Prayagraj, Uttar Pradesh", "text2": "GoodLuck Enterprises, 31/27, Chandpur Salori, Allahabad, Uttar Pradesh - 211004"},
  {"text1": "Aligarah, Uttar Pradesh", "text2": "Maa Mobile World, 2/158 Balaji Plaza,Upper Anant Baker ,Niranjan Puri,Ramghat Road Aligarh-202001"},
  {"text1": "Saharanpur, Uttar Pradesh", "text2": "Vaishnavi Enterprises, Shop no LGF 28C, Parsvnath Plaza, Court Rd, Mission Compound, Saharanpur, Uttar Pradesh 247001"},
  {"text1": "Lucknow, Uttar Pradesh", "text2": "Z A Mobiles, Z A Mobiles Gf-4 Leela Mansion, Nawal Kishore Road, Hazratganj, Lucknow-226001."},
  {"text1": "Bareilly, Uttar Pradesh", "text2": "MULTICARE SOLUTION, C-64 2ND FLOOR BUTLER PLAZA BAREILLY - 243001"},
  {"text1": "Agra, Uttar Pradesh", "text2": "Smart Service Point, Shop No.5, Delhi Gate, Haripartwat Near Yadav Dabha, Agra-282002"},
  {"text1": "Bareilly, Uttar Pradesh", "text2": "RT ENTERPRISES, 148 Circuit House Behind Axis Bank Bareilly 243001"},
  {"text1": "Mathura, Uttar Pradesh", "text2": "ANJANA ENTERPRISES, Shop 307 ,Second Floor , Aparna Tower , Infornt Of Vikash Bajar ,Mathura"},
  {"text1": "Bijnor, Uttar Pradesh", "text2": "NICE ENTERPRISES, MOH. CHAHShRIN B24, NEAR JANI CHOWK, BIJNOR-246701"},
  {"text1": "Deoria, Uttar Pradesh", "text2": "R.K.Computer, R.K.COMPUTER Railway Station Road, Near Meat Market Deoria Pin No. 274001"},
  {"text1": "Gorakhpur, Uttar Pradesh", "text2": "SN Computers, Puspanjali Complex, 2nd Floor, Shahi Market, Gorakhpur - 273001"},
  {"text1": "Prayagraj, Uttar Pradesh", "text2": "Vidya Enterprises, Shop No 5, Second Floor, Shri Ganpati Tower, Civil Lines, Prayagraj - 211001 Landmark - Near Hotstuff Crossing, Opposite To WP Arena Mall (Tata Starbucks Coffee), Above Oppo Mobile Service Center"},
  {"text1": "Shahjahanpur, Uttar Pradesh", "text2": "Shri Shivaya Electronics, House No.77 Aadrsh Nager Colony Baduzai Peshawari Near Ahamd Ulla Shah Junior High School Shahjahanpur.pin Code.242001"},
  {"text1": "Maharajganj, Uttar Pradesh", "text2": "Dipti Enterprises, Civil Lines Ward No 21 Near Dr.rashmi Hospital Maharajganj 273303"},
  {"text1": "Azamagarh, Uttar Pradesh", "text2": "Anokhi Enterprises, Kartalpur Tiraha Kaptanganj Road Azamgarh"},
  {"text1": "Agra, Uttar Pradesh", "text2": "Sharda Enterprises, S 5, Second Floor, Kailash Plaza, Shah Market, Agra-282001"},
  {"text1": "Kasganj, Uttar Pradesh", "text2": "Ajeet Traders, Amanpur Road Chandi Chauraha Kasganj, Uttar Pradesh 207123"},
  {"text1": "Chandausi, Uttar Pradesh", "text2": "SHRI RAM ENTERPRISES, Jarai Tiraha Near Tahir Gas Agency Budaun Raod"},
  {"text1": "KushiNagar, Uttar Pradesh", "text2": "AKSA ENTERPRISES, Kathkuiyan Road, Vir Abdula Hamid Nagar, Near Airlet Tower, Padrauna, District- Kushinagar, U.P. Pin Code-274304"},
  {"text1": "Meerut, Uttar Pradesh", "text2": "S.S Infotech, Shop No 220 Kaveri Complex,P L Sharma Road , Meerut-250002"},
  {"text1": "Unnao, Uttar Pradesh", "text2": "Qingson Tech, B, 272/8, Avas Vikas Colony Unnao Pin 209801"},
  {"text1": "Baskhari, Uttar Pradesh", "text2": "Suraj Communication, Tanda Road Opposite Maurya Battery Service Baskhari, Ambedkar Nagar Pin Code. - 224129"},
  {"text1": "Etawah, Uttar Pradesh", "text2": "FL - Vijay Telecom, 134 Sabitganj, Etawah, Uttar Pradesh Pin -206001"},
  {"text1": "Mirzapur, Uttar Pradesh", "text2": "ABHI ENTERPRISES, CHANDRADEEPA JANGI ROADE MIRZAPUR UP, 231001"},
  {"text1": "Madhoganj, Uttar Pradesh", "text2": "Rakesh Communication, Madhoganj Chauraha Malamma Road Near Tiwari Petrol Pump, Madhoganj, Hardoi-221302"},
  {"text1": "Raebareli, Uttar Pradesh", "text2": "D.K.Y. ENTERPRISES, Dhamsiray Ka Purawa Ratapur Raebareli ,229001"},
  {"text1": "Ghazipur, Uttar Pradesh", "text2": "PUBLIC POINT CENTER, LAVA CARE NEW AAMGHAT COLONY GANDHI PARK GHAZIPUR-233001"},
  {"text1": "Jhansi, Uttar Pradesh", "text2": "M/s Anand Gift & Mobile Center, Shop No.118,1st Floor KB Mall,Near Bus Stand,Talpura Road,Jhansi-284001"},
  {"text1": "Sultanpur, Uttar Pradesh", "text2": "Mobile Care, Daryapur Teraha Near Dana Bank Sultanpur 228001"},
  {"text1": "Pilibhit, Uttar Pradesh", "text2": "Singh Service Point, Near Holi Chauraha Gangotri Jalpilibhit ( Up West )"},
  {"text1": "Mujaffarnagar, Uttar Pradesh", "text2": "M/S Shree Sai Maintenance, 1St ,203/67- Town Hall Road Muzaffarnagar , Uttar Pradesh Pin- 251001"},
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

export default function Flex5() {
  return (
    <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
      {borderTData.map((item, index) => (
        <BorderT key={index} {...item} />
      ))}
    </div>
  );
}
