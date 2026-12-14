const borderTData = [
  {"text1": "Supaul, Bihar", "text2": "Moon Star, Hussain Chowk Thana Road Near Raymond Showroom Supaul-852131"},
  {"text1": "Bihar Sharif, Bihar", "text2": "Mobile Zone, Mobile zone, vandana cenema road, near kalwati place sbi atm, Baradari, Bihar Sharif, Bihar 803101"},
  {"text1": "Muzaffarpur, Bihar", "text2": "S S R Services, Sami Complex,1St Floor,Near Chamber Of Commerce, Jawaharlal Road-842001"},
  {"text1": "Motihari, Bihar", "text2": "Smart Care, Super Complex Zilla School Motihari 845401"},
  {"text1": "Saran, Bihar", "text2": "M/S SINGH TELECOM, Hasnu Market 1st Floor Near ICICI Bank G.T Road Sasaram 821115 Ph 7717777921, Bihar, Saran"},
  {"text1": "Khagaria, Bihar", "text2": "Aditya Service Centre, Mukhia Ji Market Station Road Khagaria Bihar , 851204, Bihar, Khagaria"},
  {"text1": "Patna, Bihar", "text2": "Ambika Telecom, Ground Floor Shop No-10 Saket Plaza In Front-Federal Bank Jamal Road Patna, Bihar, Patna"},
  {"text1": "Biharsharif, Bihar", "text2": "Ambika Telecom, 1ft Floor, Near Post Office, Najo Mall, Opp - Kesariya Colthes, Kamruddinganj, Bihar Sharif, 803101,Bihar Sharif,803101, Bihar, Biharsharif"},
  {"text1": "Munger, Bihar", "text2": "A.K.Enterprises, Near Shitla Mandir Chowk, Nimtalla Road,Munger Bihar , 811201, Bihar, Munger"},
  {"text1": "Gaya, Bihar", "text2": "Hindustan Service, 1St Floor, Adarsh Market Near Prem Talkies Shaheed Road Gaya Biharpind-823001 , Bihar, Gaya"},
  {"text1": "Samastipur, Bihar", "text2": "Swaraj Electronics, Shop No. 20, Kailash Complex Station Road, Near H. P Ghose Petrol Pumo, Samastipur, Bihar Pin-848101 Ph-8873359773 Mail-rajsrivastava82@gmail.com, Bihar, Samastipur"},
  {"text1": "Bettiah, Bihar", "text2": "Pratap Communication, Pratap Communication Opp St Tressa School, Bettiah-845438, Bihar, Bettiah"},
  {"text1": "Hajipur, Bihar", "text2": "Shanvi Communication, New Market Cinema Road,Yadav Chowk,Hajipur 844101 , Bihar, Hajipur"},
  {"text1": "Bhagalpur, Bihar", "text2": "M S Communication, Jabbarchak Chowk , Tatarpur Road, Near Gandhi Shanti Partishthan, Bhagalpur - 812001, Bihar, Bhagalpur"},
  {"text1": "Ara, Bihar", "text2": "Sri Shiv Communication, In Front Of Circuit House, Pakri, Ara, Bhojpur, Bihar, 802301, India Ph-8271489111, Bihar, Ara"},
  {"text1": "Purnea, Bihar", "text2": "Silicon Computer Services, Silicon Computer ServicesÂ  Sharma Complex Chirwani Road Near Jio Digital Bhtta Bazar Purnea Pin-854301 , Bihar, Purnea"},
  {"text1": "Chapra, Bihar", "text2": "Bharat It Solutions, Mateshwari Complex Salempur Shilpi Phokra Chapra Saran Pin. 841301 Ph.7004392722 , Bihar, Chapra"},
  {"text1": "Sitamarhi, Bihar", "text2": "Nav Durga Telecom, NEAR-ASIRWAD HOTEL DR .PREM PUSH LOHIYA KOAT BAZAR WAD NO-15 DIST -SITAMARHI (BIHAR) PIN COAD-843302, Bihar, Sitamarhi"},
  {"text1": "Sitamarhi, Bihar", "text2": "SHREE GANESH ENTERPRISES, KOTBAZAR BYPASS ROAD,NEAR AMBEDKAR CHOWK,SITAMARHI,BIHAR(843302)"},
  {"text1": "Muzaffarpur, Bihar", "text2": "Service Hub, Harisabha Chauk , Near Jawahar Cinema Amgola Muzaffarpur Pin-842001 Ph-8252866667 , Bihar, Muzaffarpur"},
  {"text1": "Darbhanga, Bihar", "text2": "MOBILE WORLD, OPP- INFRONT OF INDIAN OIL PETROL PUMP, MIRZAPUR CHOWK , DARBHANGA 846004 , Bihar, Darbhanga"},
  {"text1": "SHEIKHPURA, Bihar", "text2": "SHRISTI ENTERPRISES, NEAR BUS STAND GIRIHINDA STATION ROAD SHEIKHPURA Pin 811105 Ph-9473072361, Bihar, SHEIKHPURA"},
  {"text1": "Siwan, Bihar", "text2": "GALAXY ENTERPRISES, SHANTI NAGAR DAV MOR SIWAN NEAR RAJENDRA STADIUM SIWAN PIN COD- 841226 , Bihar, Siwan"},
  {"text1": "Araria, Bihar", "text2": "SHREE GANESH ENTERPRISES, BHAGAT BULDING 1ST FLOOR ADB CHOWK ARARIA BIHAR-854311"},
  {"text1": "Banka, Bihar", "text2": "Dev Services, Thana Road, Bounsi,Banka-813104"},
  {"text1": "Katihar, Bihar", "text2": "Subham Telecom, Gateway Plaza, Basant Takees Lane, Shahid Chowk,Katihar-854105"},
  {"text1": "Begusarai, Bihar", "text2": "Pooja Enterprises, 1St Floor Today Market Kachahari Chowk Begusarai Pin 851101 Ph 9709782694"},
  {"text1": "Jehanabad, Bihar", "text2": "IT Care, Infront Of Railway Station, Near IDBI Bank. Untta Station Jehanabad, Bihar - 804417"},
  {"text1": "Bhabhua, Bihar", "text2": "Cooling Point, Near St. Lorentz English School Bhabua Hawai Adda Road Pin 821101 Ph 9097944107"},
  {"text1": "Madhubani, Bihar", "text2": "Mahi Enterprises, Nayak Shoping Complex ,suvidha Bazar , 1st Floor Near BSNL Office Ward No 18, Madhubani , Bihar"},
  {"text1": "Buxar, Bihar", "text2": "Apsara Enterprises, Apsara Hotel , Near Buxar Railway Station , Station Road , Buxar. Pin-802101 Ph-7870368100"},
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

export default function Flex3() {
  return (
    <div className="flex flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
      {borderTData.map((item, index) => (
        <BorderT key={index} {...item} />
      ))}
    </div>
  );
}
