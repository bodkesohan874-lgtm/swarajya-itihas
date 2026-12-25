window.chaptersData = window.chaptersData || [];

const batch1 = [
  {
    id: "ch01",
    num: "01",
    en: {
      eyebrow: "Chapter 01 • Background",
      title: "Maharashtra Before Shivaji",
      lead: "The age of Chhatrapati Shivaji Maharaj was shaped by centuries of political turmoil, foreign sultanates, and the resilience of ordinary Marathi people waiting for just self-rule.",
      html: `
        <p class="dropcap">Before the rise of Chhatrapati Shivaji Maharaj in the seventeenth century, Maharashtra was not a unified or independent nation. For over three hundred years following the fall of the Yadavas of Devagiri, the region had been ruled by rival sultanates—primarily the <strong>Nizamshahi of Ahmadnagar</strong> in the north-west and the <strong>Adilshahi of Bijapur</strong> in the south. To the far north lay the expanding <strong>Mughal Empire</strong> under Delhi, while along the western Konkan coast, foreign maritime powers such as the <strong>Portuguese</strong> (Goa), the <strong>Siddis</strong> (Janjira), and European traders were steadily tightening their grip.</p>
        <h2>1. The Condition of the Common People</h2>
        <p>The constant wars between these rival powers turned fertile villages into battlefields. Armies marched through standing crops, looted granaries, and demanded heavy taxes regardless of whether the rains had failed or succeeded. Ordinary farmers, artisans, and village labourers lived in constant fear and poverty. Even when a region experienced drought or famine, relief rarely reached the common ryot.</p>
        <div class="fact-strip"><strong>Historical Reality</strong>Most local Maratha chiefs (Deshmukhs and Watandars) were brave warriors, but they spent their energy fighting each other to protect their hereditary estates (watans) rather than uniting for the freedom of the land.</div>
        <h2>2. Why Swaraj Was Needed</h2>
        <p>Because the rulers of Bijapur and Ahmadnagar stayed far away from the Deccan villages, real power on the ground fell into the hands of feudal lords and revenue collectors who cared little for justice. There was no common flag, no fair court for the poor, and no respect for local culture or language. Maharashtra desperately needed a visionary leader who could turn scattered warriors into a disciplined army and bring dignity, security, and justice to the common people.</p>
        <blockquote class="pull-quote">“A people divided by personal feuds invite foreign chains; a people united by justice build Swaraj.”</blockquote>
      `
    },
    mr: {
      eyebrow: "धडा ०१ • पार्श्वभूमी",
      title: "शिवजन्मापूर्वीचा महाराष्ट्र",
      lead: "छत्रपती शिवाजी महाराजांच्या उदयापूर्वीचा महाराष्ट्र परकीय सुलतानांच्या संघर्षात, दुष्काळात आणि सरदारांच्या आपापसांतील भांडणांत होरपळत होता.",
      html: `
        <p class="dropcap">सतरावे शतक सुरू झाले तेव्हा महाराष्ट्र स्वतंत्र किंवा एकसंध नव्हता. देवगिरीच्या यादवांच्या पतनानंतर सुमारे तीनशे वर्षे या भूमीवर वेगवेगळ्या परकीय सत्तांची राजवट होती. प्रामुख्याने अहमदनगरची <strong>निजामशाही</strong> आणि विजापूरची <strong>आदिलशाही</strong> या दोन सुलतानांमध्ये महाराष्ट्राचा बराचसा भाग विभागला गेला होता. उत्तरेकडे दिल्लीचे बलाढ्य <strong>मुघल साम्राज्य</strong> होते, तर कोकणच्या समुद्रकिनाऱ्यावर <strong>पोर्तुगीज</strong> (गोवा), <strong>सिद्धी</strong> (जंजिरा) आणि युरोपियन व्यापारी आपली पकड मजबूत करत होते.</p>
        <h2>१. सामान्य रयतेची अवस्था</h2>
        <p>या सुलतानांच्या सततच्या लढायांमुळे महाराष्ट्रातील सुपीक गावे रणांगणे बनली होती. परकीय फौजा उभ्या पिकांतून जात, धान्य लुटून नेत आणि दुष्काळ असला तरी सक्तीने महसूल वसूल करत. शेतकरी, कारागीर आणि कष्टकरी जनता भीतीच्या व दारिद्र्याच्या छायेत जगत होती. सामान्य माणसाला न्याय मिळणे कठीण झाले होते.</p>
        <div class="fact-strip"><strong>ऐतिहासिक वास्तव</strong>महाराष्ट्रातील अनेक देशमुख व वतनदार शूर होते, पण ते एकत्र येण्याऐवजी आपल्या वतनांसाठी आपापसांतच भांडत असत.</div>
        <h2>२. स्वराज्याची गरज</h2>
        <p>विजापूर आणि अहमदनगरची सत्ता केंद्रे सामान्य गावांपासून दूर असल्यामुळे स्थानिक पातळीवर जुलूम वाढला होता. मराठी भाषा, संस्कृती आणि परंपरा यांना राजाश्रय उरला नव्हता. अशा अंधाऱ्या काळात विखुरलेल्या मराठी सरदारांना एकत्र आणणारा आणि रयतेला स्वाभिमान, सुरक्षा व न्याय देणारा एका थोर नेतृत्वाचा महाराष्ट्र आतुरतेने वाट पाहत होता.</p>
        <blockquote class="pull-quote">“आपापसांतील भांडणांमुळेच परकीय सत्तांना आपले राज्य मिळवता येते; न्याय आणि एकजुटीतूनच स्वराज्य उभे राहते.”</blockquote>
      `
    },
    quiz: [
      { en: { q: "Which two major Deccan sultanates ruled most of Maharashtra before Shivaji Maharaj?", opts: ["Nizamshahi & Adilshahi", "Cholas & Pandyas", "Mauryas & Guptas", "None"], ans: 0 }, mr: { q: "शिवजन्मापूर्वी महाराष्ट्रात कोणत्या दोन प्रमुख सत्ता होत्या?", opts: ["निजामशाही व आदिलशाही", "चोळ व पांड्य", "मौर्य व गुप्त", "यापैकी नाही"], ans: 0 } }
    ]
  },
  {
    id: "ch02",
    num: "02",
    en: {
      eyebrow: "Chapter 02 • Cultural Awakening",
      title: "Work of the Saints",
      lead: "Long before swords freed the land, the saints of Maharashtra freed the minds and hearts of the people from caste barriers, fear, and despair.",
      html: `
        <p class="dropcap">Before Chhatrapati Shivaji Maharaj built the political foundation of Hindavi Swaraj, a silent yet powerful social revolution swept across Maharashtra—the <strong>Bhakti Movement</strong> led by the Varkari and other saint-poets. From Sant Dnyaneshwar to Sant Tukaram and Samarth Ramdas, these saints spoke directly to the common people in their own language, <strong>Marathi</strong>, giving them self-respect, equality, and hope.</p>
        <h2>1. Pillars of the Awakening</h2>
        <ul>
          <li><strong>Sant Dnyaneshwar (13th century):</strong> Composed the <em>Dnyaneshwari</em> in Marathi so that the wisdom of the Bhagavad Gita reached farmers, artisans, and women rather than remaining locked in Sanskrit.</li>
          <li><strong>Sant Namdev:</strong> Spread the message of equality and devotion far beyond Maharashtra—even up to Punjab, where his compositions are honoured in the Guru Granth Sahib.</li>
          <li><strong>Sant Eknath:</strong> Practised compassion in daily life and fearlessly opposed untouchability and social arrogance.</li>
          <li><strong>Sant Tukaram:</strong> Through his fiery and direct <em>Abhangas</em>, he condemned hypocrisy, superstition, and injustice, empowering ordinary villagers to think fearlessly.</li>
          <li><strong>Samarth Ramdas:</strong> Encouraged physical strength, discipline, organization, and collective willpower through his works like <em>Dasbodh</em>.</li>
        </ul>
        <div class="fact-strip"><strong>Impact on Swaraj</strong>By uniting people across castes during pilgrimages like the Pandharpur Wari, the saints created a shared Marathi identity. This emotional unity made Shivaji Maharaj's call for Swaraj resonate instantly across Maharashtra.</div>
      `
    },
    mr: {
      eyebrow: "धडा ०२ • समाजप्रबोधन",
      title: "संतांची कामगिरी",
      lead: "तलवारीच्या आधी महाराष्ट्रातील संतांनी आपल्या अभंगांनी आणि कीर्तनांनी सामान्य माणसाचे मन भीती, निराशा आणि भेदाभेदातून मुक्त केले.",
      html: `
        <p class="dropcap">छत्रपती शिवाजी महाराजांनी हिंदवी स्वराज्याची राजकीय उभारणी करण्यापूर्वीच महाराष्ट्रात एका शांत पण अत्यंत प्रभावी सामाजिक क्रांतीची सुरुवात झाली होती—ती म्हणजे <strong>संतांची भक्ती चळवळ</strong>. संत ज्ञानेश्वरांपासून संत तुकाराम आणि समर्थ रामदासांपर्यंत सर्वच संतांनी सर्वसामान्य लोकांच्या <strong>मराठी भाषेत</strong> संवाद साधला आणि त्यांच्यात स्वाभिमान, समता व आत्मविश्वास निर्माण केला.</p>
        <h2>१. प्रमुख संत व त्यांचे कार्य</h2>
        <ul>
          <li><strong>संत ज्ञानेश्वर:</strong> संस्कृतमध्ये असलेले भगवद्गीतेचे ज्ञान <em>ज्ञानेश्वरी</em> च्या माध्यमातून सामान्य शेतकरी, कारागीर व स्त्रियांपर्यंत पोहोचवले.</li>
          <li><strong>संत नामदेव:</strong> महाराष्ट्राच्या पलीकडे पंजाबपर्यंत समतेचा व भक्तीचा संदेश नेला; त्यांचे अभंग आजही गुरु ग्रंथ साहिबमध्ये आहेत.</li>
          <li><strong>संत एकनाथ:</strong> दैनंदिन जीवनात दया, करुणा आणि समतेचा आदर्श घालून देत विषमतेला कडाडून विरोध केला.</li>
          <li><strong>संत तुकाराम:</strong> आपल्या परखड <em>अभंगांमधून</em> दंभ, अंधश्रद्धा आणि अन्यायावर प्रहार करून सामान्य माणसाला निर्भय बनवले.</li>
          <li><strong>समर्थ रामदास:</strong> <em>दासबोध</em> व श्लोकांमधून लोकांना संघटना, व्यायाम, शिस्त आणि बलोपासनेचा संदेश दिला.</li>
        </ul>
        <div class="fact-strip"><strong>स्वराज्यावरील परिणाम</strong>पंढरपूरच्या वारीसारख्या परंपरेतून संतांनी जातीपाती पलीकडची एकजूट निर्माण केली. याच मानसिक आणि सांस्कृतिक एकजुटीमुळे शिवरायांच्या स्वराज्याच्या हाकेला अवघ्या महाराष्ट्राने प्रतिसाद दिला.</div>
      `
    },
    quiz: [
      { en: { q: "Which saint composed the Dnyaneshwari in Marathi?", opts: ["Sant Tukaram", "Sant Dnyaneshwar", "Sant Eknath", "Samarth Ramdas"], ans: 1 }, mr: { q: "मराठी भाषेत 'ज्ञानेश्वरी' हा ग्रंथ कोणी लिहिला?", opts: ["संत तुकाराम", "संत ज्ञानेश्वर", "संत एकनाथ", "समर्थ रामदास"], ans: 1 } }
    ]
  },
  {
    id: "ch03",
    num: "03",
    en: {
      eyebrow: "Chapter 03 • Heritage",
      title: "Maratha Sardars — The Famous House of Bhosales",
      lead: "Before Swaraj became a reality, powerful Maratha families like the Bhosales of Verul and the Jadhavs of Sindkhed had already mastered warfare and administration.",
      html: `
        <p class="dropcap">During the sixteenth and seventeenth centuries, several brave Maratha noble families—such as the <strong>Bhosales of Verul</strong>, the <strong>Jadhavs of Sindkhed</strong>, the <strong>Nimbalkars of Phaltan</strong>, the <strong>Ghorpades of Mudhol</strong>, and the <strong>Moreys of Javali</strong>—held important military posts under the Deccan sultanates. Although they were renowned for personal courage, they often lacked a unified vision of independence.</p>
        <h2>1. Maloji Raje Bhosale & the Rise of the Family</h2>
        <p>The fortunes of the Bhosale house rose under <strong>Maloji Raje Bhosale</strong>, a devout and ambitious warrior of Verul (Ellora) near the famous Grishneshwar temple. Recognizing Maloji Raje's bravery and honesty, the Nizamshahi court granted him the jagir of Pune and Supe along with the charge of key forts. His son, <strong>Shahaji Raje</strong>, was married to <strong>Jijabai</strong>, the spirited daughter of the powerful Sardar Lakhujirao Jadhav of Sindkhed Raja.</p>
        <h2>2. Shahaji Raje's Vision</h2>
        <p>Shahaji Raje Bhosale proved his unmatched military genius in battles like <strong>Bhatawadi (1624)</strong>. Even after the fall of the Nizamshahi, he served with great honour in the Karnatak under the Adilshahi. Yet in his heart, Shahaji Raje always dreamt of an independent kingdom where Marathi people would rule themselves with honour. He chose Pune as the centre for this dream and sent Jijabai and young Shivaji there to lay the groundwork.</p>
      `
    },
    mr: {
      eyebrow: "धडा ०३ • घराण्याचा वारसा",
      title: "मराठा सरदार — भोसल्यांचे कर्तबगार घराणे",
      lead: "स्वराज्य स्थापनेपूर्वी वेरूळचे भोसले आणि सिंदखेडचे जाधव यांसारख्या कर्तबगार मराठा घराण्यांनी युद्धकला आणि राज्यकारभाराचा अनुभव कमावला होता.",
      html: `
        <p class="dropcap">सोळाव्या व सतराव्या शतकात महाराष्ट्रात <strong>वेरूळचे भोसले</strong>, <strong>सिंदखेडचे जाधव</strong>, <strong>फलटणचे निंबाळकर</strong>, <strong>मुधोळचे घोरपडे</strong> आणि <strong>जावळीचे मोरे</strong> अशी अनेक शूर मराठा घराणी होती. ही घराणी दख्खनच्या सुलतानांकडे मोठी लष्करी पदे सांभाळत होती; मात्र त्यांना स्वतःच्या स्वतंत्र राज्याची एकसंध कल्पना नव्हती.</p>
        <h2>१. मालोजीराजे भोसले यांचा उदय</h2>
        <p>वेरूळ येथील घृष्णेश्वर मंदिराच्या परिसरातील <strong>मालोजीराजे भोसले</strong> हे अत्यंत पराक्रमी व देवभक्त सरदार होते. त्यांच्या कर्तृत्वावर खूश होऊन निजामशहाने त्यांना पुणे व सुपे परगण्याची जहागिरी दिली. त्यांचा मुलगा <strong>शहाजीराजे</strong> यांचा विवाह सिंदखेडराजा येथील बलाढ्य सरदार लखुजीराव जाधव यांच्या कन्या <strong>जिजाबाई</strong> यांच्याशी झाला.</p>
        <h2>२. शहाजीराजांची दूरदृष्टी</h2>
        <p><strong>भातवडीच्या लढाईत (१६२४)</strong> शहाजीराजांनी आपले अद्वितीय रणकौशल्य सिद्ध केले. निजामशाहीचा अस्त झाल्यावरही ते कर्नाटकात आदिलशाहीचे प्रमुख सरदार बनले. परंतु त्यांच्या मनात नेहमीच स्वतंत्र मराठी राज्याचे स्वप्न होते. याच स्वप्नाची पायाभरणी करण्यासाठी त्यांनी जिजाबाई व बाल शिवरायांना पुण्याला पाठवले.</p>
      `
    },
    quiz: [
      { en: { q: "Where did the Bhosale family originally hail from?", opts: ["Sindkhed", "Verul (Ellora)", "Phaltan", "Javali"], ans: 1 }, mr: { q: "भोसले घराणे मूळचे कोणत्या गावचे होते?", opts: ["सिंदखेड", "वेरूळ", "फलटण", "जावळी"], ans: 1 } }
    ]
  },
  {
    id: "ch04",
    num: "04",
    en: {
      eyebrow: "Chapter 04 • Early Life",
      title: "Shivaji's Childhood",
      lead: "Born amidst storms at Shivneri Fort in 1630, Shivaji spent his childhood moving between forts while absorbing timeless lessons from Veermata Jijabai.",
      html: `
        <p class="dropcap">On <strong>19 February 1630</strong> (Falgun Vadya Tritiya, Shake 1551), in the midst of turbulent times, <strong>Chhatrapati Shivaji Maharaj</strong> was born on the mighty hill fort of <strong>Shivneri</strong> near Junnar. He was named 'Shivaji' after Goddess Shivai Devi of the fort. His first six years were spent in continuous movement from fort to fort as his father Shahaji Raje fought battles against Mughal and Adilshahi armies.</p>
        <h2>1. The Influence of Veermata Jijabai</h2>
        <p>Wherever they lived, <strong>Jijabai</strong> ensured young Shivaji grew up with unshakeable character, compassion, and pride in his heritage. Every evening, she narrated inspiring tales of Rama, Krishna, Bhima, Arjuna, and ancient Indian heroes who stood against injustice. Shivaji did not merely listen—he began imagining a just kingdom of his own.</p>
        <h2>2. Games with the Mavla Boys</h2>
        <p>Rather than playing inside royal chambers, young Shivaji climbed steep hills, swam across rivers, and played mock battles of capturing forts with the rugged <strong>Mavla</strong> children from the Sahyadri valleys. These childhood friendships built lifelong bonds of trust and equality that later formed the backbone of Hindavi Swaraj.</p>
      `
    },
    mr: {
      eyebrow: "धडा ०४ • बालपण",
      title: "शिवरायांचे बालपण",
      lead: "१६३० मध्ये शिवनेरी किल्ल्यावर जन्मलेल्या शिवरायांचे बालपण गडकोटांच्या सहवासात आणि वीरमाता जिजाबाईंच्या तेजस्वी संस्कारांत गेले.",
      html: `
        <p class="dropcap"><strong>१९ फेब्रुवारी १६३०</strong> (फाल्गुन वद्य तृतीया, शके १५५१) रोजी जुन्नरजवळील अभेद्य <strong>शिवनेरी किल्ल्यावर</strong> छत्रपती शिवाजी महाराजांचा जन्म झाला. गडावरील शिवाई देवीच्या नावावरून त्यांचे नाव 'शिवाजी' ठेवले गेले. त्यांचे पहिले सहा वर्षे शहाजीराजांच्या राजकीय धावपळीमुळे एका किल्ल्यावरून दुसऱ्या किल्ल्यावर प्रवासात गेली.</p>
        <h2>१. वीरमाता जिजाबाईंचे संस्कार</h2>
        <p>जिजाबाईंनी बाल शिवरायांवर धैर्य, करुणा आणि स्वाभिमानाचे खोल संस्कार केले. रात्रीच्या वेळी त्या शिवरायांना राम, कृष्ण, भीम, अर्जुन आणि अन्यायाविरुद्ध लढणाऱ्या थोर पुरुषांच्या गोष्टी सांगत. या कथांमधूनच शिवरायांच्या मनात न्यायावर आधारित स्वतंत्र राज्याचे स्वप्न आकार घेऊ लागले.</p>
        <h2>२. मावळ्यांशी मैत्री</h2>
        <p>राजवाड्यातच न राहता बाल शिवराय सह्याद्रीच्या दऱ्याखोऱ्यांतील सामान्य <strong>मावळा</strong> मुलांसोबत खेळत, कडेकपारी चढत आणि 'किल्ले जिंकण्याचे' खेळ खेळत. या बालपणीच्या मैत्रीने पुढे स्वराज्यासाठी प्राणांची बाजी लावणारे निष्ठावंत सवंगडी घडवले.</p>
      `
    },
    quiz: [
      { en: { q: "On which fort was Shivaji Maharaj born?", opts: ["Raigad", "Shivneri", "Rajgad", "Torana"], ans: 1 }, mr: { q: "शिवरायांचा जन्म कोणत्या किल्ल्यावर झाला?", opts: ["रायगड", "शिवनेरी", "राजगड", "तोरणा"], ans: 1 } }
    ]
  },
  {
    id: "ch05",
    num: "05",
    en: {
      eyebrow: "Chapter 05 • Training & Vision",
      title: "Shivaji's Education",
      lead: "Shahaji Raje ensured young Shivaji received the finest training in warfare, administration, languages, and the vision of an independent kingdom.",
      html: `
        <p class="dropcap">Before Shivaji returned to Pune at the age of twelve, Shahaji Raje arranged for his education in Bangalore under expert teachers. Shivaji quickly mastered <strong>Sanskrit, Marathi, Persian</strong>, administration, law, horse riding, archery, sword fighting, and the art of reading terrain. At the same time, Shahaji Raje gifted him a distinct royal seal—the famous <strong>Rajmudra</strong>—which proclaimed in Sanskrit that Shivaji's rule would grow like the crescent moon solely for the welfare of the people.</p>
        <h2>1. Rejuvenation of Pune</h2>
        <p>When Jijabai and Shivaji arrived in Pune, the town lay ruined from enemy invasions and overgrown with thorny bushes. Together with Dadoji Konddev and loyal officers, they symbolically ploughed the barren fields with a <strong>golden plough</strong>, offered tax concessions to returning farmers, and cleared wild beasts threatening the villages. Prosperity and hope slowly returned to the Pune jagir.</p>
        <blockquote class="pull-quote">“Ever-growing like the first-day moon, revered by the world, this seal of Shivaji shines solely for the welfare of the people.” — The Rajmudra</blockquote>
      `
    },
    mr: {
      eyebrow: "धडा ०५ • शिक्षण व राजमुद्रा",
      title: "शिवरायांचे शिक्षण",
      lead: "शहाजीराजांनी शिवरायांना युद्धकला, राज्यकारभार, विविध भाषा आणि लोककल्याणाची राजमुद्रा देऊन एका स्वतंत्र राजाचे शिक्षण दिले.",
      html: `
        <p class="dropcap">शिवराय बारा वर्षांचे होऊन पुण्याला येण्यापूर्वी शहाजीराजांनी बंगळूर येथे त्यांच्या शिक्षणाची उत्तम व्यवस्था केली होती. शिवरायांनी <strong>संस्कृत, मराठी, फारसी</strong> भाषा, राज्यशास्त्र, घोडेस्वारी, दांडपट्टा, धनुर्विद्या आणि भूप्रदेशाची अचूक पारख यांचे शिक्षण घेतले. याच काळात शहाजीराजांनी शिवरायांना स्वतंत्र <strong>राजमुद्रा</strong> दिली, ज्यावर ही राजवट प्रजेच्या कल्याणासाठीच वाढत राहील असा संस्कृत संदेश कोरलेला होता.</p>
        <h2>१. पुण्याचे पुनर्वसन</h2>
        <p>जिजाबाई व शिवराय पुण्यात आले तेव्हा शत्रूच्या आक्रमणांमुळे पुणे उजाड झाले होते. त्यांनी दादोजी कोंडदेव व सहकाऱ्यांच्या मदतीने शेतात <strong>सोन्याचा नांगर</strong> फिरवून शेतीची सुरुवात केली, परत येणाऱ्या शेतकऱ्यांना करसवलती दिल्या आणि परिसरातील हिंस्र प्राण्यांचा बंदोबस्त करून पुन्हा वस्ती वसविली.</p>
        <blockquote class="pull-quote">“प्रतिपच्चंद्रलेखेव वर्धिष्णुर्विश्ववंदिता शाहसूनोः शिवस्यैषा मुद्रा भद्राय राजते.” — शिवरायांची राजमुद्रा</blockquote>
      `
    },
    quiz: [
      { en: { q: "In which language was Shivaji Maharaj's Rajmudra inscribed?", opts: ["Persian", "Sanskrit", "English", "Urdu"], ans: 1 }, mr: { q: "शिवरायांची राजमुद्रा कोणत्या भाषेत होती?", opts: ["फारसी", "संस्कृत", "इंग्रजी", "उर्दू"], ans: 1 } }
    ]
  }
];

batch1.forEach(newCh => {
  const idx = window.chaptersData.findIndex(c => c.id === newCh.id);
  if (idx >= 0) window.chaptersData[idx] = newCh;
  else window.chaptersData.push(newCh);
});
