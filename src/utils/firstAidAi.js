// Simulated 24x7 Emergency First-Aid & Triage Knowledge Base (Frontend Demo)
// Provides temporary stabilization guidance before reaching a hospital.

export const EMERGENCY_QUICK_PROMPTS = [
  {
    id: 'chest_pain',
    query: 'Chest pain & sweating',
    label: { en: 'Chest Pain', hi: 'सीने में दर्द', mr: 'छातीत दुखणे' },
  },
  {
    id: 'bleeding',
    query: 'Heavy bleeding from cut',
    label: { en: 'Heavy Bleeding', hi: 'तेज खून बहना', mr: 'तीव्र रक्तस्त्राव' },
  },
  {
    id: 'burns',
    query: 'Skin burn or scald',
    label: { en: 'Burns / Scald', hi: 'जलना / झुलसना', mr: 'भाजणे / चटका' },
  },
  {
    id: 'choking',
    query: 'Person is choking',
    label: { en: 'Choking', hi: 'गला घुटने / अटकना', mr: 'घशात अडकणे' },
  },
  {
    id: 'breathing',
    query: 'Breathing trouble / asthma',
    label: { en: 'Breathing Issue', hi: 'सांस फूलना', mr: 'श्वास घेण्यास त्रास' },
  },
  {
    id: 'fainting',
    query: 'Fainting / dizziness / low sugar',
    label: { en: 'Fainting / Low Sugar', hi: 'चक्कर / बेहोशी', mr: 'भोवळ / चक्कर येणे' },
  },
  {
    id: 'stroke',
    query: 'Face drooping / stroke signs',
    label: { en: 'Stroke (FAST)', hi: 'स्ट्रोक के लक्षण', mr: 'स्ट्रोकची लक्षणे' },
  },
  {
    id: 'bite_poison',
    query: 'Snake bite / dog bite / poison',
    label: { en: 'Bite / Poison', hi: 'काटना / जहर', mr: 'दंश / विषबाधा' },
  },
  {
    id: 'fracture_head',
    query: 'Fracture or fall injury',
    label: { en: 'Fracture / Fall', hi: 'फ्रैक्चर / चोट', mr: 'हाड मोडणे / पडणे' },
  },
  {
    id: 'seizure_fever',
    query: 'Seizure / high fever / heatstroke',
    label: { en: 'Seizure / Fever', hi: 'दौरा / तेज बुखार', mr: 'फिट्स / जास्त ताप' },
  },
];

const PROTOCOLS = [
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
        summary: 'Stop all physical activity immediately and stay calm while ambulance or transport arrives.',
        steps: [
          'Have the person sit upright or semi-reclined (knees slightly bent) — do not let them walk or climb stairs.',
          'Loosen tight collars, belts, or clothing so breathing stays comfortable.',
          'If they have prescribed nitroglycerin, help them take it as directed. If alert and NOT allergic (and no stomach ulcer/bleeding), chew 1 regular aspirin (300–325 mg) unless told otherwise by a doctor.',
          'Keep monitoring consciousness and breathing; be ready to start hands-only CPR if they become unresponsive and stop breathing normally.',
        ],
        doNot: [
          'Do NOT drive yourself to the hospital or exert energy walking.',
          'Do NOT ignore pain lasting more than 5 minutes or radiating to arm, neck, jaw, or back.',
        ],
      },
      hi: {
        title: 'सीने में दर्द / संदिग्ध हार्ट अटैक प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत 108 कॉल करें और SOS भेजें',
        summary: 'अस्पताल या एम्बुलेंस आने तक तुरंत सारी शारीरिक गतिविधि रोक दें और शांत बैठें।',
        steps: [
          'रोगी को आराम से बैठने की स्थिति में रखें (घुटने हल्के मुड़े हुए); उन्हें चलने या सीढ़ियाँ चढ़ने न दें।',
          'गले के बटन, टाई या बेल्ट ढीले कर दें ताकि सांस लेने में आसानी हो।',
          'यदि डॉक्टर द्वारा दी गई नाइट्रोग्लिसरीन दवा पास हो तो लें। यदि रोगी होश में है और एस्पिरिन से एलर्जी नहीं है, तो डॉक्टर से संपर्क होने तक 1 एस्पिरिन (300 mg) चबाने पर विचार करें।',
          'सांस और होश पर लगातार नजर रखें; यदि व्यक्ति बेहोश हो जाए और सांस रुक जाए तो तुरंत CPR शुरू करें।',
        ],
        doNot: [
          'रोगी को खुद गाड़ी चलाकर अस्पताल न जाने दें।',
          'हाथ, जबड़े या पीठ तक फैलते दर्द को गैस समझकर नजरअंदाज न करें।',
        ],
      },
      mr: {
        title: 'छातीत दुखणे / हृदयविकाराची शंका — प्रथमोपचार',
        severityText: 'अति-तातडीचे — ताबडतोब 108 वर कॉल करा आणि SOS पाठवा',
        summary: 'रुग्णालयात पोहोचेपर्यंत सर्व शारीरिक हालचाली ताबडतोब थांबवा आणि शांत बसा.',
        steps: [
          'रुग्णाला आरामदायी स्थितीत बसवून ठेवा (गुडघे किंचित वाकलेले); त्यांना चालू किंवा जिने चढू देऊ नका.',
          'कपड्यांची कॉलर, बेल्ट सैल करा जेणेकरून श्वास घेणे सोपे होईल.',
          'डॉक्टरांनी दिलेली नायट्रोग्लिसरीन गोळी असल्यास द्या. रुग्ण शुद्धीवर असल्यास व ॲलर्जी नसल्यास डॉक्टर सल्ल्यानुसार १ ॲस्पिरिन (300 mg) चावण्यास देऊ शकता.',
          'शुद्ध आणि श्वासावर सतत लक्ष ठेवा; श्वास थांबल्यास तातडीने CPR सुरू करा.',
        ],
        doNot: [
          'रुग्णाने स्वतः गाडी चालवू नये किंवा चालण्याचा ताण घेऊ नये.',
          'डावा हात, जबडा किंवा पाठीकडे पसरणाऱ्या दुखण्याकडे दुर्लक्ष करू नका.',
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
        summary: 'Help clear the blocked airway quickly depending on whether the person can cough or speak.',
        steps: [
          'Ask "Are you choking?" If they can cough forcefully, encourage them to keep coughing — do not slap their back while coughing effectively.',
          'If they CANNOT cough, speak, or breathe: stand beside/behind them, lean them forward, and give up to 5 firm back blows between the shoulder blades using the heel of your hand.',
          'If still blocked, stand behind them, place a fist just above the belly button (below the ribcage), grasp with your other hand, and give up to 5 quick inward-and-upward abdominal thrusts (Heimlich maneuver).',
          'Alternate 5 back blows and 5 abdominal thrusts until the object comes out or emergency help arrives.',
        ],
        doNot: [
          'Do NOT reach blindly into the throat with fingers (it can push the object deeper).',
          'For pregnant women or infants, do NOT use abdominal thrusts — use chest thrusts (or infant back blows/chest compressions).',
        ],
      },
      hi: {
        title: 'गले में कुछ फंसने (चोकिंग) का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत सहायता करें और 108 कॉल करें',
        summary: 'यदि व्यक्ति बोल या खांस नहीं पा रहा है, तो तुरंत वायुमार्ग साफ करने की मदद करें।',
        steps: [
          'यदि व्यक्ति जोर से खांस पा रहा है, तो उसे लगातार खांसते रहने को कहें।',
          'यदि वह खांस, बोल या सांस नहीं ले पा रहा है: आगे की ओर झुकाएं और कंधों के बीच पीठ पर हथेली से 5 तेज थपकियाँ (Back Blows) दें।',
          'यदि फिर भी न निकले: पीछे खड़े होकर नाभि से ठीक ऊपर मुट्ठी रखें और दूसरे हाथ से पकड़कर अंदर व ऊपर की ओर 5 तेज दबाव (Heimlich) दें।',
          'वस्तु बाहर आने या मदद पहुंचने तक 5 पीठ थपकियाँ और 5 पेट दबाव बारी-बारी से दोहराएं।',
        ],
        doNot: [
          'गले में अंधाधुंध उंगली न डालें, इससे फंसी चीज और नीचे जा सकती है।',
          'गर्भवती महिलाओं या शिशुओं के पेट पर दबाव न डालें।',
        ],
      },
      mr: {
        title: 'घशात अडकणे (चोकिंग) — तात्काळ प्रथमोपचार',
        severityText: 'अति-तातडीचे — ताबडतोब मदत करा आणि 108 वर कॉल करा',
        summary: 'जर व्यक्ती खोकू किंवा बोलू शकत नसेल, तर तातडीने श्वसनमार्ग मोकळा करा.',
        steps: [
          'जर व्यक्ती जोरात खोकत असेल, तर तिला खोकत राहण्यास सांगा.',
          'जर व्यक्ती बोलू, खोकू किंवा श्वास घेऊ शकत नसेल: पुढे वाकवून दोन्ही खांद्यांच्या मधोमध तळहाताने ५ जोरदार धपके (Back Blows) द्या.',
          'तरीही अडकलेले न निघाल्यास: मागून उभे राहून बेंबीच्या वर मूठ ठेवा आणि दुसऱ्या हाताने पकडून आत आणि वरच्या दिशेने ५ वेगाने दाब (Heimlich) द्या.',
          'अडकलेली वस्तू निघेपर्यंत किंवा मदत येईपर्यंत ५ धपके व ५ दाब आलटून-पालटून करा.',
        ],
        doNot: [
          'घशात आंधळेपणाने बोट घालू नका — वस्तू आणखी आत ढकलली जाऊ शकते.',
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
      'bleed', 'blood', 'cut', 'wound', 'gash', 'laceration', 'hemorrhage', 'nosebleed',
      'khoon', 'kat', 'zakhm', 'खून', 'रक्त', 'रक्तस्त्राव', 'जखम', 'कापले', 'चोट',
    ],
    content: {
      en: {
        title: 'Severe Bleeding & Wound Control',
        severityText: 'CRITICAL — Apply Direct Pressure & Seek Hospital Care',
        summary: 'Prevent blood loss immediately with steady firm pressure until medical help reaches you.',
        steps: [
          'Wear clean gloves or use a clean folded cloth/gauze and press FIRMLY and continuously directly onto the bleeding wound.',
          'If there is no suspected fracture, gently raise the injured arm or leg above heart level while maintaining pressure.',
          'If blood soaks through the cloth, do NOT lift it — place fresh cloth/pads directly on top and keep pressing hard for at least 10 minutes.',
          'Lay the patient flat, cover with a light blanket to prevent shock/chill, and transfer to an emergency room immediately.',
        ],
        doNot: [
          'Do NOT pull out any glass, knife, or embedded object — press around the edges instead.',
          'Do NOT wash deep spurting wounds aggressively or apply turmeric, coffee, or dirty cloth.',
        ],
      },
      hi: {
        title: 'तेज रक्तस्राव (खून बहना) रोकने का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — सीधा दबाव बनाएं और अस्पताल जाएं',
        summary: 'अस्पताल पहुंचने तक खून के नुकसान को रोकने के लिए लगातार दबाव बनाए रखें।',
        steps: [
          'साफ कपड़े या गॉज की मोटी तह लेकर सीधे घाव पर मजबूती से लगातार दबाए रखें।',
          'यदि हड्डी टूटने की आशंका न हो, तो घायल हाथ या पैर को हृदय के स्तर से थोड़ा ऊपर उठाएं।',
          'यदि कपड़ा खून से भीग जाए, तो उसे हटाएं नहीं — उसके ऊपर ही दूसरा साफ कपड़ा रखकर कम से कम 10 मिनट दबाव रखें।',
          'रोगी को सीधा लिटाएं, हल्की चादर ओढ़ाएं और तुरंत नजदीकी ट्रॉमा सेंटर ले जाएं।',
        ],
        doNot: [
          'घाव में फंसी कोई कील, कांच या वस्तु बाहर न खींचें; उसके किनारों पर दबाव दें।',
          'गहरे घाव पर हल्दी, तेल, मिट्टी या गंदा कपड़ा न लगाएं।',
        ],
      },
      mr: {
        title: 'तीव्र रक्तस्त्राव रोखण्यासाठी प्रथमोपचार',
        severityText: 'अति-तातडीचे — थेट दाब द्या आणि रुग्णालयात न्या',
        summary: 'डॉक्टरी मदत मिळेपर्यंत रक्तस्त्राव थांबवण्यासाठी घट्ट दाब कायम ठेवा.',
        steps: [
          'स्वच्छ कापडाची घडी किंवा गॉझ जखमेवर ठेवून दोन्ही हातांनी घट्ट व सतत दाबून धरा.',
          'हाड मोडल्याची शंका नसल्यास, जखमी हात किंवा पाय हृदयाच्या पातळीपेक्षा थोडा वर उचला.',
          'कापड रक्ताने भिजल्यास ते काढू नका — त्यावरच दुसरे स्वच्छ कापड ठेवून किमान १० मिनिटे दाब कायम ठेवा.',
          'रुग्णाला सपाट झोपवा, थंडी वाजू नये म्हणून हलके पांघरूण घाला आणि तातडीने इस्पितळात न्या.',
        ],
        doNot: [
          'जखमेत अडकलेली काच किंवा कोणतीही वस्तू बाहेर ओढू नका.',
          'खोल जखमेवर हळद, तेल किंवा अस्वच्छ पदार्थ लावू नका.',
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
        severityText: 'URGENT — Cool Immediately for 20 Minutes',
        summary: 'Rapidly cooling the skin with cool running water stops deeper tissue damage.',
        steps: [
          'Hold the burned area under cool (NOT ice-cold) running tap water for 15 to 20 minutes.',
          'Gently remove rings, watches, or loose clothing near the area BEFORE swelling begins (do NOT peel stuck fabric).',
          'After cooling, cover the burn loosely with clean plastic cling film or a clean, lint-free damp cloth.',
          'For large burns, face/hand burns, chemical/electrical burns, or children, go to an emergency unit immediately.',
        ],
        doNot: [
          'Do NOT apply ice, butter, ghee, toothpaste, oil, or raw egg — they trap heat and cause infection.',
          'Do NOT pop or burst burn blisters.',
        ],
      },
      hi: {
        title: 'जलने या झुलसने का तुरंत प्राथमिक उपचार',
        severityText: 'तत्काल उपचार — 20 मिनट तक ठंडे पानी से ठंडा करें',
        summary: 'तुरंत बहते हुए सामान्य ठंडे पानी से धोने से त्वचा के अंदर की क्षति रुकती है।',
        steps: [
          'जले हुए हिस्से को 15 से 20 मिनट तक सामान्य ठंडे (बर्फ वाले नहीं) बहते नल के पानी के नीचे रखें।',
          'सूजन आने से पहले अंगूठी, घड़ी या ढीले कपड़े सावधानी से हटा दें (चिपके कपड़े न खींचें)।',
          'ठंडा करने के बाद जख्म को साफ क्लिंग फिल्म या बिना रोएं वाले साफ कपड़े से हल्के से ढक दें।',
          'चेहरे, हाथ, बड़े हिस्से, बिजली या केमिकल से जलने पर तुरंत अस्पताल जाएं।',
        ],
        doNot: [
          'बर्फ, टूथपेस्ट, घी, मक्खन, तेल या स्याही बिल्कुल न लगाएं — इससे गर्मी अंदर बंद होती है और संक्रमण बढ़ता है।',
          'बने हुए छालों को फोड़ें नहीं।',
        ],
      },
      mr: {
        title: 'भाजणे किंवा चटका बसणे — प्रथमोपचार',
        severityText: 'तातडीचे — २० मिनिटे थंड पाण्याखाली धरा',
        summary: 'त्वरित साध्या थंड वाहत्या पाण्याने थंडावा दिल्यास त्वचेचे खोल नुकसान टळते.',
        steps: [
          'भाजलेला भाग १५ ते २० मिनिटे साध्या थंड (बर्फाचे नव्हे) वाहत्या पाण्याखाली ठेवा.',
          'सूज येण्यापूर्वी जवळची अंगठी, घड्याळ किंवा सैल कपडे हळुवार काढा (चिकटलेले कपडे ओढू नका).',
          'थंड केल्यानंतर जखम स्वच्छ क्लिंग फिल्म किंवा स्वच्छ मऊ कापडाने सैलसर झाका.',
          'चेहरा, हात, मोठा भाग, वीज किंवा रसायनामुळे भाजल्यास ताबडतोब रुग्णालयात न्या.',
        ],
        doNot: [
          'बर्फ, टूथपेस्ट, तूप, लोणी किंवा तेल लावू नका — त्यामुळे उष्णता आत अडकते आणि जंतुसंसर्ग होतो.',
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
        severityText: 'CRITICAL — Keep Upright & Call 108 if Severe',
        summary: 'Positioning upright and steady paced breathing help open airways until medical care arrives.',
        steps: [
          'Help the person sit upright leaning slightly forward (tripod position, hands resting on knees or a table).',
          'Loosen tight neckwear and ensure fresh air circulation (move away from smoke, dust, or triggers).',
          'If they carry a prescribed blue reliever inhaler (e.g., salbutamol), help them take 1–2 puffs slowly through a spacer if available.',
          'Guide slow, calm breaths: inhale through the nose, purse lips gently and exhale slowly. Call 108 immediately if lips turn bluish or speaking full sentences becomes impossible.',
        ],
        doNot: [
          'Do NOT lay a breathless person flat on their back.',
          'Do NOT give sedatives or crowd tightly around them.',
        ],
      },
      hi: {
        title: 'सांस फूलना / अस्थमा अटैक प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — सीधा बैठाएं और गंभीर होने पर 108 कॉल करें',
        summary: 'सीधी बैठने की मुद्रा और शांत सांस लेने से अस्पताल पहुंचने तक मदद मिलती है।',
        steps: [
          'रोगी को सीधा बैठाकर हल्का आगे की ओर झुकाएं (हाथ घुटनों या मेज पर टिकाकर)।',
          'गले के कपड़े ढीले करें और धूल, धुएं या भीड़ से हटाकर ताजी हवा दें।',
          'यदि उनके पास डॉक्टर द्वारा दिया गया रिलीवर इनहेलर है, तो निर्देशानुसार 1–2 पफ लेने में मदद करें।',
          'उन्हें शांत रहकर धीरे-धीरे सांस लेने में मदद करें। यदि होंठ नीले पड़ें या बोलना मुश्किल हो तो तुरंत 108 कॉल करें।',
        ],
        doNot: [
          'सांस की तकलीफ में रोगी को पीठ के बल सीधा न लिटाएं।',
          'बिना डॉक्टर सलाह कोई नींद या भारी दवा न दें।',
        ],
      },
      mr: {
        title: 'श्वास घेण्यास त्रास / दमा अटॅक — प्रथमोपचार',
        severityText: 'अति-तातडीचे — सरळ बसवा आणि गंभीर असल्यास 108 कॉल करा',
        summary: 'पुढे झुकून सरळ बसल्याने आणि शांत श्वासोच्छ्वासामुळे रुग्णालयात जाईपर्यंत श्वसनमार्ग मोकळा राहतो.',
        steps: [
          'रुग्णाला सरळ बसवून किंचित पुढे झुकवा (हात गुडघ्यांवर किंवा टेबलावर ठेवून).',
          'गळ्याभोवतीचे कपडे सैल करा आणि धूर, धूळ किंवा गर्दीपासून दूर मोकळी हवा द्या.',
          'त्यांच्याकडे डॉक्टरांनी दिलेला रिलीवर इनहेलर असल्यास १–२ पफ घेण्यास मदत करा.',
          'शांतपणे हळूहळू श्वास घेण्यास सांगा. ओठ निळसर पडल्यास किंवा बोलता न आल्यास तातडीने 108 वर कॉल करा.',
        ],
        doNot: [
          'दम लागलेल्या रुग्णाला पाठीवर सपाट झोपवू नका.',
          'रुग्णाभोवती गर्दी करू नका किंवा झोपेची औषधे देऊ नका.',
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
      'lakwa', 'falij', 'लकवा', 'पक्षाघात', 'चेहरा वाकडा', 'बोलता',
    ],
    content: {
      en: {
        title: 'Suspected Stroke — F.A.S.T. Emergency Protocol',
        severityText: 'CRITICAL — Every Minute Matters · Call 108 Now',
        summary: 'Quickly check Face, Arm, Speech and note the exact time symptoms started for hospital doctors.',
        steps: [
          'Perform FAST check: Face drooping on one side? Arm weakness when lifting both arms? Speech slurred or confused?',
          'Note the EXACT time symptoms first began — emergency clot-busting treatment depends heavily on this timestamp.',
          'Lay the person down with head and shoulders slightly raised (~20–30°) or on their side if drowsy/vomiting.',
          'Rush immediately to a stroke-ready hospital or trigger Emergency SOS now.',
        ],
        doNot: [
          'Do NOT give water, food, tea, or aspirin — swallowing may be impaired and risk choking or bleeding.',
          'Do NOT wait to see if symptoms "pass on their own."',
        ],
      },
      hi: {
        title: 'संदिग्ध ब्रेन स्ट्रोक / लकवा (F.A.S.T.) आपातकालीन उपचार',
        severityText: 'अति-आपातकालीन — हर मिनट कीमती है · तुरंत 108 कॉल करें',
        summary: 'लक्षण शुरू होने का सटीक समय नोट करें और तुरंत स्ट्रोक-तैयार अस्पताल पहुंचें।',
        steps: [
          'FAST जांच करें: क्या चेहरा एक तरफ टेढ़ा हो रहा है? क्या एक हाथ कमजोर है? क्या बोलने में लड़खड़ाहट है?',
          'लक्षण शुरू होने का सटीक समय (घड़ी देखकर) लिख लें — अस्पताल में इलाज के लिए यह बेहद जरूरी है।',
          'व्यक्ति को सिर व कंधे हल्के ऊंचे रखकर लिटाएं; उल्टी या सुस्ती होने पर करवट लिटाएं।',
          'बिना देरी तुरंत एम्बुलेंस या SOS द्वारा न्यूरो/इमरजेंसी अस्पताल ले जाएं।',
        ],
        doNot: [
          'रोगी को पानी, खाना, चाय या कोई गोली न दें — निगलने में अटक सकता है।',
          'लक्षण अपने आप ठीक होने का इंतजार न करें।',
        ],
      },
      mr: {
        title: 'स्ट्रोक / पक्षाघाताची शंका (F.A.S.T.) — प्रथमोपचार',
        severityText: 'अति-तातडीचे — प्रत्येक मिनिट महत्त्वाचा आहे · 108 कॉल करा',
        summary: 'लक्षणे सुरू झाल्याची अचूक वेळ नोंदवा आणि ताबडतोब रुग्णालयात पोहोचा.',
        steps: [
          'FAST तपासणी करा: चेहरा एका बाजूला झुकला आहे का? दोन्ही हात वर करताना एक हात खाली पडतो का? बोलणे अडखळते का?',
          'लक्षणे सुरू झाल्याची अचूक वेळ नोंदवून ठेवा — डॉक्टरांच्या उपचारासाठी ही माहिती अत्यंत महत्त्वाची आहे.',
          'रुग्णाला डोके व खांदे किंचित वर ठेवून झोपवा; उलटी येत असल्यास एका कुशीवर वळवा.',
          'तातडीने SOS किंवा 108 द्वारे स्ट्रोक सुविधा असलेल्या रुग्णालयात न्या.',
        ],
        doNot: [
          'पाणी, अन्न किंवा कोणतीही गोळी देऊ नका — घशात अडकण्याचा धोका असतो.',
          'लक्षणे आपोआप बरी होतील अशी वाट पाहू नका.',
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
      'behosh', 'chakkar', 'sugar', 'बेहोश', 'चक्कर', 'भोवळ', 'चक्कर', 'शुगर',
    ],
    content: {
      en: {
        title: 'Fainting, Dizziness or Low Blood Sugar Aid',
        severityText: 'URGENT — Check Breathing & Stabilize Circulation',
        summary: 'Improve blood flow to the brain safely and check consciousness before offering fluids.',
        steps: [
          'If they are breathing normally and have no neck/back injury, lay them flat on their back and raise their legs ~30 cm (on a pillow or bag).',
          'Loosen tight collars/belts and ensure fresh air (clear crowd back).',
          'Check if they have diabetes: if FULLY awake and able to swallow safely with shakiness/sweating, give 15g fast sugar (3–4 glucose tablets, 1 tbsp sugar/honey, or half cup sweet juice).',
          'If unresponsive for >1 minute or breathing becomes abnormal, place in side recovery position (if breathing) and call 108 immediately.',
        ],
        doNot: [
          'Do NOT pour water, juice, or medicine into the mouth of an unconscious or half-awake person.',
          'Do NOT make someone who just fainted stand up quickly.',
        ],
      },
      hi: {
        title: 'बेहोशी, चक्कर आना या लो शुगर का प्राथमिक उपचार',
        severityText: 'तत्काल सावधानी — सांस जांचें और रक्त प्रवाह सुधारें',
        summary: 'मस्तिष्क तक रक्त प्रवाह सामान्य करने के लिए सुरक्षित स्थिति में लिटाएं।',
        steps: [
          'यदि व्यक्ति सामान्य सांस ले रहा है और सिर/गर्दन में चोट नहीं है, तो सीधा लिटाकर पैरों को तकिये के सहारे थोड़ा (~30 सेमी) ऊपर उठाएं।',
          'कपड़े ढीले करें और आसपास भीड़ हटाकर ताजी हवा आने दें।',
          'यदि डायबिटीज है और व्यक्ति पूरी तरह होश में होकर निगल सकता है, तो ग्लूकोज, चीनी का घोल या मीठा जूस दें।',
          'यदि 1 मिनट से ज्यादा होश न आए, तो करवट लिटाएं (यदि सांस चल रही है) और तुरंत 108 कॉल करें।',
        ],
        doNot: [
          'बेहोश या अध-बेहोश व्यक्ति के मुंह में पानी या कुछ भी न डालें।',
          'चक्कर आने के तुरंत बाद व्यक्ति को झटके से खड़ा न करें।',
        ],
      },
      mr: {
        title: 'भोवळ येणे, चक्कर किंवा कमी शुगर — प्रथमोपचार',
        severityText: 'तातडीचे — श्वास तपासा व मेंदूकडे रक्तप्रवाह सुरळीत करा',
        summary: 'सुरक्षित स्थितीत झोपवून रक्तप्रवाह सुधारा आणि पूर्ण शुद्धीवर नसल्यास काहीही पाजू नका.',
        steps: [
          'श्वास सुरळीत असल्यास व मान/पाठीला इजा नसल्यास, सपाट झोपवून दोन्ही पाय उशीवर (~३० सेमी) थोडे वर ठेवा.',
          'कॉलर/बेल्ट सैल करा आणि आजूबाजूची गर्दी कमी करून मोकळी हवा द्या.',
          'मधुमेह असल्यास आणि रुग्ण पूर्ण शुद्धीवर असून गिळू शकत असल्यास ग्लुकोज, साखरेचे पाणी किंवा गोड रस द्या.',
          '१ मिनिटापेक्षा जास्त वेळ शुद्ध न आल्यास एका कुशीवर झोपवा व तातडीने 108 कॉल करा.',
        ],
        doNot: [
          'बेशुद्ध किंवा अर्धवट शुद्धीतील व्यक्तीच्या तोंडात पाणी किंवा औषध टाकू नका.',
          'चक्कर आल्यानंतर लगेच उभे राहण्याचा प्रयत्न करू नका.',
        ],
      },
    },
  },
  {
    id: 'bite_poison',
    severity: 'critical',
    specialist: 'General Medicine',
    keywords: [
      'snake', 'dog bite', 'bite', 'poison', 'chemical', 'scorpion', 'rabies', 'insect', 'overdose',
      'saanp', 'kutta', 'zeher', 'jahar', 'सांप', 'कुत्ता', 'जहर', 'साप', 'कुत्रा', 'विष', 'दंश',
    ],
    content: {
      en: {
        title: 'Snake Bite, Animal Bite or Poisoning Protocol',
        severityText: 'CRITICAL — Urgent Hospital Antivenom / Rabies / Poison Care',
        summary: 'Different exposures need specific care — keep the patient calm and avoid harmful folk remedies.',
        steps: [
          'SNAKE BITE: Keep the patient completely calm and still (movement spreads venom faster). Gently immobilize the bitten limb with a loose splint below heart level and remove rings/watches immediately.',
          'DOG / ANIMAL BITE: Immediately wash the wound thoroughly under running water and soap for at least 15 minutes, then apply antiseptic and visit a hospital for anti-rabies vaccination.',
          'POISON / CHEMICAL SWALLOWED: Keep the container/bottle to show doctors, check consciousness, and rush to emergency care (or call poison helpline).',
          'Note the time of bite/exposure and transport smoothly via ambulance without delay.',
        ],
        doNot: [
          'For snake bites: Do NOT cut the wound, suck venom by mouth, tie a tight tourniquet, or apply herbs/chilli.',
          'For swallowed poison/acid: Do NOT force vomiting unless a doctor specifically instructs.',
        ],
      },
      hi: {
        title: 'सांप काटना, कुत्ते का काटना या जहर खाने का प्राथमिक उपचार',
        severityText: 'अति-आपातकालीन — तुरंत अस्पताल में एंटी-वेनम/इलाज जरूरी है',
        summary: 'रोगी को शांत रखें और गलत घरेलू उपायों से बचते हुए तुरंत अस्पताल पहुंचाएं।',
        steps: [
          'सांप काटने पर: व्यक्ति को बिल्कुल शांत और स्थिर रखें (हिलने से जहर तेजी से फैलता है)। अंगूठी/घड़ी उतार दें और अंग को हल्की पट्टी से स्थिर रखकर हृदय से नीचे रखें।',
          'कुत्ते के काटने पर: घाव को तुरंत बहते पानी और साबुन से कम से कम 15 मिनट तक अच्छी तरह धोएं और एंटी-रेबीज टीके के लिए अस्पताल जाएं।',
          'जहर निगलने पर: बोतल/रैपर संभाल कर रखें ताकि डॉक्टर को दिखा सकें और तुरंत इमरजेंसी ले जाएं।',
          'काटने या जहर का समय नोट करें और बिना झाड़-फूंक में समय गंवाए अस्पताल जाएं।',
        ],
        doNot: [
          'सांप काटने पर: घाव को काटें नहीं, मुंह से जहर न चूसें और कसकर रस्सी (टूर्निकेट) न बांधें।',
          'जहर या एसिड पीने पर: बिना डॉक्टर की सलाह के जबरदस्ती उल्टी न कराएं।',
        ],
      },
      mr: {
        title: 'सर्पदंश, कुत्रा चावणे किंवा विषबाधा — प्रथमोपचार',
        severityText: 'अति-तातडीचे — तात्काळ रुग्णालयात अँटी-व्हेनम / उपचार घ्या',
        summary: 'रुग्णाला शांत ठेवा आणि चुकीचे घरगुती उपाय टाळून त्वरित रुग्णालयात न्या.',
        steps: [
          'सर्पदंश झाल्यास: रुग्णाला अजिबात हालचाल करू देऊ नका व शांत ठेवा (हालचालीने विष वेगाने पसरते). अंगठी/घड्याळ काढा आणि हात/पाय स्थिर ठेवा.',
          'कुत्रा चावल्यास: जखम ताबडतोब वाहत्या पाण्याखाली साबणाने किमान १५ मिनिटे स्वच्छ धुवा व रेबीज लसीसाठी रुग्णालयात जा.',
          'विषबाधा झाल्यास: विषाची बाटली/पाकीट डॉक्टरांना दाखवण्यासाठी सोबत घ्या व तातडीने इस्पितळात न्या.',
          'मांत्रिक/गावंढळ उपचारांत वेळ न घालवता 108 ने रुग्णालयात पोहोचा.',
        ],
        doNot: [
          'सर्पदंशावर जखम कापू नका, तोंडाने विष ओढण्याचा प्रयत्न करू नका किंवा घट्ट दोरी बांधू नका.',
          'विष किंवा आम्ल प्यायल्यास जबरदस्ती उलटी करायला लावू नका.',
        ],
      },
    },
  },
  {
    id: 'fracture_head',
    severity: 'urgent',
    specialist: 'Orthopedics',
    keywords: [
      'fracture', 'broken bone', 'sprain', 'head injury', 'accident', 'fall', 'spine', 'neck', 'concussion',
      'haddi', 'toot', 'accident', 'sar me chot', 'हड्डी', 'फ्रैक्चर', 'एक्सीडेंट', 'मोच', 'हाड', 'अपघात', 'डोके',
    ],
    content: {
      en: {
        title: 'Fracture, Accident Fall or Head Injury Aid',
        severityText: 'URGENT — Immobilize Injured Area · Protect Neck/Spine',
        summary: 'Keep the injured bone or suspected head/spine injury completely still until X-ray and medical evaluation.',
        steps: [
          'If a road accident or fall caused neck/back pain or drowsiness, keep the head and neck completely still — wait for trained ambulance stretchers.',
          'For an arm/leg fracture, support the limb in the position found using a padded splint (folded magazine/cardboard) tied gently above and below the injury.',
          'Apply an ice pack wrapped in a cloth for 15 minutes to reduce swelling (only if skin is intact).',
          'Seek urgent orthopedic/trauma assessment if there is visible deformity, numbness in fingers/toes, or repeated vomiting/confusion after a head hit.',
        ],
        doNot: [
          'Do NOT try to push or straighten a bent broken bone back into place.',
          'Do NOT lift an accident victim abruptly without supporting their head and spine.',
        ],
      },
      hi: {
        title: 'हड्डी टूटना (फ्रैक्चर), गिरना या सिर की चोट का उपचार',
        severityText: 'तत्काल सावधानी — चोट वाली जगह को स्थिर रखें',
        summary: 'हड्डी या गर्दन/रीढ़ की चोट को बिना हिलाए सुरक्षित रूप से अस्पताल ले जाएं।',
        steps: [
          'यदि गिरने या दुर्घटना के बाद गर्दन, पीठ या सिर में चोट है, तो रोगी को बिल्कुल न हिलाएं और एम्बुलेंस स्ट्रेचर का इंतजार करें।',
          'हाथ या पैर में फ्रैक्चर होने पर गत्ते या मुड़े अखबार की सहारा पट्टी (स्प्लिंट) से उसी स्थिति में स्थिर रखें।',
          'सूजन कम करने के लिए कपड़े में लपेटकर बर्फ से 15 मिनट सिंकाई करें (खुले घाव पर नहीं)।',
          'सिर पर चोट के बाद उल्टी, बेहोशी या चक्कर आएं तो तुरंत इमरजेंसी जाएं।',
        ],
        doNot: [
          'टेढ़ी हुई टूटी हड्डी को खींचकर सीधा करने की कोशिश न करें।',
          'सिर या रीढ़ की चोट वाले व्यक्ति को झटके से न उठाएं।',
        ],
      },
      mr: {
        title: 'हाड मोडणे (फ्रॅक्चर), अपघात किंवा डोक्याला मार — प्रथमोपचार',
        severityText: 'तातडीचे — जखमी भाग स्थिर ठेवा · मान/पाठीचे रक्षण करा',
        summary: 'हाड किंवा मान/पाठीला इजा असल्यास हालचाल टाळून सुरक्षितपणे रुग्णालयात न्या.',
        steps: [
          'अपघात किंवा पडल्यामुळे मान, पाठ किंवा डोक्याला मार लागल्यास रुग्णाला अजिबात हलवू नका; स्ट्रेचरसह रुग्णवाहिकेची वाट पाहा.',
          'हात किंवा पाय मोडल्यास पुठ्ठा किंवा जाड कपड्याचा आधार (स्प्लिंट) देऊन तो भाग आहे त्याच स्थितीत स्थिर ठेवा.',
          'त्वचा फुटली नसल्यास कापडात बर्फ गुंडाळून १५ मिनिटे शेक द्या ज्यामुळे सूज कमी होईल.',
          'डोक्याला मार लागल्यानंतर उलटी, गुंगी किंवा बेशुद्धी असल्यास ताबडतोब रुग्णालयात न्या.',
        ],
        doNot: [
          'वाकलेले किंवा मोडलेले हाड स्वतः हाताने सरळ करण्याचा प्रयत्न करू नका.',
          'अपघातातील व्यक्तीला मान व पाठीला आधार दिल्याशिवाय उचलू नका.',
        ],
      },
    },
  },
  {
    id: 'seizure_fever',
    severity: 'urgent',
    specialist: 'Neurology',
    keywords: [
      'seizure', 'fits', 'epilepsy', 'convulsion', 'heatstroke', 'high fever', 'sunstroke', 'shaking',
      'daura', 'mirgi', 'bukhar', 'loo', 'दौरा', 'मिर्गी', 'बुखार', 'लू', 'फिट्स', 'ताप', 'उष्माघात',
    ],
    content: {
      en: {
        title: 'Seizure (Fits), Heatstroke or High Fever Aid',
        severityText: 'URGENT — Protect Head & Airway · Cool Safely',
        summary: 'Keep the person safe from injury during a seizure or reduce body heat gently in fever/heatstroke.',
        steps: [
          'SEIZURE (FITS): Clear hard/sharp objects away, place something soft under the head, gently turn them onto one side (recovery position), and note how long it lasts. Call 108 if >5 minutes.',
          'HEATSTROKE / HIGH FEVER: Move to shade/cool room, loosen excess clothes, and sponge forehead, neck, armpits, and groin with lukewarm/cool wet cloths.',
          'If fully alert (no seizure/vomiting), give small sips of water or ORS.',
          'Seek emergency care immediately if fever exceeds 103°F (39.4°C) with confusion, stiff neck, or repeated fits.',
        ],
        doNot: [
          'During a seizure: Do NOT put a spoon, cloth, shoe, or fingers into the mouth, and do NOT hold the person down forcibly.',
          'Never make someone smell dirty shoes or onions during fits — turn them safely on their side instead.',
        ],
      },
      hi: {
        title: 'मिर्गी (दौरा), लू लगना या तेज बुखार का प्राथमिक उपचार',
        severityText: 'तत्काल उपचार — सिर बचाएं, करवट लिटाएं और शरीर ठंडा करें',
        summary: 'दौरे के समय चोट से बचाएं और तेज बुखार/लू में सुरक्षित तरीके से तापमान कम करें।',
        steps: [
          'दौरा (फिट्स) आने पर: आसपास की सख्त चीजें हटाएं, सिर के नीचे तकिया/कपड़ा रखें और व्यक्ति को सुरक्षित करवट (साइड) लिटा दें। 5 मिनट से ज्यादा चले तो 108 कॉल करें।',
          'तेज बुखार / लू लगने पर: ठंडी छाया में लाएं, कपड़े हल्के करें और माथे, गर्दन व बगलों पर गीले पानी की पट्टियां रखें।',
          'व्यक्ति पूरी तरह होश में हो तो घूंट-घूंट कर पानी या ORS पिलाएं।',
          '103°F से अधिक बुखार, गर्दन में अकड़न या लगातार दौरे पड़ने पर तुरंत अस्पताल जाएं।',
        ],
        doNot: [
          'दौरे के दौरान मुंह में चम्मच, कपड़ा या उंगली बिल्कुल न डालें और न ही हाथ-पैर जबरदस्ती दबाकर रोकें।',
          'जूता या प्याज सुंघाने के बजाय व्यक्ति को करवट लिटाएं ताकि सांस की नली खुली रहे।',
        ],
      },
      mr: {
        title: 'फिट्स (आकडी), उष्माघात किंवा अति-तापावर प्रथमोपचार',
        severityText: 'तातडीचे — डोक्याचे रक्षण करा, कुशीवर वळवा आणि शरीर थंड करा',
        summary: 'फिट्सदरम्यान इजा टाळा आणि अति-ताप/उष्माघातात सुरक्षितपणे तापमान कमी करा.',
        steps: [
          'फिट्स (आकडी) आल्यास: आजूबाजूच्या कठीण वस्तू बाजूला करा, डोक्याखाली मऊ कापड ठेवा आणि रुग्णाला एका कुशीवर वळवा. ५ मिनिटांपेक्षा जास्त वेळ चालल्यास 108 कॉल करा.',
          'उष्माघात / जास्त ताप असल्यास: सावलीत/थंड खोलीत आणा, कपडे सैल करा आणि कपाळ, मान व काखेत ओल्या कापडाच्या घड्या ठेवा.',
          'रुग्ण पूर्ण शुद्धीवर असल्यास थोडे-थोडे पाणी किंवा ORS द्या.',
          '१०३°F पेक्षा जास्त ताप, गुंगी किंवा सतत फिट्स येत असल्यास ताबडतोब रुग्णालयात न्या.',
        ],
        doNot: [
          'फिट्स येत असताना तोंडात चमचा, कापड किंवा बोट घालू नका आणि हात-पाय घट्ट धरून ठेवू नका.',
          'चप्पल किंवा कांदा हुंगवण्यापेक्षा रुग्णाला एका कुशीवर वळवून श्वसनमार्ग मोकळा ठेवा.',
        ],
      },
    },
  },
];

const FALLBACK_RESPONSE = {
  en: {
    title: 'Vitality 24×7 Emergency First-Aid Assistant',
    severityText: 'Triage Guidance · Select or Describe Your Emergency',
    summary:
      'Describe what happened right now (for example: "chest pain", "burn", "heavy bleeding", "choking", "snake bite", "fainting", or "fracture") or tap a quick button above for instant temporary stabilization steps.',
    steps: [
      'Check if the person is conscious and breathing normally.',
      'Ensure the surroundings are safe (move away from traffic, fire, or live electricity).',
      'If life-threatening, press "Trigger SOS Now" below to alert 108 Ambulance, 112 Police & your relative immediately while continuing first aid.',
    ],
    doNot: [
      'Do NOT give food or water to someone who is drowsy, choking, severely injured, or unconscious.',
    ],
  },
  hi: {
    title: 'Vitality 24×7 आपातकालीन प्राथमिक उपचार सहायक',
    severityText: 'तुरंत मार्गदर्शन · अपनी समस्या लिखें या ऊपर बटन चुनें',
    summary:
      'अभी क्या स्थिति है लिखें (जैसे: "सीने में दर्द", "जलना", "तेज खून बहना", "सांस फूलना", "सांप काटना", "बेहोशी") या तुरंत प्राथमिक उपचार जानने के लिए ऊपर दिए बटन दबाएं।',
    steps: [
      'जांचें कि व्यक्ति होश में है और सामान्य सांस ले रहा है।',
      'रोगी को ट्रैफिक, आग या बिजली जैसे खतरे से सुरक्षित स्थान पर रखें।',
      'गंभीर स्थिति में नीचे "Trigger SOS Now" दबाकर तुरंत 108 एम्बुलेंस, 112 पुलिस व परिजन को अलर्ट करें।',
    ],
    doNot: [
      'बेहोश, सुस्त या गंभीर रूप से घायल व्यक्ति को पानी या खाना न दें।',
    ],
  },
  mr: {
    title: 'Vitality 24×7 तातडीचा प्रथमोपचार सहाय्यक',
    severityText: 'त्वरित मार्गदर्शन · लक्षणे लिहा किंवा वरील बटण निवडा',
    summary:
      'सध्याची स्थिती लिहा (उदा. "छातीत दुखणे", "भाजणे", "रक्तस्त्राव", "श्वास लागणे", "सर्पदंश", "भोवळ") किंवा त्वरित प्रथमोपचारासाठी वरील बटण निवडा.',
    steps: [
      'व्यक्ती शुद्धीवर आहे का व व्यवस्थित श्वास घेत आहे का ते तपासा.',
      'वाहतूक, आग किंवा विजेच्या धोक्यापासून सुरक्षित ठिकाणी हलवा.',
      'गंभीर परिस्थितीत खालील "Trigger SOS Now" दाबून तातडीने 108 रुग्णवाहिका, 112 पोलीस व नातेवाईकांना सूचित करा.',
    ],
    doNot: [
      'बेशुद्ध, गुंगीत असलेल्या किंवा गंभीर जखमी व्यक्तीला पाणी किंवा अन्न देऊ नका.',
    ],
  },
};

export function getFirstAidGuidance(userInput, lang = 'en') {
  const safeLang = ['en', 'hi', 'mr'].includes(lang) ? lang : 'en';
  const normalized = String(userInput || '').toLowerCase().trim();

  if (!normalized) {
    return {
      protocolId: 'general',
      severity: 'info',
      specialist: 'General Medicine',
      ...FALLBACK_RESPONSE[safeLang],
    };
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const protocol of PROTOCOLS) {
    let score = 0;
    for (const kw of protocol.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length >= 6 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = protocol;
    }
  }

  if (!bestMatch) {
    return {
      protocolId: 'general',
      severity: 'info',
      specialist: 'General Medicine',
      ...FALLBACK_RESPONSE[safeLang],
    };
  }

  return {
    protocolId: bestMatch.id,
    severity: bestMatch.severity,
    specialist: bestMatch.specialist,
    ...bestMatch.content[safeLang],
  };
}
