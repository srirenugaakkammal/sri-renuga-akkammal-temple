/* =====================================================================
   Data.js  -  ALL editable temple content lives here.
   Yearly update: only change poojaisData (dates / names) below.
   Loaded only on pages that need it (index, Poojai, Aboutus, Gallary).
   ===================================================================== */

/* ---------- Poojai schedule (index.html + Poojai.html) ---------- */
const poojaisData = [
  {
    titleEn: "Periya Kumbidu Poojai",
    titleTa: "பெரிய கும்பிடு பூஜை",
    date: "2027-01-15",
    dateTa: "தை 01",
    dayEn: "Friday",
    dayTa: "வெள்ளிக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "Pothu Poojai",
    urumaiyalargalTa: "பொது பூஜை",
  },
  {
    titleEn: "Thai Pournami",
    titleTa: "தை பௌர்ணமி",
    date: "2027-01-21",
    dateTa: "தை 07",
    dayEn: "Thursday",
    dayTa: "வியாழக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "R.Veerappanaicker, M.Sivakumar, A.Mohan",
    urumaiyalargalTa: "ஆர்.வீரப்பநாயக்கர், எம்.சிவகுமார், ஏ.மோகன்",
  },
  {
    titleEn: "Masi Pournami",
    titleTa: "மாசி பௌர்ணமி",
    date: "2027-02-19",
    dateTa: "மாசி 17",
    dayEn: "Friday",
    dayTa: "வெள்ளிக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "K.Selvaraj, L.Perumalraj, L.Senthil",
    urumaiyalargalTa: "கே.செல்வராஜ், எல்.பெருமாள்ராஜ், எல்.செந்தில்",
  },
  {
    titleEn: "Panguni Pournami",
    titleTa: "பங்குனி பௌர்ணமி",
    date: "2027-03-21",
    dateTa: "பங்குனி 07",
    dayEn: "Sunday",
    dayTa: "ஞாயிற்றுக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "M.Govindraj, Sivalingam, L.Thirumoorty",
    urumaiyalargalTa: "எம்.கோவிந்தராஜ், சிவலிங்கம், எல்.திருமூர்த்தி",
  },
  {
    titleEn: "Chithirai Pournami",
    titleTa: "சித்திரை பௌர்ணமி",
    date: "2027-04-19",
    dateTa: "சித்திரை 06",
    dayEn: "Monday",
    dayTa: "திங்கட்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "Pothu Pournami",
    urumaiyalargalTa: "பொது பௌர்ணமி",
  },
  {
    titleEn: "Vaikasi Pournami",
    titleTa: "வைகாசி பௌர்ணமி",
    date: "2027-05-19",
    dateTa: "வைகாசி 05",
    dayEn: "Wednesday",
    dayTa: "புதன்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "V.Lingappan, P.Ramasamy",
    urumaiyalargalTa: "வி.லிங்கப்பன், பி.ராமசாமி",
  },
  {
    titleEn: "Aani Pournami",
    titleTa: "ஆனி பௌர்ணமி",
    date: "2027-06-17",
    dateTa: "ஆனி 03",
    dayEn: "Thursday",
    dayTa: "வியாழக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "R.Perumalsamy, S.Kasthuri, S.Kalikuruchi",
    urumaiyalargalTa: "ஆர்.பெருமாள்சாமி, எஸ்.கஸ்தூரி, எஸ்.காளிகுறிச்சி",
  },
  {
    titleEn: "Aadi Pournami",
    titleTa: "ஆடி பௌர்ணமி",
    date: "2027-07-17",
    dateTa: "ஆடி 01",
    dayEn: "Saturday",
    dayTa: "சனிக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "R.Balagurusamy, V.Muthukumar, R.Ramasamy",
    urumaiyalargalTa: "ஆர்.பாலகுருசாமி, வி.முத்துக்குமார், ஆர்.ராமசாமி",
  },
  {
    titleEn: "Aadi Pournami",
    titleTa: "ஆடி பௌர்ணமி",
    date: "2027-08-16",
    dateTa: "ஆடி 31",
    dayEn: "Monday",
    dayTa: "திங்கட்கிழமை",
    time: "7.00 PM",
    isNote: true,
    urumaiyalargal:
      "There are two full moons in the month of Aadi; which of these is the intended full moon has not been determined.",
    urumaiyalargalTa:
      "ஆடியில் இரண்டு பௌர்ணமிகள் வருவதால், இந்த பௌர்ணமி பூஜை குறித்த முடிவு இன்னும் செய்யப்படவில்லை.",
  },
  {
    titleEn: "Avani Pournami",
    titleTa: "ஆவணி பௌர்ணமி",
    date: "2027-09-14",
    dateTa: "ஆவணி 29",
    dayEn: "Tuesday",
    dayTa: "செவ்வாய்க்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "V.Muthusamy, V.Balsammy, V.Krishnasamy",
    urumaiyalargalTa: "வி.முத்துசாமி, வி.பால்சாமி, வி.கிருஷ்ணசாமி",
  },
  {
    titleEn: "Purattasi 3rd Saturday Poojai",
    titleTa: "புரட்டாசி 3ம் சனிக்கிழமை பூஜை",
    date: "2027-10-02",
    dateTa: "புரட்டாசி 15",
    dayEn: "Saturday",
    dayTa: "சனிக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "Pothu Poojai",
    urumaiyalargalTa: "பொது பூஜை",
  },
  {
    titleEn: "Purattasi Pournami",
    titleTa: "புரட்டாசி பௌர்ணமி",
    date: "2027-10-14",
    dateTa: "புரட்டாசி 26",
    dayEn: "Thursday",
    dayTa: "வியாழக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "V.Veerakumar(Oor Naicker), R.Senthilkumar, K.Manoharan",
    urumaiyalargalTa:
      "வி.வீரகுமார்(ஊர் நாயக்கர்), ஆர்.செந்தில்குமார், கே.மனோகரன்",
  },
  {
    titleEn: "Aippasi Pournami",
    titleTa: "ஐப்பசி பௌர்ணமி",
    date: "2027-11-12",
    dateTa: "ஐப்பசி 26",
    dayEn: "Friday",
    dayTa: "வெள்ளிக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "K.P.Dhanushkodi, P.Kannain, L. Selvaraj",
    urumaiyalargalTa: "கே.பி.தனுஷ்கோடி, பி.கண்ணைன், எல்.செல்வராஜ்",
  },
  {
    titleEn: "Karthigai Pournami",
    titleTa: "கார்த்திகை பௌர்ணமி",
    date: "2027-12-12",
    dateTa: "கார்த்திகை 25",
    dayEn: "Sunday",
    dayTa: "ஞாயிற்றுக்கிழமை",
    time: "7.00 PM",
    urumaiyalargal: "V.Thrirumoorthy, V.Veerappanaicker, M.Sivakumar, A.Mohan",
    urumaiyalargalTa:
      "வி.திருமூர்த்தி, வி.வீரப்பநாயக்கர், எம்.சிவகுமார், ஏ.மோகன்",
  },
];

/* ---------- About page ---------- */
const templeHistoryData = [
  {
    titleEn: "Early Years & Past Divisions",
    titleTa: "தொடக்க காலமும் உள்ளூர் பிரிவினையும்",
    paragraphsEn: [
      "Sri Renuga Akkammal Temple, located in Kondamanayakkanpatti, has a history spanning many years. However, due to local disputes, the village was divided into two groups. As a result, regular poojas and major religious celebrations, such as the Periya Kumbidu festival, were not conducted properly at the temple.",
      "This situation continued for many years. Due to the internal disputes, the temple lacked proper administration, and regular poojas were not performed. Consequently, the temple building gradually began to deteriorate. The electrical lights were damaged and stopped functioning properly.",
    ],
    paragraphsTa: [
      "கொண்டமநாயக்கன்பட்டியில் அமைந்துள்ள ஸ்ரீ ரேணுகா அக்கம்மாள் திருக்கோவில் தோன்றி பல ஆண்டுகள் ஆகிவிட்டன. இருப்பினும், உள்ளூர் பிரச்சினைகள் காரணமாக ஊர் இரண்டு பிரிவுகளாகப் பிரிந்து இருந்தது. இதன் காரணமாகக் கோவிலில் முறையான பூஜைகளும், பெரிய கும்பிடு போன்ற விழாக்களும் நடைபெறாமல் இருந்தன.",
      "இந்த நிலை பல ஆண்டுகளாகத் தொடர்ந்து வந்தது. உள்ளூர் பிரச்சினைகளால் கோவிலுக்குச் சரியான நிர்வாகம் இல்லாததுடன், முறையான பூஜைகளும் நடைபெறவில்லை. இதனால் கோவில் கட்டிடமும் படிப்படியாகப் பழுதடையத் தொடங்கியது. மின்விளக்குகள் சேதமடைந்து, அவை சரியாக எரியாத நிலையும் ஏற்பட்டது.",
    ],
  },
  {
    titleEn: "Village Unity and Temple Renovation – 2023",
    titleTa: "ஊர் ஒற்றுமையும் கோவில் புனரமைப்பும் – 2023",
    paragraphsEn: [
      "Under these circumstances, in 2023, a decision was made to bring together the two groups that had been separated within the village. Following this decision, several rounds of discussion meetings were conducted. Although some of the initial meetings ended unsuccessfully, continued efforts eventually led to a successful outcome.",
      "As a result, the village, which had remained divided for many years, was united once again.",
      "Following this, discussions were held regarding the demolition of the old temple and the construction of a new temple at the same location. During the meeting, a unanimous decision was taken to construct a new temple.",
      "Necessary arrangements and initiatives were undertaken. The old temple was demolished, and the foundation stone ceremony (Balakkal) for the new temple was performed on 9 June 2023 at the same location. Subsequently, the construction of the new temple commenced.",
    ],
    paragraphsTa: [
      "இத்தகைய சூழ்நிலையில், கடந்த 2023ஆம் ஆண்டு ஊரில் பிரிந்திருந்த இரண்டு பிரிவினரையும் ஒன்றிணைக்க முடிவு செய்யப்பட்டது. இதனைத் தொடர்ந்து பல கட்டங்களாகப் பேச்சுவார்த்தைக் கூட்டங்கள் நடைபெற்றன. ஆரம்பத்தில் நடைபெற்ற சில கூட்டங்கள் தோல்வியில் முடிந்தாலும், அடுத்தடுத்த முயற்சிகளின் மூலம் நடைபெற்ற பேச்சுவார்த்தைக் கூட்டம் வெற்றியடைந்தது.",
      "இதன் விளைவாக, பல ஆண்டுகளாகப் பிரிந்திருந்த ஊர் மீண்டும் ஒன்றிணைந்தது.",
      "அதனைத் தொடர்ந்து, பழைய கோவிலை இடித்துவிட்டு அதே இடத்தில் புதிய கோவிலைக் கட்டுவது குறித்து ஆலோசனைக் கூட்டங்கள் நடைபெற்றன. அக்கூட்டத்தில் கோவிலைப் புதிதாகக் கட்டுவது என ஒருமனதாக முடிவு எடுக்கப்பட்டது.",
      "அதற்கான முன்னெடுப்புகள் மேற்கொள்ளப்பட்டு, பழைய கோவில் இடிக்கப்பட்டு, அதே இடத்தில் கடந்த 2023ஆம் ஆண்டு ஜூன் மாதம் 9ஆம் தேதி பாலக்கால் போடப்பட்டது. அதனைத் தொடர்ந்து புதிய கோவில் கட்டுமானப் பணிகள் தொடங்கி நடைபெற்றன.",
    ],
  },
  {
    titleEn: "Launch of the WhatsApp Group – 2024",
    titleTa: "வாட்ஸ்அப் குழு தொடக்கம் – 2024",
    paragraphsEn: [
      "With the objective of improving temple administration and promoting the overall development of the temple, a dedicated WhatsApp Group was created for the temple on 15 January 2024.",
      "Through this group, temple-related information, pooja details, and invitations are shared with everyone. The WhatsApp Group continues to function actively and successfully to this day.",
    ],
    paragraphsTa: [
      "கோவில் நிர்வாகப் பணிகளையும், கோவில் வளர்ச்சியையும் மேலும் சிறப்பாகக் கொண்டு செல்லும் நோக்கில், 2024ஆம் ஆண்டு ஜனவரி மாதம் 15ஆம் தேதி கோவிலுக்கெனத் தனியாக வாட்ஸ்அப் குழு (WhatsApp Group) தொடங்கப்பட்டது.",
      "இந்தக் குழுவின் மூலம் கோவில் தொடர்பான தகவல்கள், பூஜை விவரங்கள் மற்றும் அழைப்புகள் ஆகியவை அனைவருக்கும் பகிரப்பட்டு வருகின்றன. இன்றுவரை இந்த வாட்ஸ்அப் குழு சிறப்பாகவும் தொடர்ந்து செயல்பட்டு வருகிறது.",
    ],
  },
  {
    titleEn: "Temple Construction Progress",
    titleTa: "கோவில் கட்டுமானப் பணிகள்",
    paragraphsEn: [
      "The construction of the new temple continued steadily, and approximately 30% of the work was completed by January 2024. Following this progress, it was decided to perform the Nilavu ceremony, which was conducted at the temple on 29 January 2024.",
      "Construction activities continued thereafter. By July 2024, approximately 80% of the temple construction work had been completed.",
      "Following this, a decision was made to finalise the dates for the Kumbabhishekam ceremony. Accordingly, it was decided to conduct Ganapathi Homam on 26 August 2024 and the Kumbabhishekam celebrations on 14 and 15 September 2024.",
      "Extensive arrangements were made for the Kumbabhishekam celebrations. Various preparations, including the printing of invitation cards and the preparation of special bags for the event, were carried out successfully.",
    ],
    paragraphsTa: [
      "புதிய கோவில் கட்டுமானப் பணிகள் தொடர்ந்து நடைபெற்று வந்த நிலையில், 2024ஆம் ஆண்டு ஜனவரி மாதத்தில் சுமார் 30 சதவீதப் பணிகள் நிறைவடைந்தன. இதனைத் தொடர்ந்து நிலைவு வைக்க முடிவு செய்யப்பட்டு, 29.01.2024 அன்று கோவிலில் நிலைவு வைக்கப்பட்டது.",
      "அதன்பிறகும் கட்டுமானப் பணிகள் தொடர்ந்து நடைபெற்று வந்தன. 2024ஆம் ஆண்டு ஜூலை மாதத்தில் கோவில் கட்டுமானப் பணிகள் சுமார் 80 சதவீதம் நிறைவடைந்தன.",
      "இதனைத் தொடர்ந்து கும்பாபிஷேக விழாவிற்கான தேதியை நிர்ணயிக்க முடிவு செய்யப்பட்டது. அதன்படி, ஆகஸ்ட் 26, 2024 அன்று கணபதி ஹோமமும், செப்டம்பர் 14 மற்றும் 15, 2024 ஆகிய தேதிகளில் கும்பாபிஷேக விழாவும் நடத்த முடிவு செய்யப்பட்டது.",
      "கும்பாபிஷேக விழாவிற்கான ஏற்பாடுகள் தீவிரமாக மேற்கொள்ளப்பட்டன. அழைப்பிதழ்கள் அச்சிடுதல், விழாவிற்கான பைகள் தயாரித்தல் உள்ளிட்ட பல்வேறு பணிகள் சிறப்பாக நடைபெற்றன.",
    ],
  },
  {
    titleEn: "Kumbabhishekam Ceremony – 2024",
    titleTa: "கும்பாபிஷேக விழா – 2024",
    paragraphsEn: [
      "Ganapathi Homam was successfully performed on 26 August 2024. On the same day, invitations for the temple's Kumbabhishekam ceremony were distributed to all families.",
      "Following this, the Kumbabhishekam ceremonies of Sri Renuga Akkammal Temple and Sri Ezhumalaiyan Temple, along with the Palaru Pooja, were grandly and successfully conducted on 14 and 15 September 2024.",
    ],
    paragraphsTa: [
      "2024ஆம் ஆண்டு ஆகஸ்ட் மாதம் 26ஆம் தேதி கணபதி ஹோமம் சிறப்பாக நடைபெற்றது. அன்றைய தினம் கோவில் கும்பாபிஷேக விழாவிற்கான அழைப்பிதழ்கள் அனைத்து குடும்பங்களுக்கும் வழங்கப்பட்டன.",
      "அதனைத் தொடர்ந்து, 2024ஆம் ஆண்டு செப்டம்பர் மாதம் 14 மற்றும் 15 ஆகிய தேதிகளில் ஸ்ரீ ரேணுகா அக்கம்மாள் மற்றும் ஸ்ரீ ஏழுமலையான் திருக்கோவில்களின் கும்பாபிஷேக விழாவும், பாலாற்று பூஜையும் மிகப் பிரமாண்டமாகவும் சிறப்பாகவும் நடைபெற்றன.",
    ],
  },
  {
    titleEn: "48-Day Mandala Pooja & Continuation of Regular Worship",
    titleTa: "48 நாள் மண்டல பூஜை & தொடர்ந்து நடைபெறும் வழிபாடுகள்",
    paragraphsEn: [
      "Following the Kumbabhishekam, special poojas were conducted continuously for 48 days without missing a single day. The final day, marking the completion of the 48-day Mandala Pooja, was successfully celebrated on 2 November 2024. On this occasion, the dates for the monthly Pournami Poojas were divided and allocated to individual families.",
      "Following the completion of the 48-day Mandala Pooja, monthly Pournami Poojas have continued without interruption for the past two years and are still being conducted regularly. In addition to this, the Periya Kumbidu Pooja, celebrated on the first day of the Tamil month of Thai, and the special pooja conducted on the third Saturday of the Tamil month of Purattasi are also being celebrated regularly every year.",
      "Thus, all religious activities and worship at the temple continue successfully with the unity, participation, and cooperation of the villagers.",
    ],
    paragraphsTa: [
      "கும்பாபிஷேகத்தைத் தொடர்ந்து, ஒரு நாள் கூட இடைவெளியின்றி தொடர்ந்து 48 நாட்கள் சிறப்புப் பூஜைகள் நடைபெற்றன. இறுதி நாளான 48வது நாள் பூஜை 2024ஆம் ஆண்டு நவம்பர் மாதம் 2ஆம் தேதி சிறப்பாக நடைபெற்றது. அன்றைய தினம் அனைத்து பௌர்ணமி பூஜைகளுக்கான நாட்களும் பிரிக்கப்பட்டு, ஒவ்வொரு குடும்பத்திற்கும் ஒதுக்கீடு செய்யப்பட்டன.",
      "48 நாள் பூஜைகள் நிறைவடைந்ததைத் தொடர்ந்து, கடந்த இரண்டு ஆண்டுகளாக இன்றுவரை எந்தவித இடைவெளியுமின்றி ஒவ்வொரு மாதமும் பௌர்ணமி பூஜைகள் தொடர்ந்து நடைபெற்று வருகின்றன. இதுமட்டுமின்றி, ஒவ்வொரு ஆண்டும் தை மாதம் முதல் நாள் நடைபெறும் பெரிய கும்பிடு பூஜையும், புரட்டாசி மாதம் மூன்றாம் சனிக்கிழமை நடைபெறும் சிறப்புப் பூஜையும் தொடர்ந்து சிறப்பாகக் கொண்டாடப்பட்டு வருகின்றன.",
      "இவ்வாறு கோவிலில் அனைத்து வழிபாடுகளும் ஊர் மக்களின் ஒற்றுமையுடனும் ஒத்துழைப்புடனும் தொடர்ந்து நடைபெற்று வருகின்றன.",
    ],
  },
  {
    titleEn: "2027 Calendar",
    titleTa: "2027ஆம் ஆண்டு நாள்காட்டி",
    paragraphsEn: [
      "With the aim of sharing temple-related information with everyone and helping devotees stay informed about upcoming poojas and celebrations in advance, it has been decided to print and release a monthly calendar for the year 2027.",
    ],
    paragraphsTa: [
      "கோவில் தொடர்பான தகவல்களை அனைவரிடமும் கொண்டு சேர்க்கும் வகையிலும், பூஜைகள் மற்றும் விழாக்களை அனைவரும் முன்கூட்டியே அறிந்துகொள்ளும் வகையிலும், 2027ஆம் ஆண்டிற்கான மாதாந்திர நாள்காட்டி (Monthly Calendar) அச்சிட்டு வெளியிட முடிவு செய்யப்பட்டுள்ளது.",
    ],
  },
  {
    titleEn: "Dedicated Temple Website – 2026",
    titleTa: "கோவிலுக்கெனத் தனி இணையதளம் – 2026",
    paragraphsEn: [
      "With the vision of taking information about our Sri Renuga Akkammal Temple to People of our Kulam, it was decided to develop a dedicated website exclusively for the temple. Accordingly, the new temple website is officially launched on 2 December 2026. The website will feature the temple's history, important temple-related information, pooja details, monthly Pournami Pooja schedules, festivals, photographs, announcements, and other important updates.",
    ],
    paragraphsTa: [
      "நமது ஸ்ரீ ரேணுகா அக்கம்மாள் திருக்கோவிலைப் பற்றிய தகவல்கள் நமது குல மக்கள் அனைவரும் தெரிந்து கொள்ள வேண்டும் என்ற நோக்கில், கோவிலுக்கெனத் தனியாக ஓர் இணையதளம் (Website) உருவாக்க முடிவு செய்யப்பட்டது. அதன்படி, 2026ஆம் ஆண்டு டிசம்பர் மாதம் 2ஆம் தேதி கோவிலுக்கான புதிய இணையதளம் தொடங்கப்பட்டது. இந்த இணையதளத்தில் கோவிலின் வரலாறு, கோவில் தொடர்பான முக்கியத் தகவல்கள், பூஜை விவரங்கள், மாதாந்திர பௌர்ணமி பூஜை நாட்கள், விழாக்கள், புகைப்படங்கள் மற்றும் அறிவிப்புகள் உள்ளிட்ட அனைத்து விவரங்களும் இடம்பெற உள்ளன.",
    ],
  },
  {
    titleEn: "The Triumph of Unity – The Continuation of Divine Worship",
    titleTa: "ஒற்றுமையின் வெற்றி – தொடரும் இறை வழிபாடு",
    paragraphsEn: [
      "In the past, a common perception existed about Kondamanayakkanpatti. It was often said that temple worship in the village could never be conducted with unity and that even if worship activities were started, they would not continue for more than a month or two. Furthermore, some people believed that even if temple construction began, it would not continue for long and that regular worship would eventually come to an end.",
      "However, overcoming all such opinions and expectations, the villagers have demonstrated the power of unity, cooperation, and faith in God. Today, regular poojas are being conducted continuously without any disputes or interruptions. The fact that a village that remained divided for many years has come together, constructed a new temple, successfully conducted the Kumbabhishekam, completed the 48-day Mandala Pooja, and continued monthly Pournami Poojas ever since is a remarkable achievement.",
      "In Kondamanayakkanpatti, where people once believed that worship could never be conducted with unity, the continued performance of poojas without any disputes has brought happiness and pride to everyone. A temple built through unity, worship sustained through devotion, and a tradition preserved through the cooperation of the villagers – this is the true speciality of our Sri Renuga Akkammal Temple.",
    ],
    paragraphsTa: [
      "கொண்டமநாயக்கன்பட்டியைப் பற்றி முன்பு ஒரு கருத்து நிலவி வந்தது. அதாவது, இந்த ஊரில் கோவில் வழிபாடுகள் ஒற்றுமையாக நடைபெறாது என்றும், அப்படியே வழிபாடுகள் தொடங்கினாலும் அதிகபட்சம் ஓரிரு மாதங்களுக்குக் கூடத் தொடர்ந்து நடைபெறாது என்றும் கூறப்பட்டு வந்தது. அதுமட்டுமின்றி, கோவில் கட்டுமானப் பணிகள் தொடங்கினாலும் அவை நீண்ட காலம் நீடிக்காது என்றும், தொடர்ந்து வழிபாடுகள் நடைபெறாது என்றும் சிலர் கருத்து தெரிவித்து வந்தனர்.",
      "ஆனால், இத்தகைய கருத்துகள் அனைத்தையும் முறியடித்து, ஊர் மக்களின் ஒற்றுமை, ஒத்துழைப்பு மற்றும் இறை நம்பிக்கையின் மூலம் இன்று எந்தவிதப் பிரச்சினைகளுமின்றி தொடர்ந்து பூஜைகள் நடைபெற்று வருகின்றன. பல ஆண்டுகளாகப் பிரிந்து இருந்த ஊர் ஒன்றிணைந்து, புதிய கோவில் கட்டப்பட்டு, கும்பாபிஷேகம் சிறப்பாக நடத்தப்பட்டு, 48 நாள் மண்டல பூஜைகள் நிறைவு செய்யப்பட்டு, அதன்பிறகும் மாதந்தோறும் பௌர்ணமி பூஜைகள் தொடர்ந்து நடைபெற்று வருவது மிகப்பெரிய சாதனையாகும்.",
      "ஒருகாலத்தில் ஒற்றுமையாக வழிபாடுகள் நடைபெறாது என்று பேசப்பட்ட கொண்டமநாயக்கன்பட்டியில், இன்று எவ்விதப் பிரச்சினைகளுமின்றி தொடர்ந்து பூஜைகள் நடைபெற்று வருவது அனைவரிடமும் மகிழ்ச்சியையும் பெருமையையும் ஏற்படுத்தியுள்ளது. ஒற்றுமையால் உருவான கோவில், இறை நம்பிக்கையால் தொடர்ந்து நடைபெறும் வழிபாடு, ஊர் மக்களின் ஒத்துழைப்பால் நிலைத்து நிற்கும் பாரம்பரியம் – இதுவே நமது ஸ்ரீ ரேணுகா அக்கம்மாள் திருக்கோவிலின் சிறப்பாகும்.",
    ],
  },
];

const templeFamiliesList = [
  {
    en: "V.Veerakumar(Oor Naicker) Family",
    ta: "வி.வீரகுமார் (ஊர் நாயக்கர்) குடும்பம்",
  },
  { en: "R.Perumalsamy Family", ta: "ஆர்.பெருமாள்சாமி குடும்பம்" },
  { en: "S.Kasthuri Family", ta: "எஸ்.கஸ்தூரி குடும்பம்" },
  { en: "S.Kalikuruchi Family", ta: "எஸ்.காளிகுறிச்சி குடும்பம்" },
  { en: "K.P.Dhanushkodi Family", ta: "கே.பி.தனுஷ்கோடி குடும்பம்" },
  { en: "P.Kannain Family", ta: "பி.கண்ணைன் குடும்பம்" },
  { en: "R.Senthil Kumar Family", ta: "ஆர்.செந்தில்குமார் குடும்பம்" },
  { en: "R.Balagurusamy Family", ta: "ஆர்.பாலகுருசாமி குடும்பம்" },
  { en: "V.Thrirumoorthy Family", ta: "வி.திருமூர்த்தி குடும்பம்" },
  { en: "V.Muthukumar Family", ta: "வி.முத்துக்குமார் குடும்பம்" },
  { en: "M.Sivakumar Family", ta: "எம்.சிவகுமார் குடும்பம்" },
  { en: "R.Veerappanaicker Family", ta: "ஆர்.வீரப்பநாயக்கர் குடும்பம்" },
  { en: "A.Mohan Family", ta: "ஏ.மோகன் குடும்பம்" },
  { en: "R.Ramasamy Family", ta: "ஆர்.ராமசாமி குடும்பம்" },
  { en: "V.Muthusamy Family", ta: "வி.முத்துசாமி குடும்பம்" },
  { en: "V.Balsammy Family", ta: "வி.பால்சாமி குடும்பம்" },
  { en: "V.Krishnasamy Family", ta: "வி.கிருஷ்ணசாமி குடும்பம்" },
  { en: "V.Lingappan Family", ta: "வி.லிங்கப்பன் குடும்பம்" },
  { en: "P.Ramasamy Family", ta: "பி.ராமசாமி குடும்பம்" },
  { en: "L.Selvaraj Family", ta: "எல்.செல்வராஜ் குடும்பம்" },
  { en: "K.Manoharan Family", ta: "கே.மனோகரன் குடும்பம்" },
  { en: "M.Sivalingam Family", ta: "எம்.சிவலிங்கம் குடும்பம்" },
  { en: "L.Thirumoorty Family", ta: "எல்.திருமூர்த்தி குடும்பம்" },
  { en: "M.Govindraj Family", ta: "எம்.கோவிந்தராஜ் குடும்பம்" },
  { en: "S.Dhandapani Family", ta: "எஸ்.தண்டபாணி குடும்பம்" },
  { en: "Deivasigamani Family", ta: "தெய்வசிகாமணி குடும்பம்" },
  { en: "K.Perumal Family", ta: "கே.பெருமாள் குடும்பம்" },
  { en: "K.Selvaraj Family", ta: "கே.செல்வராஜ் குடும்பம்" },
  { en: "L.Perumalraj Family", ta: "எல்.பெருமாள்ராஜ் குடும்பம்" },
  { en: "L.Senthil Family", ta: "எல்.செந்தில் குடும்பம்" },
];

const otherVillageFamiliesList = [
  { en: "P.Ramachandran Family", ta: "பி.ராமச்சந்திரன் குடும்பம்" },
  { en: "C.Balraj Family", ta: "சி.பால்ராஜ் குடும்பம்" },
  { en: "R.Ellappan Family", ta: "ஆர்.எல்லப்பன் குடும்பம்" },
  { en: "E Ramuthai Family", ta: "இ.ராமுத்தாய் குடும்பம்" },
  { en: "P.Rangasamy Family", ta: "பி.ரங்கசாமி குடும்பம்" },
  { en: "A.Veeramani Family", ta: "எ.வீரமணி குடும்பம்" },
  { en: "V.Naraindu Family", ta: "வி.நாராயண்டு குடும்பம்" },
  { en: "V.Muthusamy Family", ta: "வி.முத்துசாமி குடும்பம்" },
];

/* ---------- Gallery (alt text is used for screen readers) ---------- */
const GALLERY_PHOTOS = [
  { src: "gallary/Sri Renuga Akkammal Image.png", alt: "Sri Renuga Akkammal deity", category: "temple" },
  { src: "gallary/Sri Renuga Akkammal Temple Day View.jpeg", alt: "Sri Renuga Akkammal Temple in daylight", category: "temple" },
  { src: "gallary/Sri Renuga Akkammal Temple Night View.png", alt: "Sri Renuga Akkammal Temple at night", category: "temple" },
  { src: "gallary/Sri Renuga Akkammal Logo.png", alt: "Sri Renuga Akkammal Temple logo", category: "temple" },
  { src: "gallary/Kondamanayakkanpatti Name Board.png", alt: "Kondamanayakkanpatti village name board", category: "place" },
  { src: "gallary/image 1.jpg", alt: "Poojai photo 1", category: "poojai" },
  { src: "gallary/image 2.jpg", alt: "Poojai photo 2", category: "poojai" },
  { src: "gallary/image 3.jpg", alt: "Poojai photo 3", category: "poojai" },
  { src: "gallary/image 4.jpg", alt: "Poojai photo 4", category: "poojai" },
  { src: "gallary/Sri Renuga Akkammal Kovil Banner.jpg", alt: "Kumbabhishekam banner", category: "kumbabhishekam" }
];
