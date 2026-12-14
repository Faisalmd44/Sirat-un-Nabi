export const BOOKS = [
  {
    id: "seerah",
    title: "Ar-Raheeq Al-Makhtum",
    arabicTitle: "الرحيق المختوم",
    subtitle: "The Sealed Nectar",
    author: "Safi-ur-Rahman Al-Mubarakpuri",
    authorUrdu: "مولانا صفی الرحمن مبارکپوری",
    tagline: "First Prize Winner - World Muslim League",
    description: "An authoritative, comprehensive biographical account of the life and noble character of Prophet Muhammad ﷺ.",
    coverGradient: "from-[#801416] via-[#4d0b0d] to-[#260506]",
    coverTag: "SEERAH",
    readingLanguages: [
      { code: "en", label: "English", dir: "ltr" },
      { code: "ur", label: "اردو", dir: "rtl" },
      { code: "roman", label: "Roman Urdu", dir: "ltr" }
    ],
    audioLanguages: [
      { code: "en", label: "English Audio" },
      { code: "ur", label: "Urdu Audio" }
    ],
    chapters: [
      {
        id: 1,
        title: "Location and Tribes of the Arabians",
        titleUrdu: "عربستان کا جغرافیائی محل وقوع اور قبائل",
        titleRoman: "Arab Ka Jughrafiyai Mahel-e-Wuqoo Aur Qabail",
        duration: "26:07",
        audioUrl: {
          en: "https://archive.org/download/seerah-based-on-the-sealed-nectar-by-muhammad-al-bizry/Seerah%20-%20Episode%2001%20-%20The%20Story%20of%20Haajar%20%26%20Ismaeel.mp3",
          ur: "https://cdn.jsdelivr.net/gh/Faisalmd44/Sirat-un-Nabi@main/chapters/ur/1.mp3" // Local path example: "/audio/seerah/ur/01.mp3"
        },
        text: {
          en: [
            "The Arabian Peninsula is bounded in the west by the Red Sea and the Sinai Peninsula, in the east by the Arabian Gulf, in the south by the Arabian Sea, and in the north by old Syria and parts of Iraq.",
            "Its natural boundaries and strategic location made it a formidable natural fortress. It protected the inner desert from external invaders and preserved the innate virtues, independence, and pride of the Arab people.",
            "Genealogically, historians divide the Arab tribes into three distinct branches: Perished Arabs (Al-Arab Al-Ba'idah), Pure Arabs (Al-Arab Al-Aribah from Qahtan), and Arabized Arabs (Al-Arab Al-Musta'ribah descended from Prophet Ismail)."
          ],
          ur: [
            "جزیرہ نمائے عرب مغرب میں بحیرہ قلزم (بحر احمر) اور صحرائے سینا، مشرق میں خلیج عربی، جنوب میں بحر ہند (بحر عرب) اور شمال میں بلاد شام اور عراق کے کچھ حصوں سے گھرا ہوا ہے۔",
            "اس کے قدرتی حدود اور مخصوص جغرافیائی محل وقوع نے اسے ایک محفوظ قلعہ بنا دیا تھا۔ اس کی بدولت صحرا کے باشندے بیرونی حملہ آوروں سے محفوظ رہے اور ان کی فطری آزادی، عزت نفس اور اخلاق سلامت رہے۔",
            "تاریخ دانوں نے عرب کے قبائل کو تین بڑے طبقات میں تقسیم کیا ہے: عرب بائدہ (وہ قدیم قبائل جو مٹ گئے)، عرب عاربہ (قحطان کی نسل کے اصل عرب)، اور عرب مستعربہ (حضرت اسماعیل علیہ السلام کی نسل سے پیدا ہونے والے عرب)۔"
          ],
          roman: [
            "Jazira-e-Numa-e-Arab (Arabian Peninsula) maghrib mein Red Sea aur Sahra-e-Sina, mashriq mein Arabian Gulf, junoob mein Arabian Sea, aur shumaal mein Purane Shaam aur Iraq ke kuch hisson se ghira hua hai.",
            "Iske qudrati hudood aur makhsoos jugrafiyai muqaam ne ise ek qudrati qila bana diya tha. Iski wajah se sehra ke bashinde bairooni hamla-awaron se mehfooz rahe aur unki azaadi aur ghairat salamat rahi.",
            "Tareekhdaan Arab ke qabail ko teen hisson mein taqseem karte hain: Arab-e-Baa'ida (woh qadeem qabile jo fana ho gaye), Arab-e-Aariba (Qahtan ki nasl ke asal Arab), aur Arab-e-Musta'riba (Hazrat Ismail Alaihis Salam ki aulaad)."
          ]
        }
      },
      {
        id: 2,
        title: "Religious and Social Conditions Before Islam",
        titleUrdu: "اسلام سے پہلے کے مذہبی اور سماجی حالات",
        titleRoman: "Islam Se Pehle Ke Mazhabi Aur Samaji Halaat",
        duration: "27:59",
        audioUrl: {
          en: "https://archive.org/download/seerah-based-on-the-sealed-nectar-by-muhammad-al-bizry/Seerah%20-%20Episode%2003%20-%20The%20Prophet%27s%20full%20name%20%26%20The%20Religious%20Background%20of%20Arabia.mp3",
          ur: "https://cdn.jsdelivr.net/gh/Faisalmd44/Sirat-un-Nabi@main/chapters/ur/2.mp3"
        },
        text: {
          en: [
            "When the message of Prophet Ibrahim and Ismail faded over time, idolatry was introduced into the Arabian Peninsula by Amr bin Luhay Al-Khuza'i, who brought idols like Hubal from Syria and placed them around the Holy Ka'bah.",
            "Eventually, every tribe adopted a dedicated idol. Hubal was placed on top of the Ka'bah, while Lat in Taif, Uzza in Nakhlah, and Manat in Qudaid became major objects of worship.",
            "Morally and socially, the society was gripped by ignorance (Jahiliyyah). Female infanticide was practiced out of fear of shame and poverty, tribal feuds lasted generations over trivial matters, and wine and gambling were pervasive.",
            "Yet despite this severe degradation, the Arabs preserved noble traits such as exceptional hospitality, unwavering loyalty to oaths, chivalry, and an unmatched eloquence in language."
          ],
          ur: [
            "جب وقت گزرنے کے ساتھ ساتھ حضرت ابراہیم اور حضرت اسماعیل علیہما السلام کی توحید کی تعلیمات مدہم پڑ گئیں، تو عمرو بن لحی الخزاعی نے شام سے ہبل جیسے بت لا کر جزیرہ نما عرب میں بت پرستی کی بنیاد رکھی۔",
            "رفتہ رفتہ ہر قبیلے نے اپنا مخصوص بت منتخب کر لیا۔ ہبل کو بیت اللہ کے اوپر نصب کیا گیا، طائف میں لات، نخلہ میں عزیٰ، اور قدید میں منات کی پوجا ہونے لگی۔",
            "اخلاقی اور سماجی لحاظ سے معاشرہ جاہلیت کے اندھیروں میں ڈوبا ہوا تھا۔ غربت اور عار کے خوف سے نو مولود بچیوں کو زندہ دفن کر دیا جاتا تھا، معمولی باتوں پر قبائلی جنگیں نسل در نسل چلتیں، اور شراب و جوا عام تھا۔",
            "لیکن اس گہری تاریکی کے باوجود، عربوں کے اندر بے مثال مہمان نوازی، ایفائے عہد کی پاسداری، شجاعت اور فصاحت و بلاغت جیسی اعلیٰ صفات بھی موجود تھیں۔"
          ],
          roman: [
            "Jab waqt guzarne ke sath Hazrat Ibrahim aur Hazrat Ismail Alaihimas Salam ki tauheed ki taleemat maddham pad gayin, toh Amr bin Luhay Al-Khuza'i ne Shaam se Hubal jaise butt laa kar Arab mein butt-parasti ki buniyaad daali.",
            "Rafta rafta har qabile ne apna alag butt bana liya. Hubal ko Ka'ba ke upar rakha gaya, jabki Taif mein Laat, Nakhlah mein Uzza, aur Qudaid mein Manaat ki pooja hone lagi.",
            "Ikhlaqi aur samaji aitbaar se muashra Jahiliyyat ke andheron mein dooba hua tha. Ghurbat aur sharm ke darr se nanhi bachiyon ko zinda dafn kar diya jata tha, mamooli baaton par barson tak qabaili jangein chaltin, aur sharaab o jua aam tha.",
            "Magar is gehri tareeki ke bawajood, Arabon ke andar be-misaal mehmaan-nawazi, waada nibhana, bahaduri aur zabardast fasahat o balaghat jaisi aala khubiyan bhi maujood theen."
          ]
        }
      },
      {
        id: 3,
        title: "Lineage and the Blessed Birth of Muhammad ﷺ",
        titleUrdu: "نسب مبارک اور ولادت با سعادت",
        titleRoman: "Nasab Mubarak Aur Wiladat-e-Ba-Sa'adat",
        duration: "23:45",
        audioUrl: {
          en: "https://archive.org/download/seerah-based-on-the-sealed-nectar-by-muhammad-al-bizry/Seerah%20-%20Episode%2005%20-%20The%20Prophet%27s%20Birth%20%26%20His%20Names.mp3",
          ur: "https://cdn.jsdelivr.net/gh/Faisalmd44/Sirat-un-Nabi@main/chapters/ur/3.mp3"
        },
        text: {
          en: [
            "The lineage of the Prophet Muhammad ﷺ ascends directly to Prophet Ismail, son of Prophet Ibrahim. He is Muhammad, son of Abdullah, son of Abdul-Muttalib, son of Hashim, son of Abd Manaf, of the noble Quraysh tribe.",
            "His father, Abdullah, passed away in Yathrib (Madinah) before the Prophet was born, leaving his mother Aminah bint Wahb widowed and expectant.",
            "Prophet Muhammad ﷺ was born in the Year of the Elephant on Monday, the 12th of Rabi' al-Awwal (April 20, 571 CE) in the quarters of Banu Hashim in Makkah.",
            "His grandfather Abdul-Muttalib celebrated his birth with profound joy, carried the newborn baby inside the Ka'bah, praised Allah in gratitude, and named him Muhammad (The Praised One)—a unique name among the Arabs at the time."
          ],
          ur: [
            "نبی کریم ﷺ کا نسب مبارک سیدنا اسماعیل بن ابراہیم علیہما السلام تک پہنچتا ہے۔ آپ ﷺ محمد بن عبد اللہ بن عبد المطلب بن ہاشم بن عبد مناف ہیں، جن کا تعلق قریش کے سب سے معزز قبیلے سے تھا۔",
            "آپ ﷺ کی ولادت باسعادت سے قبل ہی آپ کے والد ماجد حضرت عبد اللہ یثرب (مدینہ منورہ) میں وفات پا گئے تھے، اور آپ کی والدہ ماجدہ حضرت آمنہ بنت وہب حالت حمل میں بیوہ ہو گئیں۔",
            "آپ ﷺ کی ولادت عام الفیل (ہاتھیوں والے سال) میں 12 ربیع الاول بروز پیر بمطابق 20 اپریل 571ء کو مکہ مکرمہ میں بنو ہاشم کے محلے میں ہوئی۔",
            "آپ ﷺ کے دادا عبد المطلب نے ولادت کی خبر سن کر انتہائی خوشی کا اظہار کیا، نوزائیدہ بچے کو کعبہ کے اندر لے جا کر اللہ کا شکر ادا کیا، اور آپ کا نام 'محمد' (جس کی کثرت سے تعریف کی جائے) رکھا جو اس وقت عربوں میں بالکل منفرد نام تھا۔"
          ],
          roman: [
            "Nabi Kareem ﷺ ka nasab mubarak direct Sayyidna Ismail bin Ibrahim Alaihimas Salam tak pahunchta hai. Aap ﷺ Muhammad bin Abdullah bin Abdul-Muttalib bin Hashim bin Abd Manaf hain, jinka talluq Quraish ke sabse muazzaz khandan se tha.",
            "Aap ﷺ ki wiladat se pehle hi aapke walid-e-mohtaram Hazrat Abdullah Yathrib (Madina) mein wafat pa gaye the, aur aapki walida Hazrat Aminah bint Wahb bewa reh gayin.",
            "Nabi-e-Pak ﷺ ki wiladat Aam-ul-Feel (Hathi wale saal) mein 12 Rabi-ul-Awwal, Peer ke din (20 April 571 CE) ko Makkah ke mohalla Banu Hashim mein hui.",
            "Aapke dada Abdul-Muttalib ne is khabar ko sunte hi be-inteha khushi manayi, bache ko Ka'ba ke andar le jaakar Allah ka shukr ada kiya aur unka naam 'Muhammad' (jinki khoob tareef ki gayi ho) rakha."
          ]
        }
      }
    ]
  }
];
