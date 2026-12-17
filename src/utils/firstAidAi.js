// Vitality 24x7 AI Health & Website Assistant (Frontend Demo)
// Handles: (1) Primary Home Care & Remedies, (2) Emergency First Aid, (3) Website Navigation Guidance.

export const EMERGENCY_QUICK_PROMPTS = [
  {
    id: 'fever',
    query: 'I have fever, what should I do?',
    label: { en: 'Fever & Chills', hi: 'बुखार / ठंड लगना', mr: 'ताप / थंडी' },
  },
  {
    id: 'cold_cough',
    query: 'Cough, cold and sore throat remedy',
    label: { en: 'Cold & Cough', hi: 'सर्दी और खांसी', mr: 'सर्दी व खोकला' },
  },
  {
    id: 'stomach_gastric',
    query: 'Stomach pain, acidity or vomiting',
    label: { en: 'Stomach / Vomiting', hi: 'पेट दर्द / उल्टी', mr: 'पोटदुखी / उलटी' },
  },
  {
    id: 'nav_book',
    query: 'How do I book an appointment and find nearest hospital?',
    label: { en: 'Book Doctor / Hospital', hi: 'डॉक्टर / अस्पताल खोजें', mr: 'डॉक्टर / रुग्णालय शोधा' },
  },
  {
    id: 'nav_blood',
    query: 'I need blood donors or medicine assistance',
    label: { en: 'Blood & Medicine Help', hi: 'रक्तदाता / दवा सहायता', mr: 'रक्तदाता / औषध मदत' },
  },
  {
    id: 'chest_pain',
    query: 'Chest pain and sweating emergency',
    label: { en: 'Chest Pain (SOS)', hi: 'सीने में दर्द (SOS)', mr: 'छातीत दुखणे (SOS)' },
  },
  {
    id: 'bleeding',
    query: 'Heavy bleeding from cut',
    label: { en: 'Heavy Bleeding', hi: 'तेज खून बहना', mr: 'तीव्र रक्तस्त्राव' },
  },
  {
    id: 'burns',
    query: 'Skin burn or hot water scald',
    label: { en: 'Burns / Scald', hi: 'जलना / झुलसना', mr: 'भाजणे / चटका' },
  },
  {
    id: 'breathing',
    query: 'Breathing trouble / asthma attack',
    label: { en: 'Breathing Issue', hi: 'सांस फूलना', mr: 'श्वास घेण्यास त्रास' },
  },
  {
    id: 'fainting',
    query: 'Fainting, dizziness or low sugar',
    label: { en: 'Dizziness / Fainting', hi: 'चक्कर / बेहोशी', mr: 'भोवळ / चक्कर' },
  },
];

const SITE_NAV_INTENTS = [
  {
    id: 'nav_book',
    keywords: [
      'book', 'appointment', 'slot', 'consult', 'schedule', 'gpay', 'google pay', 'payment', 'fee', 'nearest hospital', 'closest hospital', 'specialist',
      'अपॉइंटमेंट', 'बुक', 'डॉक्टर से मिलना', 'फीस', 'अस्पताल', 'नजदीकी',
      'अपॉइंटमेंट', 'बुक', 'डॉक्टरकडे', 'जवळचे रुग्णालय', 'शुल्क',
    ],
    links: [
      { page: 'book-appointment', label: { en: 'Book Appointment (with GPay)', hi: 'अपॉइंटमेंट बुक करें (GPay)', mr: 'अपॉइंटमेंट बुक करा (GPay)' }, kind: 'primary' },
      { page: 'hospitals', label: { en: 'Nearest Hospitals & Clinics', hi: 'नजदीकी अस्पताल और क्लिनिक', mr: 'जवळची रुग्णालये व क्लिनिक' }, kind: 'secondary' },
      { page: 'find-doctor', label: { en: 'Browse Doctor Directory', hi: 'डॉक्टर डायरेक्टरी देखें', mr: 'डॉक्टर यादी पहा' }, kind: 'secondary' },
    ],
    reply: {
      en: 'You can book a 1-hour slot right away on our Book Care page! Just choose a specialization and city (or tap "Use My Location") to see the nearest hospital and suggested doctors, pick an open slot, and complete the simulated Google Pay (GPay) checkout.',
      hi: 'आप हमारे Book Care पेज पर तुरंत 1 घंटे का स्लॉट बुक कर सकते हैं! बस विशेषज्ञता और शहर चुनें (या "Use My Location" दबाएं) ताकि नजदीकी अस्पताल व डॉक्टर दिखें, समय चुनें और डेमो Google Pay (GPay) से भुगतान पूरा करें।',
      mr: 'तुम्ही आमच्या Book Care पेजवर लगेच १ तासाचा स्लॉट बुक करू शकता! फक्त तज्ज्ञता आणि शहर निवडा (किंवा "Use My Location" वापरा) म्हणजे जवळचे रुग्णालय आणि डॉक्टर दिसतील, वेळ निवडा आणि डेमो Google Pay (GPay) ने पेमेंट पूर्ण करा.',
    },
  },
  {
    id: 'nav_blood',
    keywords: [
      'blood', 'donor', 'plasma', 'platelet', 'a+', 'b+', 'o+', 'ab+', 'o-',
      'khoon chahiye', 'rakt', 'blood bank', 'रक्त', 'ब्लड', 'रक्तदाता', 'खून चाहिए',
    ],
    links: [
      { page: 'find-donors', label: { en: 'Find Matching Blood Donors', hi: 'रक्तदाता खोजें', mr: 'रक्तदाते शोधा' }, kind: 'primary' },
      { page: 'blood-donation', label: { en: 'Submit Blood Request / Register', hi: 'रक्त अनुरोध दर्ज करें', mr: 'रक्त विनंती नोंदवा' }, kind: 'secondary' },
    ],
    reply: {
      en: 'Need urgent blood? Open "Find Blood Donors" to filter verified demo donors by exact blood group and city, or submit an urgent blood request so matching donors and coordinators can view it.',
      hi: 'यदि तुरंत रक्त चाहिए तो "Find Blood Donors" में जाकर ब्लड ग्रुप और शहर के अनुसार रक्तदाता खोजें, या "Blood Donation" पेज पर तत्काल अनुरोध दर्ज करें।',
      mr: 'तातडीने रक्त हवे असल्यास "Find Blood Donors" मध्ये जाऊन रक्तगट व शहरानुसार रक्तदाते शोधा, किंवा "Blood Donation" पेजवर त्वरित विनंती नोंदवा.',
    },
  },
  {
    id: 'nav_medicine',
    keywords: [
      'medicine', 'medicines', 'pharmacy', 'financial aid', 'medical aid', 'assistance', 'oxygen cylinder', 'subsidy', 'free medicine',
      'dawai', 'dawa', 'madad', 'दवा', 'दवाई', 'औषध', 'आर्थिक मदत', 'सहायता',
    ],
    links: [
      { page: 'medical-assistance', label: { en: 'Request Medicine / Medical Aid', hi: 'दवा / चिकित्सा सहायता मांगें', mr: 'औषध / वैद्यकीय मदत मागा' }, kind: 'primary' },
      { page: 'services', label: { en: 'View Healthcare Services', hi: 'स्वास्थ्य सेवाएं देखें', mr: 'आरोग्य सेवा पहा' }, kind: 'secondary' },
    ],
    reply: {
      en: 'You can request subsidized medicines, diagnostic support, or medical supplies on our Medical Assistance page and track the request status live.',
      hi: 'आप हमारे Medical Assistance पेज पर दवाओं, जांच या चिकित्सा सहायता का अनुरोध दर्ज कर सकते हैं और उसकी स्थिति लाइव देख सकते हैं।',
      mr: 'तुम्ही आमच्या Medical Assistance पेजवर औषधे, तपासणी किंवा वैद्यकीय मदतीसाठी विनंती नोंदवू शकता आणि तिची स्थिती थेट पाहू शकता.',
    },
  },
  {
    id: 'nav_community',
    keywords: [
      'volunteer', 'transport', 'elderly', 'wheelchair', 'pickup', 'drop hospital', 'community support',
      'swayamsevak', 'मदद', 'स्वयंसेवक', 'वाहन', 'बुजुर्ग', 'ज्येष्ठ', 'मदत',
    ],
    links: [
      { page: 'community-support', label: { en: 'Request Transport / Elderly Care', hi: 'वाहन / सामुदायिक सहायता मांगें', mr: 'वाहन / ज्येष्ठ नागरिक मदत मागा' }, kind: 'primary' },
      { page: 'volunteer-register', label: { en: 'Register as Volunteer', hi: 'स्वयंसेवक के रूप में जुड़ें', mr: 'स्वयंसेवक म्हणून नोंदणी करा' }, kind: 'secondary' },
    ],
    reply: {
      en: 'Need hospital transport, elderly accompaniment, or medical supplies delivered? Use our Community Support page to post a task for verified volunteers nearby.',
      hi: 'क्या आपको अस्पताल जाने के लिए वाहन, बुजुर्गों की देखभाल या सामान की जरूरत है? Community Support पेज पर सहायता अनुरोध पोस्ट करें।',
      mr: 'रुग्णालयात जाण्यासाठी वाहन, ज्येष्ठांची काळजी किंवा साहित्य हवे असल्यास Community Support पेजवर मदतीची विनंती नोंदवा.',
    },
  },
  {
    id: 'nav_dashboard',
    keywords: [
      'dashboard', 'status', 'my booking', 'my appointment', 'history', 'cancel', 'refund', 'profile', 'login', 'sos', 'emergency button',
      'डैशबोर्ड', 'स्टेटस', 'मेरी बुकिंग', 'माझी अपॉइंटमेंट', 'रिफंड',
    ],
    links: [
      { page: 'user-dashboard', label: { en: 'Open My Patient Dashboard', hi: 'मेरा डैशबोर्ड खोलें', mr: 'माझे डॅशबोर्ड उघडा' }, kind: 'primary' },
      { page: 'auth', label: { en: 'Login / Relative SOS Setup', hi: 'लॉगिन / परिजन SOS सेटअप', mr: 'लॉगिन / नातेवाईक SOS सेटअप' }, kind: 'secondary' },
    ],
    reply: {
      en: 'You can track your appointments, doctor approval status, demo GPay payment/refund records, and emergency SOS alerts in "My Dashboard". You can also update your emergency relative phone number in Login / Profile.',
      hi: 'आप "My Dashboard" में अपनी अपॉइंटमेंट, डॉक्टर की स्वीकृति, डेमो GPay भुगतान/रिफंड स्थिति और SOS अलर्ट देख सकते हैं।',
      mr: 'तुम्ही "My Dashboard" मध्ये तुमच्या अपॉइंटमेंट्स, डॉक्टरांची मंजुरी, डेमो GPay पेमेंट/रिफंड स्थिती आणि SOS अलर्ट पाहू शकता.',
    },
  },
];

const PROTOCOLS = [
  // ================= PRIMARY CARE & EVERYDAY REMEDIES =================
  {
    id: 'fever',
    severity: 'primary',
    specialist: 'General Medicine',
    keywords: [
      'fever', 'temperature', 'chills', 'high temp', 'shivering', 'viral', 'body warm', 'thermometer',
      'bukhar', 'taap', 'thandi', 'गरमी', 'बुखार', 'ताप', 'थंडी', 'हुडहुडी',
    ],
    content: {
      en: {
        title: 'Fever & Chills — Primary Care Guidance',
        severityText: 'PRIMARY CARE · Hydrate, Rest & Monitor Temperature',
        reply:
          'If you have a mild or moderate fever, the most important first steps are keeping hydrated and letting your body rest while monitoring your temperature every 4 hours.',
        steps: [
          'Drink plenty of warm water, clear soups, coconut water, or ORS (Oral Rehydration Solution) in frequent sips to prevent dehydration.',
          'Rest comfortably in light, breathable cotton clothes — avoid wrapping up in heavy thick blankets even if feeling mild chills.',
          'Use a lukewarm (room-temperature) damp cloth to gently sponge your forehead, neck, and wrists if your temperature feels uncomfortable.',
          'Track your temperature every 4 hours. If previously advised safe for you by a doctor, standard fever medicine like paracetamol may help comfort — always check dosage carefully.',
        ],
        doNot: [
          'Do NOT take leftover antibiotics or strong painkillers without a doctor’s prescription.',
          'Do NOT use ice-cold water or alcohol rubs to cool down — lukewarm water is safer.',
          'Seek urgent hospital care right away if fever goes above 103°F (39.4°C), lasts >3 days, or comes with severe headache, rash, breathing trouble, or confusion.',
        ],
      },
      hi: {
        title: 'बुखार और ठंड लगना — प्राथमिक देखभाल सलाह',
        severityText: 'प्राथमिक उपचार · गर्म पानी पिएं, आराम करें और तापमान जांचें',
        reply:
          'यदि आपको बुखार है, तो शरीर में पानी की कमी न होने दें, हल्का गुनगुना पानी पिएं और पूरा आराम करें। हर 4 घंटे में तापमान चेक करते रहें।',
        steps: [
          'थोड़ा-थोड़ा करके गुनगुना पानी, साफ सूप, नारियल पानी या ORS घोल पिएं ताकि शरीर हाइड्रेटेड रहे।',
          'हल्के सूती कपड़े पहनें और हवादार कमरे में आराम करें; हल्की ठंड लगने पर भी बहुत भारी कंबल न ओढ़ें।',
          'तापमान बढ़ने पर गुनगुने (सामान्य) पानी में भिगोए कपड़े से माथे, गर्दन और कलाई पर पट्टियां रखें।',
          'हर 4 घंटे में बुखार नापें। यदि डॉक्टर द्वारा पहले से उपयुक्त बताया गया हो तो पैरासिटामोल की सही खुराक ले सकते हैं।',
        ],
        doNot: [
          'बिना डॉक्टर की सलाह के पुरानी एंटीबायोटिक या तेज दर्द निवारक गोलियाँ बिल्कुल न लें।',
          'बर्फ के ठंडे पानी की पट्टियां न रखें; सामान्य/गुनगुना पानी सुरक्षित होता है।',
          'यदि बुखार 103°F से ऊपर जाए, 3 दिन से अधिक रहे, या सांस फूलने/चकत्ते/तेज सिरदर्द हो तो तुरंत डॉक्टर को दिखाएं।',
        ],
      },
      mr: {
        title: 'ताप आणि थंडी वाजणे — प्राथमिक काळजी सल्ला',
        severityText: 'प्राथमिक काळजी · कोमट पाणी प्या, विश्रांती घ्या व ताप मोजा',
        reply:
          'जर तुम्हाला ताप आला असेल, तर शरीरात पाण्याची कमतरता होऊ देऊ नका, कोमट पाणी प्या आणि पुरेशी विश्रांती घ्या. दर ४ तासांनी ताप तपासा.',
        steps: [
          'थोडे-थोडे करून कोमट पाणी, सूप, नारळ पाणी किंवा ORS चे घोट घ्या ज्यामुळे शरीर हायड्रेटेड राहील.',
          'सैल आणि सुती कपडे घाला; थंडी वाजत असली तरी खूप जड पांघरूण अंगावर टाकू नका.',
          'ताप जास्त वाटल्यास साध्या/कोमट पाण्यात भिजवलेल्या स्वच्छ कापडाने कपाळ, मान व हात पुसून घ्या.',
          'दर ४ तासांनी थर्मामीटरने ताप नोंदवा. डॉक्टरांनी आधी सुचवले असल्यास सुरक्षित डोसनुसार पॅरासिटामोल घेऊ शकता.',
        ],
        doNot: [
          'डॉक्टरांच्या सल्ल्याशिवाय स्वतःहून अँटीबायोटिक्स किंवा इतर गोळ्या घेऊ नका.',
          'बर्फाच्या थंड पाण्याने अंग पुसू नका — साधे/कोमट पाणी अधिक सुरक्षित असते.',
          'ताप १०३°F पेक्षा जास्त गेल्यास, ३ दिवसांपेक्षा अधिक राहिल्यास, अंगावर पुरळ किंवा श्वासोच्छ्वासाचा त्रास झाल्यास तात्काळ रुग्णालयात जा.',
        ],
      },
    },
  },
  {
    id: 'cold_cough',
    severity: 'primary',
    specialist: 'ENT (Ear, Nose & Throat)',
    keywords: [
      'cold', 'cough', 'sore throat', 'throat pain', 'runny nose', 'sneezing', 'phlegm', 'sinus', 'congestion', 'tonsil',
      'sardi', 'khansi', 'zukam', 'gala dard', 'सर्दी', 'खांसी', 'जुकाम', 'खोकला', 'घसा दुखणे',
    ],
    content: {
      en: {
        title: 'Cold, Cough & Sore Throat — Primary Remedies',
        severityText: 'PRIMARY CARE · Warm Fluids, Salt Gargle & Steam',
        reply:
          'For common cold, cough, or throat irritation, soothing warm fluids and steam help clear congestion comfortably while your body recovers.',
        steps: [
          'Sip warm water, ginger-tulsi herbal tea, or warm broth throughout the day to soothe your throat and thin mucus.',
          'Gargle 2–3 times daily with warm salt water (½ teaspoon salt in a glass of warm water).',
          'Take gentle warm water steam inhalation for 5–10 minutes to open blocked nasal passages (keep a safe distance to avoid scalding).',
          'For adults & children over 1 year old, 1 teaspoon of honey with warm water can help calm dry night cough. Rest well and wear a mask around vulnerable elders.',
        ],
        doNot: [
          'NEVER give honey to babies under 1 year old.',
          'Do NOT take leftover antibiotics — viral colds improve with hydration and rest.',
          'Visit a doctor promptly if cough lasts >2 weeks, produces blood/rust-colored phlegm, or causes wheezing/chest tightness.',
        ],
      },
      hi: {
        title: 'सर्दी, खांसी और गले की खराश — प्राथमिक उपचार',
        severityText: 'प्राथमिक उपचार · गुनगुना पानी, नमक गरारे और भाप',
        reply:
          'सामान्य सर्दी, खांसी और गले के दर्द में गुनगुने तरल पदार्थ, नमक के गरारे और भाप लेने से काफी राहत मिलती है।',
        steps: [
          'दिनभर थोड़ा-थोड़ा गुनगुना पानी, अदरक-तुलसी का काढ़ा या गर्म सूप पिएं ताकि गले को आराम मिले।',
          'दिन में 2–3 बार एक गिलास गुनगुने पानी में आधा चम्मच नमक डालकर गरारे करें।',
          'नाक बंद होने पर सुरक्षित दूरी से 5–10 मिनट सादे गर्म पानी की भाप लें।',
          'वयस्कों और 1 वर्ष से बड़े बच्चों में सूखी खांसी शांत करने के लिए गुनगुने पानी के साथ 1 चम्मच शहद मदद कर सकता है। पर्याप्त आराम करें।',
        ],
        doNot: [
          '1 साल से छोटे शिशुओं को शहद बिल्कुल न दें।',
          'बिना डॉक्टर सलाह एंटीबायोटिक गोलियाँ न लें; अधिकतर सर्दी-जुकाम वायरल होते हैं।',
          'यदि खांसी 2 हफ्ते से ज्यादा चले, सांस फूलने लगे या तेज बुखार हो तो डॉक्टर से मिलें।',
        ],
      },
      mr: {
        title: 'सर्दी, खोकला आणि घसा खवखवणे — प्राथमिक उपाय',
        severityText: 'प्राथमिक काळजी · कोमट पाणी, मिठाच्या पाण्याच्या गुळण्या व वाफ',
        reply:
          'सामान्य सर्दी, खोकला व घशाच्या दुखण्यासाठी कोमट पेये, मिठाच्या पाण्याच्या गुळण्या आणि वाफ घेतल्याने त्वरित आराम मिळतो.',
        steps: [
          'घशाला आराम मिळण्यासाठी दिवसभर कोमट पाणी, आले-तुळशीचा काढा किंवा कोमट सूप घ्या.',
          'दिवसातून २–३ वेळा कोमट पाण्यात अर्धा चमचा मीठ घालून गुळण्या करा.',
          'नाक चोंदलेले असल्यास सुरक्षित अंतरावरून ५–१० मिनिटे साध्या गरम पाण्याची वाफ घ्या.',
          'मोठ्या व्यक्ती आणि १ वर्षावरील मुलांसाठी कोरड्या खोकल्यावर कोमट पाण्यासोबत १ चमचा मध उपयुक्त ठरू शकतो.',
        ],
        doNot: [
          '१ वर्षाखालील बाळाला मध अजिबात देऊ नका.',
          'डॉक्टरांच्या सल्ल्याशिवाय अँटीबायोटिक्स घेऊ नका.',
          'खोकला २ आठवड्यांपेक्षा जास्त राहिल्यास, धाप लागल्यास किंवा खूप ताप आल्यास डॉक्टरांना दाखवा.',
        ],
      },
    },
  },
  {
    id: 'stomach_gastric',
    severity: 'primary',
    specialist: 'Gastroenterology',
    keywords: [
      'stomach', 'acidity', 'gas', 'vomit', 'diarrhea', 'loose motion', 'indigestion', 'nausea', 'abdominal', 'constipation',
      'pet dard', 'ulti', 'dast', 'gas', 'पेट', 'उल्टी', 'दस्त', 'एसिडिटी', 'पोटदुखी', 'मळमळ', 'अपचन',
    ],
    content: {
      en: {
        title: 'Stomach Upset, Acidity, Vomiting or Loose Motions',
        severityText: 'PRIMARY CARE · Small-Sip ORS & Bland Diet',
        reply:
          'For mild stomach upset, vomiting, or loose motions, protecting hydration with small frequent sips is the key step before eating heavy foods.',
        steps: [
          'Sip ORS (Oral Rehydration Solution), diluted buttermilk, or warm water slowly (1–2 spoonfuls every 5 minutes if nauseous — avoid gulping a full glass at once).',
          'Once vomiting settles, eat light bland foods: plain khichdi, steamed rice, ripe banana, toast, or clear vegetable broth.',
          'For mild acidity/heartburn, sit upright for at least 45 minutes after meals and sip lukewarm water.',
          'Wash hands thoroughly and rest your stomach from heavy meals for a few hours.',
        ],
        doNot: [
          'Do NOT eat spicy, oily, street food, raw salads, milkshakes, or caffeinated drinks until recovered.',
          'Seek emergency medical care right away if there is severe sharp right-lower abdominal pain, blood in vomit/stool, black stools, or inability to keep water down for >12 hours.',
        ],
      },
      hi: {
        title: 'पेट दर्द, एसिडिटी, उल्टी या दस्त — प्राथमिक देखभाल',
        severityText: 'प्राथमिक उपचार · थोड़ा-थोड़ा ORS और हल्का भोजन',
        reply:
          'उल्टी, दस्त या पेट की खराबी में एक साथ ज्यादा पानी पीने के बजाय हर 5 मिनट में 1–2 घूंट ORS या गुनगुना पानी लेना सबसे सुरक्षित और असरदार होता है।',
        steps: [
          'उल्टी या दस्त होने पर थोड़ा-थोड़ा करके ORS घोल, पतली छाछ या गुनगुना पानी पिएं (एक साथ पूरा गिलास न पिएं)।',
          'जी मिचलाना रुकने पर हल्का सादा खाना जैसे खिचड़ी, सादा चावल, केला या टोस्ट लें।',
          'एसिडिटी या सीने में जलन होने पर भोजन के बाद कम से कम 45 मिनट सीधे बैठें (तुरंत न लेटें)।',
          'हाथों की साफ-सफाई रखें और कुछ घंटों तक पेट को भारी भोजन से आराम दें।',
        ],
        doNot: [
          'पूरी तरह ठीक होने तक मसालेदार, तला-भुना, बाहर का खाना, दूध या चाय-कॉफी न लें।',
          'यदि बहुत तेज पेट दर्द हो, उल्टी/मल में खून आए या 12 घंटे तक पानी भी न रुके, तो तुरंत अस्पताल जाएं।',
        ],
      },
      mr: {
        title: 'पोटदुखी, ॲसिडिटी, उलटी किंवा जुलाब — प्राथमिक उपाय',
        severityText: 'प्राथमिक काळजी · थोडे-थोडे ORS व साधा आहार',
        reply:
          'उलट्या किंवा जुलाब होत असताना एकाच वेळी जास्त पाणी न पिता दर ५ मिनिटांनी थोडे-थोडे ORS किंवा कोमट पाण्याचे घोट घेणे अत्यंत महत्त्वाचे आहे.',
        steps: [
          'मळमळ किंवा जुलाब असताना थोडे-थोडे करून ORS, पातळ ताक किंवा कोमट पाणी प्या.',
          'उलट्या थांबल्यावर मऊ भात, खिचडी, केळी किंवा साधा टोस्ट असा हलका आहार घ्या.',
          'ॲसिडिटी किंवा जळजळ होत असल्यास जेवणानंतर किमान ४५ मिनिटे ताठ बसा आणि कोमट पाणी घ्या.',
          'पोटाला आराम द्या आणि स्वच्छ पाणीच वापरा.',
        ],
        doNot: [
          'बरे होईपर्यंत तिखट, तेलकट, बाहेरील अन्न किंवा चहा-कॉफी घेऊ नका.',
          'जर पोटात असह्य तीव्र वेदना होत असतील, उलटीतून रक्त पडत असेल किंवा १२ तास पाणीही पचत नसेल, तर तातडीने रुग्णालयात जा.',
        ],
      },
    },
  },
  {
    id: 'headache_fatigue',
    severity: 'primary',
    specialist: 'General Medicine',
    keywords: [
      'headache', 'migraine', 'fatigue', 'tired', 'weakness', 'body ache', 'stress', 'dehydration', 'sleep',
      'sar dard', 'kamzori', 'thakan', 'सिरदर्द', 'थकान', 'कमजोरी', 'डोकेदुखी', 'थकवा', 'अशक्तपणा',
    ],
    content: {
      en: {
        title: 'Headache, Weakness or Body Ache — Primary Care',
        severityText: 'PRIMARY CARE · Hydrate, Dim-Room Rest & Check Screen/BP',
        reply:
          'Many mild headaches and body aches are triggered by dehydration, missed meals, or eye strain. Rehydrating and resting in a quiet room often gives quick relief.',
        steps: [
          'Drink 1–2 glasses of plain or mildly warm water (or electrolyte water if you were in the sun/sweating).',
          'Rest in a quiet, dimly lit room for 20–30 minutes away from bright phone or laptop screens.',
          'Place a cool damp cloth on your forehead (or a gentle warm compress on tight neck/shoulder muscles).',
          'Eat a balanced small meal if you skipped food recently, and get your blood pressure checked if headaches keep returning.',
        ],
        doNot: [
          'Do NOT overuse daily headache painkillers (more than 2–3 days/week can worsen rebound headaches).',
          'Seek emergency care immediately if a headache starts suddenly like a "thunderclap," or comes with stiff neck, blurred vision, slurred speech, or high fever.',
        ],
      },
      hi: {
        title: 'सिरदर्द, थकान या बदन दर्द — प्राथमिक देखभाल',
        severityText: 'प्राथमिक उपचार · पानी पिएं, शांत कमरे में आराम करें',
        reply:
          'अधिकांश हल्के सिरदर्द और कमजोरी पानी की कमी, समय पर भोजन न करने या स्क्रीन के ज्यादा इस्तेमाल से होते हैं। पानी पीने और शांत आराम से राहत मिलती है।',
        steps: [
          '1–2 गिलास साफ या गुनगुना पानी (या धूप में रहे हों तो इलेक्ट्रॉल/नींबू-नमक-चीनी पानी) पिएं।',
          'मोबाइल/लैपटॉप से दूर किसी शांत और कम रोशनी वाले कमरे में 20–30 मिनट आराम करें।',
          'माथे पर ठंडी पट्टी (या गर्दन की जकड़न हो तो हल्की गर्म सिंकाई) करें।',
          'यदि आपने देर से खाना नहीं खाया है तो हल्का पौष्टिक भोजन लें, और बार-बार सिरदर्द होने पर ब्लड प्रेशर चेक करवाएं।',
        ],
        doNot: [
          'बिना सलाह रोज दर्द की गोलियाँ न खाएं।',
          'यदि अचानक बहुत तेज असहनीय सिरदर्द हो, या गर्दन में अकड़न, धुंधला दिखना या बोलने में दिक्कत हो तो तुरंत इमरजेंसी जाएं।',
        ],
      },
      mr: {
        title: 'डोकेदुखी, थकवा किंवा अंगदुखी — प्राथमिक उपाय',
        severityText: 'प्राथमिक काळजी · पाणी प्या आणि शांत खोलीत विश्रांती घ्या',
        reply:
          'अनेकदा पाण्याची कमतरता, जेवण वेळेत न होणे किंवा स्क्रीनच्या अतिवापरामुळे डोकेदुखी आणि थकवा येतो. पाणी पिऊन शांत झोपल्यास लवकर आराम मिळतो.',
        steps: [
          '१–२ ग्लास साधे किंवा कोमट पाणी (उन्हातून आल्यास लिंबू-मीठ-साखरेचे पाणी किंवा ORS) प्या.',
          'मोबाईल/टीव्हीपासून दूर अंधाऱ्या व शांत खोलीत २०–३० मिनिटे विश्रांती घ्या.',
          'कपाळावर थंड ओल्या कापडाची पट्टी ठेवा किंवा मान आखडली असल्यास हलका गरम शेक द्या.',
          'वेळेवर हलके अन्न खा आणि डोकेदुखी वारंवार येत असल्यास रक्तदाब (BP) तपासा.',
        ],
        doNot: [
          'डॉक्टरांच्या सल्ल्याशिवाय रोज पेनकिलर गोळ्या घेऊ नका.',
          'अचानक तीव्र असह्य डोकेदुखी सुरू झाल्यास, मान आखडल्यास किंवा दृष्टी धूसर झाल्यास ताबडतोब रुग्णालयात जा.',
        ],
      },
    },
  },
  {
    id: 'skin_allergy',
    severity: 'primary',
    specialist: 'Dermatology',
    keywords: [
      'rash', 'allergy', 'itching', 'hives', 'redness', 'skin', 'swelling mild',
      'khujli', 'daane', 'एलर्जी', 'खुजली', 'चकत्ते', 'त्वचा', 'खाज', 'पुरळ',
    ],
    content: {
      en: {
        title: 'Mild Skin Rash, Hives or Itching — Primary Care',
        severityText: 'PRIMARY CARE · Cool Wash & Avoid Triggers',
        reply:
          'Keep the skin cool and avoid scratching while identifying any new soap, food, detergent, or medicine that triggered the rash.',
        steps: [
          'Wash the area gently with cool or lukewarm plain water and mild fragrance-free soap, then pat dry softly.',
          'Apply a cool wet compress or plain soothing calamine lotion to ease itching.',
          'Wear loose cotton clothing over the rash so friction does not irritate it further.',
        ],
        doNot: [
          'Do NOT scratch hard or apply unknown steroid creams without a doctor’s prescription.',
          'URGENT: If rash spreads fast WITH swollen lips/tongue/eyelids, throat tightness, or difficulty breathing (anaphylaxis), trigger SOS / call 108 immediately!',
        ],
      },
      hi: {
        title: 'त्वचा पर चकत्ते, एलर्जी या खुजली — प्राथमिक देखभाल',
        severityText: 'प्राथमिक उपचार · ठंडे पानी से धोएं और खरोंचने से बचें',
        reply:
          'प्रभावित त्वचा को ठंडा रखें और खुजलाने से बचें। ध्यान दें कि कहीं किसी नए साबुन, भोजन या दवा से तो एलर्जी नहीं हुई।',
        steps: [
          'प्रभावित जगह को सादे ठंडे पानी से हल्के से धोकर साफ नरम तौलिये से थपथपाकर सुखाएं।',
          'खुजली कम करने के लिए ठंडी गीली पट्टी या सामान्य कैलामाइन लोशन लगाएं।',
          'रगड़ से बचने के लिए ढीले सूती कपड़े पहनें।',
        ],
        doNot: [
          'तेज न खुजलाएं और बिना डॉक्टर के स्टेरॉयड क्रीम न लगाएं।',
          'तत्काल चेतावनी: यदि चकत्तों के साथ होंठ/चेहरा सूज जाए या सांस लेने में दिक्कत हो, तो तुरंत 108 कॉल करें / SOS भेजें!',
        ],
      },
      mr: {
        title: 'त्वचेवर पुरळ, ॲलर्जी किंवा खाज — प्राथमिक उपाय',
        severityText: 'प्राथमिक काळजी · थंड पाण्याने धुवा व खाजवणे टाळा',
        reply:
          'त्वचा थंड ठेवा आणि नखांनी खाजवू नका. नवीन साबण, अन्न किंवा औषधामुळे ॲलर्जी झाली का ते तपासा.',
        steps: [
          'ती जागा साध्या थंड पाण्याने हळुवार धुवा आणि मऊ स्वच्छ कापडाने टिपून घ्या.',
          'खाज कमी करण्यासाठी थंड ओल्या कापडाची पट्टी किंवा साधे कॅलामाईन लोशन वापरा.',
          'घासले जाऊ नये म्हणून सैल सुती कपडे घाला.',
        ],
        doNot: [
          'जोरजोरात खाजवू नका किंवा डॉक्टरांशिवाय स्टिरॉइड क्रीम लावू नका.',
          'अति-तातडीचे: पुरळासोबत ओठ/चेहरा सुजत असल्यास किंवा श्वास घेण्यास त्रास होत असल्यास ताबडतोब 108 कॉल करा / SOS दाबा!',
        ],
      },
    },
  },

  // ================= CRITICAL & URGENT FIRST-AID PROTOCOLS =================
  {
    id: 'chest_pain',
    severity: 'critical',
    specialist: 'Cardiology',
    keywords: [
      'chest', 'heart', 'cardiac', 'angina', 'left arm', 'jaw pain', 'sweating', 'pressure in chest',
      'chati', 'seene', 'dil', 'सीने', 'छाती', 'हृदय', 'दिल', 'छातीत', 'हृदयविकार', 'घाम',
    ],
    content: {
      en: {
        title: 'Suspected Cardiac / Chest Pain First Aid',
        severityText: 'CRITICAL — Call 108 & Trigger SOS Immediately',
        reply:
          'Chest pain with tightness, sweating, or arm/jaw pain can be a medical emergency. Please stop all movement right now and trigger Emergency SOS while following these steps.',
        steps: [
          'Have the person sit upright or semi-reclined (knees slightly bent) — do not walk or climb stairs.',
          'Loosen tight collars, belts, or clothing so breathing stays comfortable.',
          'If prescribed nitroglycerin is available, assist with it as directed. If alert and NOT allergic (and no ulcer/bleeding), chewing 1 regular aspirin (300–325 mg) may be advised until doctors reach you.',
          'Monitor consciousness and breathing continuously; begin hands-only CPR if unresponsive and not breathing normally.',
        ],
        doNot: [
          'Do NOT drive yourself to the hospital or exert energy.',
          'Do NOT dismiss radiating chest pain lasting >5 minutes as harmless acidity.',
        ],
      },
      hi: {
        title: 'सीने में दर्द / संदिग्ध हार्ट अटैक प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत 108 कॉल करें और SOS भेजें',
        reply:
          'सीने में दबाव, दर्द या पसीना आना गंभीर हो सकता है। तुरंत सारी हलचल रोकें, SOS भेजें और अस्पताल पहुंचने तक ये कदम अपनाएं:',
        steps: [
          'रोगी को आराम से बैठने की स्थिति में रखें (घुटने हल्के मुड़े हुए); चलने न दें।',
          'गले के बटन, टाई या बेल्ट ढीले कर दें।',
          'डॉक्टर द्वारा दी गई नाइट्रोग्लिसरीन दवा पास हो तो लें। यदि होश में हैं और एलर्जी नहीं है, तो डॉक्टर संपर्क तक 1 एस्पिरिन चबाने की सलाह दी जाती है।',
          'सांस और होश पर नजर रखें; बेहोश होकर सांस रुकने पर तुरंत CPR शुरू करें।',
        ],
        doNot: [
          'खुद गाड़ी चलाकर अस्पताल न जाएं।',
          'हाथ, जबड़े या पीठ तक फैलते दर्द को नजरअंदाज न करें।',
        ],
      },
      mr: {
        title: 'छातीत दुखणे / हृदयविकाराची शंका — प्रथमोपचार',
        severityText: 'अति-तातडीचे — ताबडतोब 108 वर कॉल करा आणि SOS पाठवा',
        reply:
          'छातीत दाब, दुखणे किंवा घाम येणे ही तातडीची स्थिती असू शकते. कृपया हालचाल थांबवा, SOS पाठवा आणि ताबडतोब हे उपाय करा:',
        steps: [
          'रुग्णाला आरामदायी स्थितीत बसवून ठेवा; चालू किंवा जिने चढू देऊ नका.',
          'कॉलर व बेल्ट सैल करा जेणेकरून श्वास घेणे सोपे होईल.',
          'डॉक्टरांनी दिलेली नायट्रोग्लिसरीन गोळी असल्यास द्या. शुद्धीवर असल्यास व ॲलर्जी नसल्यास १ ॲस्पिरिन चावण्यास देऊ शकता.',
          'श्वास व शुद्ध तपासा; श्वास थांबल्यास तात्काळ CPR सुरू करा.',
        ],
        doNot: [
          'स्वत: गाडी चालवत रुग्णालयात जाऊ नका.',
          'डावा हात किंवा जबड्याकडे पसरणाऱ्या दुखण्याकडे दुर्लक्ष करू नका.',
        ],
      },
    },
  },
  {
    id: 'choking',
    severity: 'critical',
    specialist: 'Pulmonology',
    keywords: [
      'chok', 'swallow', 'stuck in throat', 'cant breathe food', 'heimlich', 'airway',
      'gala', 'atak', 'गला', 'अटक', 'घसा', 'घशात', 'अडक',
    ],
    content: {
      en: {
        title: 'Choking / Airway Obstruction First Aid',
        severityText: 'CRITICAL — Act Within Seconds & Call 108',
        reply:
          'If someone is choking and cannot breathe, speak, or cough forcefully, perform back blows and abdominal thrusts right away while calling 108.',
        steps: [
          'If they can cough strongly, encourage coughing without slapping their back.',
          'If they CANNOT cough, speak, or breathe: lean them forward and deliver up to 5 firm back blows between the shoulder blades using the heel of your hand.',
          'If still blocked, stand behind, make a fist just above the navel, grasp it with the other hand, and give up to 5 quick inward-and-upward thrusts (Heimlich).',
          'Alternate 5 back blows and 5 thrusts until cleared or ambulance arrives.',
        ],
        doNot: [
          'Do NOT probe blindly inside the throat with fingers.',
          'Do NOT apply abdominal thrusts to pregnant women or infants (use chest thrusts instead).',
        ],
      },
      hi: {
        title: 'गले में कुछ फंसने (चोकिंग) का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत सहायता करें और 108 कॉल करें',
        reply:
          'यदि व्यक्ति बोल या खांस नहीं पा रहा है, तो तुरंत पीठ पर थपकियाँ और पेट पर दबाव (Heimlich) तकनीक अपनाएं:',
        steps: [
          'यदि जोर से खांस पा रहा हो, तो लगातार खांसते रहने को कहें।',
          'न खांस पाने पर: आगे झुकाएं और कंधों के बीच पीठ पर हथेली से 5 तेज थपकियाँ दें।',
          'फिर भी न निकले तो पीछे से नाभि के ऊपर मुट्ठी रखकर अंदर-ऊपर की ओर 5 तेज दबाव दें।',
          'चीज बाहर आने तक 5 थपकियाँ और 5 दबाव दोहराएं।',
        ],
        doNot: [
          'गले में उंगली न डालें।',
          'गर्भवती महिलाओं या छोटे शिशुओं के पेट पर दबाव न डालें।',
        ],
      },
      mr: {
        title: 'घशात अडकणे (चोकिंग) — तात्काळ प्रथमोपचार',
        severityText: 'अति-तातडीचे — ताबडतोब मदत करा आणि 108 कॉल करा',
        reply:
          'जर व्यक्ती बोलू किंवा खोकू शकत नसेल, तर तातडीने पाठीवर धपके आणि पोटावर दाब देऊन श्वसनमार्ग मोकळा करा:',
        steps: [
          'जोरात खोकू शकत असल्यास खोकत राहण्यास सांगा.',
          'खोकता न आल्यास: पुढे वाकवून दोन्ही खांद्यांमध्ये तळहाताने ५ जोरदार धपके द्या.',
          'न निघाल्यास मागून बेंबीच्या वर मूठ ठेवून आत-वरच्या दिशेने ५ वेगाने दाब द्या.',
          'मदत येईपर्यंत ५ धपके व ५ दाब आलटून-पालटून करा.',
        ],
        doNot: [
          'घशात आंधळेपणाने बोट घालू नका.',
          'गर्भवती महिला किंवा लहान बाळांच्या पोटावर दाब देऊ नका.',
        ],
      },
    },
  },
  {
    id: 'bleeding',
    severity: 'critical',
    specialist: 'General Medicine',
    keywords: [
      'bleed', 'blood loss', 'losing blood', 'blood from', 'cut', 'wound', 'gash', 'laceration', 'hemorrhage', 'nosebleed',
      'khoon beh', 'bah raha', 'kat gaya', 'zakhm', 'खून बह', 'रक्तस्त्राव', 'जखम', 'कापले',
    ],
    content: {
      en: {
        title: 'Severe Bleeding & Wound Control',
        severityText: 'CRITICAL — Apply Firm Direct Pressure & Seek Hospital Care',
        reply:
          'Keep steady firm pressure directly on the wound with clean cloth to stop blood loss while heading to the nearest hospital.',
        steps: [
          'Press FIRMLY and continuously directly onto the wound using clean gauze or folded cloth.',
          'If there is no suspected bone fracture, gently elevate the injured limb above heart level.',
          'If blood soaks through, do NOT lift the cloth — layer fresh cloth directly over it and keep pressing for 10+ minutes.',
          'Keep the patient lying flat and warm until emergency doctors take over.',
        ],
        doNot: [
          'Do NOT pull out embedded glass or sharp objects — apply pressure around the edges.',
          'Do NOT put turmeric, coffee, oil, or dirty rags onto deep wounds.',
        ],
      },
      hi: {
        title: 'तेज रक्तस्राव (खून बहना) रोकने का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — सीधा दबाव बनाएं और अस्पताल जाएं',
        reply:
          'अस्पताल पहुंचने तक खून रोकने के लिए जख्म पर साफ कपड़े से लगातार मजबूत दबाव बनाए रखें:',
        steps: [
          'साफ कपड़े की मोटी तह लेकर सीधे घाव पर लगातार दबाए रखें।',
          'हड्डी न टूटी हो तो घायल अंग को हृदय से थोड़ा ऊपर उठाएं।',
          'कपड़ा भीगने पर हटाएं नहीं — उसके ऊपर दूसरा कपड़ा रखकर कम से कम 10 मिनट दबाव रखें।',
          'रोगी को सीधा लिटाएं और तुरंत ट्रॉमा सेंटर ले जाएं।',
        ],
        doNot: [
          'घाव में फंसी कांच या कील बाहर न खींचें।',
          'गहरे घाव पर हल्दी, तेल या गंदा कपड़ा न लगाएं।',
        ],
      },
      mr: {
        title: 'तीव्र रक्तस्त्राव रोखण्यासाठी प्रथमोपचार',
        severityText: 'अति-तातडीचे — थेट दाब द्या आणि रुग्णालयात न्या',
        reply:
          'डॉक्टरी मदत मिळेपर्यंत रक्तस्त्राव थांबवण्यासाठी स्वच्छ कापडाने जखमेवर घट्ट दाब देऊन धरा:',
        steps: [
          'स्वच्छ कापडाची घडी जखमेवर ठेवून घट्ट व सतत दाबून धरा.',
          'हाड मोडले नसल्यास जखमी हात किंवा पाय हृदयापेक्षा थोडा वर उचला.',
          'कापड भिजल्यास काढू नका — त्यावरच दुसरे कापड ठेवून किमान १० मिनिटे दाब ठेवा.',
          'रुग्णाला सपाट झोपवा आणि तातडीने इस्पितळात न्या.',
        ],
        doNot: [
          'जखमेत अडकलेली काच किंवा वस्तू बाहेर ओढू नका.',
          'खोल जखमेवर हळद, तेल किंवा अस्वच्छ कापड लावू नका.',
        ],
      },
    },
  },
  {
    id: 'burns',
    severity: 'urgent',
    specialist: 'Dermatology',
    keywords: [
      'burn', 'scald', 'fire', 'hot water', 'oil splash', 'acid', 'blister', 'electric shock',
      'jal', 'jalan', 'आग', 'जल', 'जलना', 'भाज', 'भाजणे', 'चटका',
    ],
    content: {
      en: {
        title: 'Burns & Scalds Immediate Cooling',
        severityText: 'URGENT — Cool with Running Water for 20 Minutes',
        reply:
          'Start cooling the burned skin immediately under cool running tap water for 15–20 minutes — this prevents deeper skin damage.',
        steps: [
          'Hold the burned area under cool (not ice-cold) running water for 15 to 20 minutes.',
          'Gently remove rings, watches, or loose clothing nearby before swelling starts (do not peel stuck cloth).',
          'Cover loosely with clean plastic cling wrap or a clean lint-free cloth.',
          'Go straight to emergency care if burns cover large areas, face, hands, joints, or involve electricity/chemicals.',
        ],
        doNot: [
          'Do NOT apply ice, toothpaste, butter, ghee, or oil — they trap heat inside the skin.',
          'Do NOT pop burn blisters.',
        ],
      },
      hi: {
        title: 'जलने या झुलसने का तुरंत प्राथमिक उपचार',
        severityText: 'तत्काल उपचार — 20 मिनट तक ठंडे पानी से ठंडा करें',
        reply:
          'जली हुई त्वचा को तुरंत 15–20 मिनट तक नल के सामान्य ठंडे पानी के नीचे रखें ताकि गहरा नुकसान न हो:',
        steps: [
          'जले हिस्से को 15–20 मिनट सामान्य बहते पानी के नीचे रखें।',
          'सूजन आने से पहले अंगूठी या घड़ी उतार दें (चिपके कपड़े न खींचें)।',
          'साफ क्लिंग फिल्म या बिना रोएं वाले साफ कपड़े से हल्के से ढक दें।',
          'चेहरे, हाथ, बड़े हिस्से या करंट/केमिकल के जख्म में तुरंत अस्पताल जाएं।',
        ],
        doNot: [
          'बर्फ, टूथपेस्ट, घी, मक्खन या तेल बिल्कुल न लगाएं।',
          'छालों को न फोड़ें।',
        ],
      },
      mr: {
        title: 'भाजणे किंवा चटका बसणे — प्रथमोपचार',
        severityText: 'तातडीचे — २० मिनिटे थंड पाण्याखाली धरा',
        reply:
          'भाजलेला भाग ताबडतोब १५–२० मिनिटे साध्या थंड वाहत्या पाण्याखाली धरून ठेवा ज्यामुळे त्वचा खोलवर जळणार नाही:',
        steps: [
          'भाजलेला भाग १५–२० मिनिटे साध्या वाहत्या पाण्याखाली ठेवा.',
          'सूज येण्यापूर्वी अंगठी किंवा घड्याळ हळुवार काढा (चिकटलेले कपडे ओढू नका).',
          'स्वच्छ क्लिंग फिल्म किंवा मऊ कापडाने सैलसर झाका.',
          'चेहरा, हात किंवा मोठा भाग भाजल्यास ताबडतोब रुग्णालयात न्या.',
        ],
        doNot: [
          'बर्फ, टूथपेस्ट, तूप, लोणी किंवा तेल अजिबात लावू नका.',
          'फोडांचे तोंड फोडू नका.',
        ],
      },
    },
  },
  {
    id: 'breathing',
    severity: 'critical',
    specialist: 'Pulmonology',
    keywords: [
      'breath', 'asthma', 'wheez', 'inhaler', 'oxygen', 'suffocat', 'shortness of breath', 'spo2',
      'saans', 'dam', 'dama', 'सांस', 'दमा', 'श्वास', 'दम',
    ],
    content: {
      en: {
        title: 'Acute Breathing Trouble / Asthma Attack',
        severityText: 'CRITICAL — Sit Upright & Trigger SOS if Severe',
        reply:
          'Keep the patient sitting upright (never flat) and help them take slow breaths or use their prescribed inhaler while arranging urgent hospital care.',
        steps: [
          'Help the person sit upright leaning slightly forward, hands resting on knees or a table.',
          'Loosen tight neckwear and bring them into fresh air away from smoke or dust.',
          'Assist with 1–2 puffs of their prescribed blue reliever inhaler if carried.',
          'Call 108 / trigger SOS immediately if lips look bluish, speech is broken, or breathing worsens.',
        ],
        doNot: [
          'Do NOT lay a breathless person flat on their back.',
          'Do NOT crowd tightly around them.',
        ],
      },
      hi: {
        title: 'सांस फूलना / अस्थमा अटैक प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — सीधा बैठाएं और गंभीर होने पर 108 कॉल करें',
        reply:
          'सांस फूलने पर रोगी को सीधा बैठाकर आगे झुकाएं और धीरे सांस लेने व रिलीवर इनहेलर लेने में मदद करें:',
        steps: [
          'रोगी को सीधा बैठाकर हल्का आगे की ओर झुकाएं।',
          'गले के कपड़े ढीले करें और धूल/धुएं से दूर ताजी हवा दें।',
          'यदि डॉक्टर द्वारा दिया रिलीवर इनहेलर हो, तो 1–2 पफ लेने में मदद करें।',
          'होंठ नीले पड़ने या बोलने में दिक्कत होने पर तुरंत 108 कॉल करें।',
        ],
        doNot: [
          'रोगी को पीठ के बल सीधा न लिटाएं।',
          'आसपास भीड़ न लगाएं।',
        ],
      },
      mr: {
        title: 'श्वास घेण्यास त्रास / दमा अटॅक — प्रथमोपचार',
        severityText: 'अति-तातडीचे — सरळ बसवा आणि गंभीर असल्यास 108 कॉल करा',
        reply:
          'श्वास घेण्यास त्रास होत असल्यास रुग्णाला सरळ बसवून किंचित पुढे झुकवा आणि हळुवार श्वास घेण्यास मदत करा:',
        steps: [
          'रुग्णाला सरळ बसवून पुढे झुकवा (हात गुडघ्यांवर ठेवून).',
          'कपडे सैल करा आणि धूर किंवा गर्दीपासून दूर मोकळी हवा द्या.',
          'डॉक्टरांनी दिलेला रिलीवर इनहेलर असल्यास १–२ पफ घेण्यास मदत करा.',
          'ओठ निळसर पडल्यास किंवा बोलता न आल्यास तातडीने 108 कॉल करा.',
        ],
        doNot: [
          'दम लागलेल्या रुग्णाला पाठीवर झोपवू नका.',
          'रुग्णाभोवती गर्दी करू नका.',
        ],
      },
    },
  },
  {
    id: 'stroke',
    severity: 'critical',
    specialist: 'Neurology',
    keywords: [
      'stroke', 'paralysis', 'face droop', 'slurred', 'numbness', 'brain', 'weak arm', 'fast',
      'lakwa', 'falij', 'लकवा', 'पक्षाघात', 'चेहरा वाकडा',
    ],
    content: {
      en: {
        title: 'Suspected Stroke — F.A.S.T. Emergency Protocol',
        severityText: 'CRITICAL — Every Minute Matters · Call 108 Now',
        reply:
          'If one side of the face droops, an arm feels weak, or speech is slurred, rush to a stroke-ready hospital immediately and note the exact time symptoms began.',
        steps: [
          'Check FAST: Face drooping? Arm weakness? Speech slurred? Time to call 108 immediately.',
          'Write down the EXACT clock time symptoms started for the emergency neurologist.',
          'Keep the head and shoulders slightly elevated (~20–30°), or place on their side if vomiting/drowsy.',
          'Trigger SOS and transfer immediately without delay.',
        ],
        doNot: [
          'Do NOT give water, food, tea, or aspirin — choking or bleeding risks are high.',
          'Do NOT wait to see if it improves on its own.',
        ],
      },
      hi: {
        title: 'संदिग्ध ब्रेन स्ट्रोक / लकवा (F.A.S.T.) आपातकालीन उपचार',
        severityText: 'अति-आपातकालीन — हर मिनट कीमती है · तुरंत 108 कॉल करें',
        reply:
          'चेहरा टेढ़ा होना, हाथ सुन्न/कमजोर होना या आवाज लड़खड़ाना स्ट्रोक के संकेत हैं। लक्षण का समय नोट कर तुरंत अस्पताल जाएं:',
        steps: [
          'FAST जांचें: चेहरा एक तरफ झुकना, एक हाथ उठ न पाना, बोलने में लड़खड़ाहट।',
          'लक्षण शुरू होने का सटीक समय नोट करें।',
          'सिर व कंधे हल्के ऊंचे रखकर लिटाएं; उल्टी आने पर करवट लिटाएं।',
          'बिना देरी 108 / SOS द्वारा अस्पताल पहुंचें।',
        ],
        doNot: [
          'पानी, खाना या कोई गोली बिल्कुल न दें।',
          'अपने आप ठीक होने का इंतजार न करें।',
        ],
      },
      mr: {
        title: 'स्ट्रोक / पक्षाघाताची शंका (F.A.S.T.) — प्रथमोपचार',
        severityText: 'अति-तातडीचे — प्रत्येक मिनिट महत्त्वाचा आहे · 108 कॉल करा',
        reply:
          'चेहरा वाकडा होणे, एक हात अशक्त होणे किंवा बोलणे अडखळणे ही स्ट्रोकची लक्षणे आहेत. अचूक वेळ नोंदवून ताबडतोब रुग्णालयात न्या:',
        steps: [
          'FAST तपासा: चेहरा एका बाजूला झुकणे, हात वर न राहणे, बोलणे अस्पष्ट होणे.',
          'लक्षणे सुरू झाल्याची अचूक वेळ लिहून ठेवा.',
          'डोके व खांदे किंचित वर ठेवून झोपवा; उलटी येत असल्यास कुशीवर वळवा.',
          'ताबडतोब SOS किंवा 108 द्वारे रुग्णालयात पोहोचा.',
        ],
        doNot: [
          'पाणी, अन्न किंवा कोणतीही गोळी देऊ नका.',
          'वाट पाहत बसू नका.',
        ],
      },
    },
  },
  {
    id: 'fainting',
    severity: 'urgent',
    specialist: 'General Medicine',
    keywords: [
      'faint', 'unconscious', 'dizzy', 'dizziness', 'vertigo', 'low sugar', 'hypoglycemia', 'bp low', 'collapse',
      'behosh', 'chakkar', 'sugar', 'बेहोश', 'चक्कर', 'भोवळ', 'शुगर',
    ],
    content: {
      en: {
        title: 'Fainting, Dizziness or Low Blood Sugar Aid',
        severityText: 'URGENT — Check Breathing & Elevate Legs',
        reply:
          'Help them lie flat safely and elevate their legs slightly to restore blood flow to the head. Never put liquids in an unconscious person’s mouth.',
        steps: [
          'If breathing normally with no neck/back injury, lay them flat and raise legs ~30 cm on a pillow.',
          'Loosen collars and ensure fresh air.',
          'If diabetic, FULLY awake, and able to swallow with shakiness/sweat, give fast sugar (glucose water or sweet juice).',
          'If unresponsive >1 minute, turn onto their side (recovery position) and call 108.',
        ],
        doNot: [
          'Do NOT pour water or medicine into an unconscious person’s mouth.',
          'Do NOT stand up abruptly right after feeling dizzy.',
        ],
      },
      hi: {
        title: 'बेहोशी, चक्कर आना या लो शुगर का प्राथमिक उपचार',
        severityText: 'तत्काल सावधानी — सांस जांचें और पैर ऊपर उठाएं',
        reply:
          'व्यक्ति को सुरक्षित सीधा लिटाएं और मस्तिष्क में रक्त प्रवाह बढ़ाने के लिए पैर हल्के ऊपर उठाएं:',
        steps: [
          'सामान्य सांस चल रही हो तो सीधा लिटाकर पैरों को तकिये पर (~30 सेमी) ऊपर रखें।',
          'कपड़े ढीले करें और ताजी हवा दें।',
          'शुगर कम हो और व्यक्ति पूरी तरह होश में हो, तो ग्लूकोज या मीठा पानी दें।',
          '1 मिनट से ज्यादा होश न आए तो करवट लिटाकर 108 कॉल करें।',
        ],
        doNot: [
          'बेहोश व्यक्ति के मुंह में पानी या कुछ न डालें।',
          'चक्कर के तुरंत बाद झटके से खड़ा न करें।',
        ],
      },
      mr: {
        title: 'भोवळ येणे, चक्कर किंवा कमी शुगर — प्रथमोपचार',
        severityText: 'तातडीचे — श्वास तपासा व पाय थोडे वर ठेवा',
        reply:
          'रुग्णाला सपाट झोपवून दोन्ही पाय किंचित वर ठेवा ज्यामुळे मेंदूकडे रक्तप्रवाह सुरळीत होईल:',
        steps: [
          'श्वास सुरळीत असल्यास सपाट झोपवून पाय उशीवर (~३० सेमी) वर ठेवा.',
          'कपडे सैल करा आणि मोकळी हवा द्या.',
          'मधुमेह असून रुग्ण पूर्ण शुद्धीवर असल्यास ग्लुकोज किंवा गोड सरबत द्या.',
          '१ मिनिटापेक्षा जास्त वेळ शुद्ध न आल्यास कुशीवर झोपवा व 108 कॉल करा.',
        ],
        doNot: [
          'बेशुद्ध व्यक्तीच्या तोंडात पाणी किंवा औषध टाकू नका.',
          'चक्कर आल्यावर लगेच उभे राहू देऊ नका.',
        ],
      },
    },
  },
  {
    id: 'bite_poison',
    severity: 'critical',
    specialist: 'General Medicine',
    keywords: [
      'snake', 'dog bite', 'bite', 'poison', 'chemical', 'scorpion', 'rabies', 'overdose',
      'saanp', 'kutta', 'zeher', 'jahar', 'सांप', 'कुत्ता', 'जहर', 'साप', 'कुत्रा', 'विष', 'दंश',
    ],
    content: {
      en: {
        title: 'Snake Bite, Animal Bite or Poisoning Protocol',
        severityText: 'CRITICAL — Urgent Hospital Antivenom / Rabies / Poison Care',
        reply:
          'Remain calm and seek emergency hospital treatment right away — avoid cutting wounds or unverified folk remedies.',
        steps: [
          'SNAKE BITE: Keep the patient calm and completely still; immobilize the limb below heart level and remove rings/watches.',
          'DOG / ANIMAL BITE: Wash continuously with soap and running tap water for 15 minutes, then visit a hospital for anti-rabies vaccination.',
          'POISON SWALLOWED: Keep the bottle/container for doctors and rush to emergency care immediately.',
        ],
        doNot: [
          'For snake bites: Do NOT cut, suck venom by mouth, or tie tight tourniquets.',
          'For poison: Do NOT force vomiting unless poison control/doctors advise.',
        ],
      },
      hi: {
        title: 'सांप काटना, कुत्ते का काटना या जहर खाने का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत अस्पताल में एंटी-वेनम/इलाज जरूरी है',
        reply:
          'रोगी को शांत रखें और गलत घरेलू तरीकों में समय गंवाए बिना तुरंत अस्पताल पहुंचें:',
        steps: [
          'सांप काटने पर: व्यक्ति को स्थिर रखें, अंगूठी/घड़ी उतार दें और अंग को हृदय से नीचे स्थिर रखें।',
          'कुत्ते के काटने पर: घाव को 15 मिनट साबुन और बहते पानी से धोएं व एंटी-रेबीज टीका लगवाएं।',
          'जहर खाने पर: डिब्बा/बोतल साथ रखकर तुरंत इमरजेंसी जाएं।',
        ],
        doNot: [
          'सांप के घाव को काटें नहीं, मुंह से न चूसें और कसकर रस्सी न बांधें।',
          'जहर पीने पर बिना डॉक्टर सलाह उल्टी न कराएं।',
        ],
      },
      mr: {
        title: 'सर्पदंश, कुत्रा चावणे किंवा विषबाधा — प्रथमोपचार',
        severityText: 'अति-तातडीचे — तात्काळ रुग्णालयात उपचार घ्या',
        reply:
          'रुग्णाला शांत ठेवा आणि चुकीचे गावंढळ उपाय टाळून त्वरित रुग्णालयात न्या:',
        steps: [
          'सर्पदंश: हालचाल अजिबात करू देऊ नका, अंगठी/घड्याळ काढा आणि हात/पाय स्थिर ठेवा.',
          'कुत्रा चावल्यास: जखम १५ मिनिटे साबण व वाहत्या पाण्याने स्वच्छ धुवा आणि रेबीज लसीसाठी रुग्णालयात जा.',
          'विषबाधा: बाटली/पाकीट सोबत घेऊन तातडीने इस्पितळात न्या.',
        ],
        doNot: [
          'सर्पदंशावर जखम कापू नका, तोंडाने विष ओढू नका किंवा घट्ट दोरी बांधू नका.',
          'विष प्यायल्यास जबरदस्ती उलटी करायला लावू नका.',
        ],
      },
    },
  },
  {
    id: 'fracture_head',
    severity: 'urgent',
    specialist: 'Orthopedics',
    keywords: [
      'fracture', 'broken bone', 'sprain', 'head injury', 'accident', 'fall', 'spine', 'neck injury', 'concussion',
      'haddi', 'toot', 'accident', 'sar me chot', 'हड्डी', 'फ्रैक्चर', 'एक्सीडेंट', 'मोच', 'हाड', 'अपघात',
    ],
    content: {
      en: {
        title: 'Fracture, Accident Fall or Head Injury Aid',
        severityText: 'URGENT — Immobilize Injury & Protect Neck/Spine',
        reply:
          'Keep the injured bone or suspected spine/head injury still in the position found while arranging hospital transport.',
        steps: [
          'After an accident or heavy fall with neck/back pain, keep the head and spine completely still and wait for ambulance stretchers.',
          'Support an injured arm/leg in its found position with a padded splint (folded cardboard/magazine) and apply an ice pack wrapped in cloth for 15 mins (if skin intact).',
          'Seek emergency care right away if there is confusion, drowsiness, or repeated vomiting after a head impact.',
        ],
        doNot: [
          'Do NOT try to push or straighten a bent broken bone.',
          'Do NOT lift an accident victim without supporting head and neck.',
        ],
      },
      hi: {
        title: 'हड्डी टूटना (फ्रैक्चर), गिरना या सिर की चोट का उपचार',
        severityText: 'तत्काल सावधानी — चोट वाली जगह को स्थिर रखें',
        reply:
          'टूटी हड्डी या गिरने की चोट में अंग को बिना हिलाए उसी स्थिति में सहारा दें और अस्पताल ले जाएं:',
        steps: [
          'गर्दन या पीठ की चोट होने पर व्यक्ति को बिल्कुल न हिलाएं।',
          'हाथ-पैर को गत्ते के स्प्लिंट से स्थिर करें और त्वचा सही होने पर कपड़े में बर्फ लपेटकर सिंकाई करें।',
          'सिर की चोट के बाद उल्टी या सुस्ती आए तो तुरंत अस्पताल जाएं।',
        ],
        doNot: [
          'टेढ़ी हुई हड्डी को सीधा करने की कोशिश न करें।',
          'सिर/रीढ़ के घायल को झटके से न उठाएं।',
        ],
      },
      mr: {
        title: 'हाड मोडणे (फ्रॅक्चर), अपघात किंवा डोक्याला मार — प्रथमोपचार',
        severityText: 'तातडीचे — जखमी भाग स्थिर ठेवा',
        reply:
          'मोडलेले हाड किंवा मान/पाठीची इजा न हलवता स्थिर ठेवा आणि सुरक्षितपणे रुग्णालयात न्या:',
        steps: [
          'मान किंवा पाठीला इजा असल्यास रुग्णाला अजिबात हलवू नका.',
          'जखमी हात किंवा पायाला पुठ्ठ्याचा आधार देऊन स्थिर करा आणि कापडात बर्फ गुंडाळून शेक द्या.',
          'डोक्याला मार लागून उलटी किंवा गुंगी आल्यास तातडीने रुग्णालयात जा.',
        ],
        doNot: [
          'वाकलेले हाड स्वतः सरळ करण्याचा प्रयत्न करू नका.',
          'मान व पाठीला आधार दिल्याशिवाय उचलू नका.',
        ],
      },
    },
  },
  {
    id: 'seizure_heat',
    severity: 'urgent',
    specialist: 'Neurology',
    keywords: [
      'seizure', 'fits', 'epilepsy', 'convulsion', 'heatstroke', 'sunstroke', 'shaking',
      'daura', 'mirgi', 'loo', 'दौरा', 'मिर्गी', 'लू', 'फिट्स', 'आकडी', 'उष्माघात',
    ],
    content: {
      en: {
        title: 'Seizure (Fits) or Heatstroke Aid',
        severityText: 'URGENT — Protect Head, Side Position & Safe Cooling',
        reply:
          'During a seizure, protect the head and turn them gently onto one side. Never place anything inside the mouth.',
        steps: [
          'SEIZURE: Move sharp objects away, cushion the head, gently turn the person onto one side, and time the episode (call 108 if >5 minutes).',
          'HEATSTROKE: Move to shade/cool air, loosen clothes, and cool neck, armpits, and forehead with wet cloths.',
          'Offer small sips of water/ORS only after they are fully awake and alert.',
        ],
        doNot: [
          'Do NOT put spoons, cloth, shoes, or fingers in the mouth during fits, and do NOT hold limbs down forcibly.',
        ],
      },
      hi: {
        title: 'मिर्गी (दौरा) या लू लगने का प्राथमिक उपचार',
        severityText: 'तत्काल उपचार — सिर बचाएं व करवट लिटाएं',
        reply:
          'दौरे के समय व्यक्ति को चोट से बचाएं, सुरक्षित करवट लिटाएं और मुंह में कुछ न डालें:',
        steps: [
          'दौरा आने पर आसपास से नुकीली चीजें हटाएं, सिर के नीचे तकिया रखें और करवट लिटाएं (5 मिनट से ज्यादा चले तो 108 कॉल करें)।',
          'लू लगने पर छाया में लाएं, कपड़े हल्के करें और गीले कपड़े से पट्टियां रखें।',
          'पूरी तरह होश में आने के बाद ही पानी या ORS दें।',
        ],
        doNot: [
          'मुंह में चम्मच, कपड़ा या उंगली बिल्कुल न डालें और हाथ-पैर जबरदस्ती न दबाएं।',
        ],
      },
      mr: {
        title: 'फिट्स (आकडी) किंवा उष्माघात — प्रथमोपचार',
        severityText: 'तातडीचे — डोक्याचे रक्षण करा व कुशीवर वळवा',
        reply:
          'फिट्स येत असताना डोक्याखाली मऊ कापड ठेवा, रुग्णाला एका कुशीवर वळवा आणि तोंडात काहीही टाकू नका:',
        steps: [
          'आकडी आल्यास आजूबाजूच्या कठीण वस्तू बाजूला करा व रुग्णाला कुशीवर वळवा (५ मिनिटांपेक्षा जास्त चालल्यास 108 कॉल करा).',
          'उष्माघातात सावलीत आणा, कपडे सैल करा आणि ओल्या कापडाने शरीर थंड करा.',
          'पूर्ण शुद्धीवर आल्यानंतरच थोडे पाणी किंवा ORS द्या.',
        ],
        doNot: [
          'तोंडात चमचा, कापड किंवा बोट घालू नका आणि हात-पाय घट्ट धरून ठेवू नका.',
        ],
      },
    },
  },
];

const GREETING_WORDS = ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'help', 'नमस्ते', 'नमस्कार', 'हॅलो'];
const THANKS_WORDS = ['thank', 'thanks', 'dhanyawad', 'shukriya', 'ok', 'okay', 'got it', 'धन्यवाद', 'थँक्यू'];

function matchesKeyword(normalizedText, kw) {
  const cleanKw = String(kw || '').toLowerCase().trim();
  if (!cleanKw) return false;
  // Require word boundaries for short ASCII terms so "loo" never matches "blood" or "cut" matches "acute"
  if (/^[a-z0-9]+$/.test(cleanKw) && cleanKw.length <= 5) {
    const escaped = cleanKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(normalizedText);
  }
  return normalizedText.includes(cleanKw);
}

export function getFirstAidGuidance(userInput, lang = 'en') {
  const safeLang = ['en', 'hi', 'mr'].includes(lang) ? lang : 'en';
  const raw = String(userInput || '').trim();
  const normalized = raw.toLowerCase();

  // Check matching website navigation intents
  const matchedNavs = [];
  for (const nav of SITE_NAV_INTENTS) {
    if (nav.keywords.some((kw) => matchesKeyword(normalized, kw))) {
      matchedNavs.push(nav);
    }
  }

  // Check best matching medical/first-aid protocol
  let bestProtocol = null;
  let bestScore = 0;
  for (const protocol of PROTOCOLS) {
    let score = 0;
    for (const kw of protocol.keywords) {
      if (matchesKeyword(normalized, kw)) {
        score += kw.length >= 6 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestProtocol = protocol;
    }
  }

  // Case 1: Medical / Primary Care match (optionally combined with website links)
  if (bestProtocol) {
    const localized = bestProtocol.content[safeLang];
    const extraLinks = matchedNavs.flatMap((n) => n.links);
    const defaultLinks = [
      {
        page: 'book-appointment',
        params: { specialization: bestProtocol.specialist },
        label: {
          en: `Book ${bestProtocol.specialist}`,
          hi: `${bestProtocol.specialist} बुक करें`,
          mr: `${bestProtocol.specialist} बुक करा`,
        },
        kind: 'primary',
      },
      {
        page: 'hospitals',
        label: {
          en: 'Nearest Hospitals',
          hi: 'नजदीकी अस्पताल',
          mr: 'जवळची रुग्णालये',
        },
        kind: 'secondary',
      },
    ];

    const dedupLinks = [];
    const seen = new Set();
    for (const l of [...defaultLinks, ...extraLinks]) {
      if (!seen.has(l.page)) {
        seen.add(l.page);
        dedupLinks.push({
          page: l.page,
          params: l.params || {},
          label: l.label[safeLang] || l.label.en,
          kind: l.kind,
        });
      }
    }

    return {
      protocolId: bestProtocol.id,
      severity: bestProtocol.severity,
      specialist: bestProtocol.specialist,
      title: localized.title,
      severityText: localized.severityText,
      reply: localized.reply,
      steps: localized.steps,
      doNot: localized.doNot,
      navLinks: dedupLinks.slice(0, 3),
    };
  }

  // Case 2: Pure website navigation / portal assistance query
  if (matchedNavs.length > 0) {
    const primaryNav = matchedNavs[0];
    const allLinks = [];
    const seen = new Set();
    for (const nav of matchedNavs) {
      for (const l of nav.links) {
        if (!seen.has(l.page)) {
          seen.add(l.page);
          allLinks.push({
            page: l.page,
            params: l.params || {},
            label: l.label[safeLang] || l.label.en,
            kind: l.kind,
          });
        }
      }
    }

    return {
      protocolId: primaryNav.id,
      severity: 'guide',
      specialist: null,
      title:
        safeLang === 'hi'
          ? 'Vitality वेबसाइट मार्गदर्शन'
          : safeLang === 'mr'
            ? 'Vitality वेबसाइट मार्गदर्शन'
            : 'Vitality Website Guide',
      severityText:
        safeLang === 'hi'
          ? 'त्वरित नेविगेशन'
          : safeLang === 'mr'
            ? 'त्वरित नेव्हिगेशन'
            : 'QUICK PORTAL NAVIGATION',
      reply: primaryNav.reply[safeLang] || primaryNav.reply.en,
      steps: [],
      doNot: [],
      navLinks: allLinks.slice(0, 3),
    };
  }

  // Case 3: Greeting or Thanks
  if (THANKS_WORDS.some((w) => normalized === w || normalized.startsWith(`${w} `))) {
    return {
      protocolId: 'thanks',
      severity: 'guide',
      specialist: null,
      title:
        safeLang === 'hi'
          ? 'आपका स्वागत है — 24×7 सहायता उपलब्ध'
          : safeLang === 'mr'
            ? 'स्वागत आहे — २४×७ मदत उपलब्ध'
            : 'You’re Welcome — Here 24×7',
      severityText:
        safeLang === 'hi' ? 'सहायता सक्रिय' : safeLang === 'mr' ? 'मदत सक्रिय' : '24×7 CARE ACTIVE',
      reply:
        safeLang === 'hi'
          ? 'ध्यान रखें! यदि कोई नया लक्षण दिखे या आप डॉक्टर/अस्पताल/रक्तदाता खोजना चाहें, तो बस यहीं पूछें।'
          : safeLang === 'mr'
            ? 'काळजी घ्या! कोणतीही नवीन लक्षणे दिसल्यास किंवा डॉक्टर/रुग्णालय/रक्तदाता शोधायचा असल्यास येथे विचारा.'
            : 'Take care and stay safe! Ask me anytime if new symptoms appear or if you want help booking a doctor or finding a nearby hospital.',
      steps: [],
      doNot: [],
      navLinks: [
        {
          page: 'book-appointment',
          label:
            safeLang === 'hi'
              ? 'अपॉइंटमेंट बुक करें'
              : safeLang === 'mr'
                ? 'अपॉइंटमेंट बुक करा'
                : 'Book Appointment',
          kind: 'primary',
        },
        {
          page: 'user-dashboard',
          label:
            safeLang === 'hi'
              ? 'मेरा डैशबोर्ड'
              : safeLang === 'mr'
                ? 'माझे डॅशबोर्ड'
                : 'My Dashboard',
          kind: 'secondary',
        },
      ],
    };
  }

  const isGreeting = GREETING_WORDS.some((w) => normalized === w || normalized.startsWith(`${w} `));
  const fallbackReply = isGreeting
    ? {
        en: 'Hello! I can give you immediate primary remedies (e.g. fever, cold, stomach ache), emergency first-aid steps (chest pain, burns, bleeding), and direct links to any section of Vitality.',
        hi: 'नमस्ते! मैं आपको बुखार, सर्दी, पेट दर्द के प्राथमिक घरेलू उपाय, आपातकालीन प्राथमिक उपचार और Vitality वेबसाइट के सही पेज पर जाने में तुरंत मदद कर सकता हूँ।',
        mr: 'नमस्कार! मी तुम्हाला ताप, सर्दी, पोटदुखीचे प्राथमिक उपाय, तातडीचा प्रथमोपचार आणि Vitality वेबसाइटवरील योग्य पेजवर जाण्यास लगेच मदत करू शकतो.',
      }
    : {
        en: `I received "${raw}". Tell me the exact symptom (like "fever", "cough", "stomach pain", "burn", "chest pain") for primary care steps, or ask where to book a doctor, find nearest hospitals, or request blood/medicine aid.`,
        hi: `मैंने आपका संदेश "${raw}" पढ़ा। कृपया सटीक लक्षण लिखें (जैसे "बुखार", "खांसी", "पेट दर्द", "जलना", "सीने में दर्द") या पूछें कि डॉक्टर, नजदीकी अस्पताल या रक्तदाता कैसे खोजें।`,
        mr: `मला तुमचा संदेश "${raw}" मिळाला. कृपया नेमकी लक्षणे लिहा (उदा. "ताप", "खोकला", "पोटदुखी", "भाजणे", "छातीत दुखणे") किंवा डॉक्टर, जवळचे रुग्णालय अथवा रक्तदाता कसा शोधायचा ते विचारा.`,
      };

  return {
    protocolId: 'general',
    severity: 'guide',
    specialist: 'General Medicine',
    title:
      safeLang === 'hi'
        ? 'Vitality 24×7 स्वास्थ्य व वेबसाइट सहायक'
        : safeLang === 'mr'
          ? 'Vitality २४×७ आरोग्य व वेबसाइट सहाय्यक'
          : 'Vitality 24×7 Health & Site Assistant',
    severityText:
      safeLang === 'hi'
        ? 'प्राथमिक सलाह और मार्गदर्शन'
        : safeLang === 'mr'
          ? 'प्राथमिक सल्ला आणि मार्गदर्शन'
          : 'PRIMARY CARE & SITE GUIDE',
    reply: fallbackReply[safeLang],
    steps: [
      safeLang === 'hi'
        ? 'लक्षण बताएं (जैसे: "मुझे बुखार है क्या करूं?", "गले में खराश", "पेट दर्द", "जल गया")।'
        : safeLang === 'mr'
          ? 'लक्षणे सांगा (उदा. "मला ताप आहे काय करावे?", "घसा दुखतोय", "पोटदुखी", "भाजले").'
          : 'Describe symptoms (e.g., "I have fever", "sore throat", "stomach pain", "burn", "chest pain").',
      safeLang === 'hi'
        ? 'या नीचे दिए बटन से सीधे अपॉइंटमेंट, नजदीकी अस्पताल या रक्तदाता पेज पर जाएं।'
        : safeLang === 'mr'
          ? 'किंवा खालील बटणावरून थेट अपॉइंटमेंट, जवळचे रुग्णालय किंवा रक्तदाता पेजवर जा.'
          : 'Or jump directly using the website shortcuts below.',
    ],
    doNot: [],
    navLinks: [
      {
        page: 'book-appointment',
        label:
          safeLang === 'hi'
            ? 'डॉक्टर अपॉइंटमेंट'
            : safeLang === 'mr'
              ? 'डॉक्टर अपॉइंटमेंट'
              : 'Book Doctor',
        kind: 'primary',
      },
      {
        page: 'hospitals',
        label:
          safeLang === 'hi'
            ? 'नजदीकी अस्पताल'
            : safeLang === 'mr'
              ? 'जवळची रुग्णालये'
              : 'Nearest Hospitals',
        kind: 'secondary',
      },
      {
        page: 'medical-assistance',
        label:
          safeLang === 'hi'
            ? 'दवा / रक्त सहायता'
            : safeLang === 'mr'
              ? 'औषध / रक्त मदत'
              : 'Medical / Blood Aid',
        kind: 'secondary',
      },
    ],
  };
}
