const borderTData = [
  {"text1": "Solapur, Maharashtra", "text2": "Prajakta Electronics, Shop No. 7&8, 2nd Floor, Shubhray Tower, Opp. Shalimar Talkies, Datta Chowk, Near Kelkar Hospital, Solapur, Maharashtra-413001"},
  {"text1": "Mumbai, Maharashtra", "text2": "Aayush Mobile, Office No.2/A, Plot-167/262, 1st Floor, Navyug Nivas, Above Canara Bank, Lamington Road, Opp. Minerva Cinema, Grant Road East, Mumbai, Maharashtra-400007"},
  {"text1": "Palghar, Maharashtra", "text2": "Aaradhya Telecom, Shop No.19/21, 1st Floor, Yashwant Plaza, Navapur Nakaopp-Post Office, Boisar West, Palghar, Maharashtra-401501"},
  {"text1": "Baramati, Maharashtra", "text2": "Pinnacle Services, Behind Bus Stand, Beside Kate Hospital, Samarth Nagar, Baramati, Maharashtra 413102"},
  {"text1": "Nagpur, Maharashtra", "text2": "A S Communication, Shop No - 8 & 9, 1st Floor, Janki Complex, Netaji Fule Market, Sitabuldi, Nagpur - 440012(Maharashtra)"},
  {"text1": "Pune, Maharashtra", "text2": "B.M.Gadget Services Pvt.Ltd, Ground Floor, Meenal Arcade,Next To Samudra Hotel, Nal Stop,Off Karve Road , Pune, Maharashtra-411004"},
  {"text1": "Dhule, Maharashtra", "text2": "Hrishiyog Mobiles, Kulswamini Pl. No. 13(A) Donday Colony, Behind Aadarsha School, Dattamandir, Deopur, Dhule-424002"},
  {"text1": "Beed, Maharashtra", "text2": "Bright Support, D-24, Sidhivinayak Complex, opp. Sarda Capital, Beed, Maharashtra 431122"},
  {"text1": "Akola, Maharashtra", "text2": "Unique Sales and Services, 26-D, Tilak Rd, opp. Sanmitra Urban Bank, Malipura, Akola, Maharashtra 444006"},
  {"text1": "WADSA, Maharashtra", "text2": "Jay Ambe Mobile House, behind vikas kapda bazar, Wadsa, Gujari area, Desaiganj, Maharashtra 441207"},
  {"text1": "Nashik, Maharashtra", "text2": "Exclusive Cellular Services, BL 08,09,10, Thakker Bazar, Below MNS Office, Trimbak Road, New CBS , Nashik-422002"},
  {"text1": "Virar, Maharashtra", "text2": "Mobile Master, Shop No. 201, 2Nd Floor, Padmibai Tower, Opp. Railway Sub Way, Manvel Pada Road, Virar ? East, 401 305 Shop No. 201, 2Nd Floor, Padmibai Tower, Opp. R"},
  {"text1": "Mumbai, Maharashtra", "text2": "Cell Care Point, Shop No, 122, 1St Floor, Pearl Plaza, Building Beside Mcdonald Opp Andheri Station Andheri West Mumbai, Maharashtra-400058"},
  {"text1": "Mumbai, Maharashtra", "text2": "Aayush Mobile - Mumbai, 2A,1ST FLOOR,PLOT 167/262,A,NAVYUG NIWAS DR.DADASAHEB BHADKAMKAR MARG,MINERWA CINEMA,GRANT ROAD MUMBAI-400007"},
  {"text1": "Pune, Maharashtra", "text2": "Ved Enterprises, C-31, C Wing, 1st Floor, Shreenath Plaza, Dnyaneshwar Paduka Chowk, FC Road, Shivaji Nagar, Pune Maharashtra IN 411005"},
  {"text1": "Ulhsanagar, Maharashtra", "text2": "5 Star Home Appliances Services, Shop No 02,Parvati Apt,Rukhmani Nagar,Near Krishna Marriage Hall, Ulhasnagar"},
  {"text1": "Akola, Maharashtra", "text2": "Planet Mobile, Shop No-26, Ground Floor, Triveneshwar Complex, Tilak Road, Akola 444001"},
  {"text1": "Nanded, Maharashtra", "text2": "Bhagwat Electronics, Sai Baba School Ahale, Jawal Hanumagad, Nanded - 431602 (Maharashtra)"},
  {"text1": "Amravati, Maharashtra", "text2": "The Mobile ICU, 11, Vinod State Bank Coloney, Near Police Ground, Camp, Amravati 444602 Maharastra"},
  {"text1": "Nashik, Maharashtra", "text2": "High Gadget Services, Office No.3,First Floor,Shriram Sankul,Opp.Hotel�Panchavati,Vakilwadi, M.G.Road,�Nashik ,422001,Maharashtra"},
  {"text1": "Chandrapur, Maharashtra", "text2": "Aparna Electronics And Services, Behind Bhagyashree Ghee Bhandar , Gol Bazar Bazar Ward , Chandrapur , Maharashtra - 442402"},
  {"text1": "Mumbai, Maharashtra", "text2": "Mobile Care Services, Office No.306,3rd Floor, Sangvi Square Mall, Near HDFC Bank, MG Road, Ghatkopar West- 400086"},
  {"text1": "Sangli, Maharashtra", "text2": "Kplus Communication, Khan Bhag, 1405K, Near Udgaonkar Hospital, ST Stand Road, Sangli, Maharashtra ,416416"},
  {"text1": "Satara, Maharashtra", "text2": "A R ENTERPRISES, SHOP NO.2 GULMOHOR CPMPLEX RADHIKA ROAD SATARA-415002"},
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

export default function Flex4() {
  return (
    <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
      {borderTData.map((item, index) => (
        <BorderT key={index} {...item} />
      ))}
    </div>
  );
}
