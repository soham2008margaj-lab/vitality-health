export const LANGUAGES = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'hi', label: 'हिं', native: 'हिन्दी' },
  { code: 'mr', label: 'म', native: 'मराठी' },
];

// Comprehensive English -> Hindi (hi) & Marathi (mr) dictionary covering all pages & components
const DICT = {
  // Brand & Top Bar
  'Healthcare & Human Welfare': {
    hi: 'स्वास्थ्य सेवा एवं मानव कल्याण',
    mr: 'आरोग्यसेवा आणि मानव कल्याण',
  },
  'Demo Coordination Portal · Sample data only (not a medical diagnosis service)': {
    hi: 'डेमो समन्वय पोर्टल · केवल नमूना डेटा (चिकित्सा निदान सेवा नहीं)',
    mr: 'डेमो समन्वय पोर्टल · फक्त नमुना माहिती (वैद्यकीय निदान सेवा नाही)',
  },
  'Active View:': { hi: 'सक्रिय दृश्य:', mr: 'सक्रिय दृश्य:' },
  Language: { hi: 'भाषा', mr: 'भाषा' },
  Patient: { hi: 'मरीज़', mr: 'रुग्ण' },
  Doctor: { hi: 'डॉक्टर', mr: 'डॉक्टर' },

  // Navigation
  Home: { hi: 'होम', mr: 'मुख्यपृष्ठ' },
  Healthcare: { hi: 'स्वास्थ्य सेवा', mr: 'आरोग्यसेवा' },
  'Healthcare Services': { hi: 'स्वास्थ्य सेवाएं', mr: 'आरोग्य सेवा' },
  'Hospitals & Clinics': { hi: 'अस्पताल और क्लिनिक', mr: 'रुग्णालये आणि दवाखाने' },
  'Find a Doctor': { hi: 'डॉक्टर खोजें', mr: 'डॉक्टर शोधा' },
  'Book Appointment': { hi: 'अपॉइंटमेंट बुक करें', mr: 'अपॉइंटमेंट बुक करा' },
  'Blood & Aid': { hi: 'रक्त और सहायता', mr: 'रक्त आणि मदत' },
  'Medical Assistance': { hi: 'चिकित्सा सहायता', mr: 'वैद्यकीय मदत' },
  'Blood Donation Request': { hi: 'रक्तदान अनुरोध', mr: 'रक्तदान विनंती' },
  'Find Blood Donors': { hi: 'रक्तदाता खोजें', mr: 'रक्तदाते शोधा' },
  Community: { hi: 'समुदाय', mr: 'समुदाय' },
  'Community Support': { hi: 'सामुदायिक सहायता', mr: 'सामुदायिक मदत' },
  'Volunteer Registration': { hi: 'स्वयंसेवक पंजीकरण', mr: 'स्वयंसेवक नोंदणी' },
  'Volunteer Dashboard': { hi: 'स्वयंसेवक डैशबोर्ड', mr: 'स्वयंसेवक डॅशबोर्ड' },
  'About Us': { hi: 'हमारे बारे में', mr: 'आमच्याबद्दल' },
  'Contact Us': { hi: 'संपर्क करें', mr: 'संपर्क साधा' },
  'Doctor Hub': { hi: 'डॉक्टर हब', mr: 'डॉक्टर हब' },
  'Volunteer Hub': { hi: 'स्वयंसेवक हब', mr: 'स्वयंसेवक हब' },
  'My Dashboard': { hi: 'मेरा डैशबोर्ड', mr: 'माझा डॅशबोर्ड' },
  'User Dashboard': { hi: 'उपयोगकर्ता डैशबोर्ड', mr: 'वापरकर्ता डॅशबोर्ड' },
  'Patient Hub': { hi: 'मरीज़ हब', mr: 'रुग्ण हब' },
  Volunteer: { hi: 'स्वयंसेवक', mr: 'स्वयंसेवक' },
  'Search doctor / city...': { hi: 'डॉक्टर / शहर खोजें...', mr: 'डॉक्टर / शहर शोधा...' },
  'Search doctors, specialization, city...': {
    hi: 'डॉक्टर, विशेषज्ञता, शहर खोजें...',
    mr: 'डॉक्टर, तज्ज्ञता, शहर शोधा...',
  },
  Login: { hi: 'लॉगिन', mr: 'लॉगिन' },
  'Login / Register': { hi: 'लॉगिन / पंजीकरण', mr: 'लॉगिन / नोंदणी' },
  'Book Care': { hi: 'सेवा बुक करें', mr: 'सेवा बुक करा' },
  'Set Availability': { hi: 'उपलब्धता सेट करें', mr: 'उपलब्धता सेट करा' },
  'Doctor Login': { hi: 'डॉक्टर लॉगिन', mr: 'डॉक्टर लॉगिन' },
  'Set Availability (Doctor Hub)': {
    hi: 'उपलब्धता सेट करें (डॉक्टर हब)',
    mr: 'उपलब्धता सेट करा (डॉक्टर हब)',
  },
  'Doctor Login & Verify': {
    hi: 'डॉक्टर लॉगिन और सत्यापन',
    mr: 'डॉक्टर लॉगिन आणि पडताळणी',
  },

  // Common Actions & Statuses
  Confirmed: { hi: 'पुष्ट', mr: 'निश्चित' },
  'Pending Approval': { hi: 'स्वीकृति लंबित', mr: 'मंजुरी प्रलंबित' },
  Accepted: { hi: 'स्वीकृत', mr: 'मान्य' },
  Rejected: { hi: 'अस्वीकृत', mr: 'नाकारले' },
  Expired: { hi: 'समय समाप्त', mr: 'वेळ संपली' },
  Completed: { hi: 'पूर्ण', mr: 'पूर्ण झाले' },
  Cancelled: { hi: 'रद्द', mr: 'रद्द' },
  Pending: { hi: 'लंबित', mr: 'प्रलंबित' },
  Matched: { hi: 'मिलान हुआ', mr: 'जुळले' },
  Dispatched: { hi: 'भेजा गया', mr: 'पाठवले' },
  Fulfilled: { hi: 'पूर्ण हुआ', mr: 'पूर्ण झाले' },
  'In Progress': { hi: 'प्रगति पर', mr: 'प्रगतीपथावर' },
  Urgent: { hi: 'अत्यावश्यक', mr: 'तातडीचे' },
  Critical: { hi: 'गंभीर', mr: 'अत्यंत तातडीचे' },
  Standard: { hi: 'सामान्य', mr: 'सामान्य' },
  All: { hi: 'सभी', mr: 'सर्व' },
  Hospital: { hi: 'अस्पताल', mr: 'रुग्णालय' },
  Clinic: { hi: 'क्लिनिक', mr: 'दवाखाना' },
  Today: { hi: 'आज', mr: 'आज' },
  Tomorrow: { hi: 'कल', mr: 'उद्या' },
  Available: { hi: 'उपलब्ध', mr: 'उपलब्ध' },
  Resting: { hi: 'विश्राम', mr: 'विश्रांती' },

  // Cities & Specializations
  Pune: { hi: 'पुणे', mr: 'पुणे' },
  Mumbai: { hi: 'मुंबई', mr: 'मुंबई' },
  Bengaluru: { hi: 'बेंगलुरु', mr: 'बेंगळुरू' },
  Delhi: { hi: 'दिल्ली', mr: 'दिल्ली' },
  Hyderabad: { hi: 'हैदराबाद', mr: 'हैदराबाद' },
  'General Medicine': { hi: 'सामान्य चिकित्सा', mr: 'जनरल मेडिसिन' },
  Cardiology: { hi: 'हृदय रोग', mr: 'हृदयरोग तज्ज्ञ' },
  Pediatrics: { hi: 'बाल रोग', mr: 'बालरोग तज्ज्ञ' },
  Orthopedics: { hi: 'हड्डी रोग', mr: 'अस्थिरोग तज्ज्ञ' },
  Gynecology: { hi: 'स्त्री रोग', mr: 'स्त्रीरोग तज्ज्ञ' },
  Dermatology: { hi: 'त्वचा रोग', mr: 'त्वचारोग तज्ज्ञ' },
  Neurology: { hi: 'न्यूरोलॉजी (मस्तिष्क रोग)', mr: 'न्यूरॉलॉजी (मेंदू व मज्जातंतू)' },
  'ENT (Ear, Nose & Throat)': { hi: 'कान, नाक एवं गला (ENT)', mr: 'कान, नाक आणि घसा (ENT)' },
  Ophthalmology: { hi: 'नेत्र रोग', mr: 'नेत्ररोग तज्ज्ञ' },
  'Psychiatry & Mental Health': { hi: 'मनोरोग एवं मानसिक स्वास्थ्य', mr: 'मानसोपचार आणि मानसिक आरोग्य' },
  Pulmonology: { hi: 'फेफड़े एवं श्वसन रोग', mr: 'फुफ्फुस आणि श्वसनरोग' },
  'Endocrinology & Diabetes': { hi: 'एंडोक्रिनोलॉजी एवं मधुमेह', mr: 'अंतःस्राव आणि मधुमेह तज्ज्ञ' },
  Gastroenterology: { hi: 'पेट एवं पाचन रोग', mr: 'पचनसंस्था आणि यकृत तज्ज्ञ' },
  Nephrology: { hi: 'गुर्दा रोग (नेफ्रोलॉजी)', mr: 'मूत्रपिंड रोग (नेफ्रॉलॉजी)' },
  Oncology: { hi: 'कैंसर रोग (ऑन्कोलॉजी)', mr: 'कर्करोग तज्ज्ञ (ऑन्कोलॉजी)' },
  Dentistry: { hi: 'दंत चिकित्सा', mr: 'दंतचिकित्सा' },

  // Footer
  'Vitality connects patients, hospitals, verified blood donors, and community volunteers through one clear, accessible coordination portal.': {
    hi: 'Vitality मरीजों, अस्पतालों, सत्यापित रक्तदाताओं और सामुदायिक स्वयंसेवकों को एक स्पष्ट और सुलभ समन्वय पोर्टल से जोड़ता है।',
    mr: 'Vitality रुग्ण, रुग्णालये, पडताळलेले रक्तदाते आणि सामुदायिक स्वयंसेवकांना एका सोप्या समन्वय पोर्टलद्वारे जोडते.',
  },
  'Emergency Helpline (India): 108 / 112': {
    hi: 'आपातकालीन हेल्पलाइन (भारत): 108 / 112',
    mr: 'आपत्कालीन हेल्पलाइन (भारत): 108 / 112',
  },
  'Healthcare & Doctors': { hi: 'स्वास्थ्य सेवा और डॉक्टर', mr: 'आरोग्यसेवा आणि डॉक्टर' },
  'Blood & Community': { hi: 'रक्त और समुदाय', mr: 'रक्त आणि समुदाय' },
  'Medicine & Medical Aid': { hi: 'दवा और चिकित्सा सहायता', mr: 'औषधे आणि वैद्यकीय मदत' },
  'Portals & Info': { hi: 'पोर्टल और जानकारी', mr: 'पोर्टल आणि माहिती' },
  'Reset Demo Data': { hi: 'डेमो डेटा रीसेट करें', mr: 'डेमो माहिती रीसेट करा' },
  'Medical Disclaimer:': { hi: 'चिकित्सा अस्वीकरण:', mr: 'वैद्यकीय सूचना:' },
  'Vitality coordinates healthcare information and volunteer support using demo data. It does not diagnose conditions or provide medical advice.': {
    hi: 'Vitality डेमो डेटा का उपयोग करके स्वास्थ्य सेवा जानकारी और स्वयंसेवी सहायता का समन्वय करता है। यह किसी रोग का निदान या चिकित्सा सलाह नहीं देता।',
    mr: 'Vitality डेमो माहिती वापरून आरोग्य सेवा आणि स्वयंसेवक मदतीचा समन्वय करते. ते आजाराचे निदान किंवा वैद्यकीय सल्ला देत नाही.',
  },
  '(Frontend Demo)': { hi: '(फ्रंटएंड डेमो)', mr: '(फ्रंटएंड डेमो)' },

  // HomePage
  'Trusted Healthcare & Human Welfare Coordination': {
    hi: 'विश्वसनीय स्वास्थ्य सेवा और मानव कल्याण समन्वय',
    mr: 'विश्वासार्ह आरोग्यसेवा आणि मानव कल्याण समन्वय',
  },
  'Accessible Healthcare,': { hi: 'सुलभ स्वास्थ्य सेवा,', mr: 'सुलभ आरोग्यसेवा,' },
  'Blood Aid': { hi: 'रक्त सहायता', mr: 'रक्त मदत' },
  '&': { hi: 'और', mr: 'आणि' },
  'Community Support': { hi: 'सामुदायिक सहायता', mr: 'सामुदायिक मदत' },
  'in One Place.': { hi: 'एक ही स्थान पर।', mr: 'एकाच ठिकाणी.' },
  'Find doctors and clinics, book appointment slots, match with blood donors or medicine providers, and coordinate volunteer transport or elderly care — with clear status tracking at every step.': {
    hi: 'डॉक्टर और क्लिनिक खोजें, अपॉइंटमेंट स्लॉट बुक करें, रक्तदाता या दवा प्रदाता से जुड़ें, और हर चरण पर स्पष्ट स्थिति के साथ स्वयंसेवी परिवहन या बुजुर्ग देखभाल का समन्वय करें।',
    mr: 'डॉक्टर आणि दवाखाने शोधा, अपॉइंटमेंट स्लॉट बुक करा, रक्तदाते किंवा औषध सेवांशी जुळवा, आणि प्रत्येक टप्प्यावर स्पष्ट स्थितीसह स्वयंसेवक वाहतूक किंवा ज्येष्ठ नागरिक सेवेचे नियोजन करा.',
  },
  'Search doctor, specialization (Cardiology), or city (Pune)...': {
    hi: 'डॉक्टर, विशेषज्ञता (Cardiology), या शहर (Pune) खोजें...',
    mr: 'डॉक्टर, तज्ज्ञता (Cardiology), किंवा शहर (Pune) शोधा...',
  },
  'Find Care': { hi: 'सेवा खोजें', mr: 'सेवा शोधा' },
  'Set My Available Slots': {
    hi: 'मेरे उपलब्ध स्लॉट सेट करें',
    mr: 'माझे उपलब्ध स्लॉट सेट करा',
  },
  'Request Blood / Medicine': { hi: 'रक्त / दवा अनुरोध', mr: 'रक्त / औषध विनंती' },
  'Join as Volunteer': { hi: 'स्वयंसेवक बनें', mr: 'स्वयंसेवक व्हा' },
  'Live Care Coordination (Demo)': {
    hi: 'लाइव केयर समन्वय (डेमो)',
    mr: 'थेट काळजी समन्वय (डेमो)',
  },
  'Patient → Aid → Volunteer': {
    hi: 'मरीज़ → सहायता → स्वयंसेवक',
    mr: 'रुग्ण → मदत → स्वयंसेवक',
  },
  'End-to-end connected assistance workflow': {
    hi: 'शुरू से अंत तक जुड़ी सहायता प्रक्रिया',
    mr: 'सुरुवातीपासून शेवटपर्यंत जोडलेली मदत प्रणाली',
  },
  '1. OPD Appointment Confirmed': {
    hi: '1. ओपीडी अपॉइंटमेंट पुष्ट',
    mr: '1. ओपीडी अपॉइंटमेंट निश्चित',
  },
  '2. O+ Blood Donor Matched': {
    hi: '2. O+ रक्तदाता मिल गया',
    mr: '2. O+ रक्तदाता जुळला',
  },
  '3. Volunteer Transport Active': {
    hi: '3. स्वयंसेवक वाहन सक्रिय',
    mr: '3. स्वयंसेवक वाहतूक सक्रिय',
  },
  Active: { hi: 'सक्रिय', mr: 'सक्रिय' },
  'Core Platform Services': { hi: 'मुख्य प्लेटफ़ॉर्म सेवाएं', mr: 'मुख्य प्लॅटफॉर्म सेवा' },
  'Three Connected Pillars of Support': {
    hi: 'सहायता के तीन जुड़े स्तंभ',
    mr: 'मदतीचे तीन जोडलेले आधारस्तंभ',
  },
  'Designed so patients, families, donors, and volunteers can coordinate care quickly without friction.': {
    hi: 'ताकि मरीज़, परिवार, दाता और स्वयंसेवक बिना किसी परेशानी के तुरंत सहायता का समन्वय कर सकें।',
    mr: 'रुग्ण, कुटुंबे, दाते आणि स्वयंसेवक कोणत्याही अडथळ्याशिवाय त्वरित समन्वय साधू शकतील अशी रचना.',
  },
  'Healthcare & Appointments': {
    hi: 'स्वास्थ्य सेवा और अपॉइंटमेंट',
    mr: 'आरोग्यसेवा आणि अपॉइंटमेंट',
  },
  'Browse verified hospitals, clinics, and specialists by city and department. Pick an open slot and confirm your visit in seconds.': {
    hi: 'शहर और विभाग के अनुसार अस्पताल, क्लिनिक और विशेषज्ञ देखें। उपलब्ध स्लॉट चुनें और सेकंडों में अपॉइंटमेंट बुक करें।',
    mr: 'शहर आणि विभागानुसार रुग्णालये, दवाखाने आणि तज्ज्ञ पहा. उपलब्ध स्लॉट निवडा आणि काही सेकंदात भेट निश्चित करा.',
  },
  'Blood & Medical Assistance': {
    hi: 'रक्त और चिकित्सा सहायता',
    mr: 'रक्त आणि वैद्यकीय मदत',
  },
  'Submit urgent blood or medicine assistance requests, match with registered donors by blood group & city, and track status live.': {
    hi: 'तत्काल रक्त या दवा सहायता अनुरोध भेजें, रक्त समूह और शहर के अनुसार पंजीकृत दाताओं से जुड़ें, और लाइव स्थिति देखें।',
    mr: 'तातडीच्या रक्त किंवा औषध मदतीची विनंती करा, रक्तगट व शहरानुसार नोंदणीकृत दात्यांशी जुळवा आणि थेट स्थिती पहा.',
  },
  'Request / Find Donors': {
    hi: 'अनुरोध करें / दाता खोजें',
    mr: 'विनंती करा / दाते शोधा',
  },
  'Community & Volunteer Support': {
    hi: 'सामुदायिक और स्वयंसेवक सहायता',
    mr: 'सामुदायिक आणि स्वयंसेवक मदत',
  },
  'Request hospital transportation, medical supplies, or elderly care. Volunteers accept tasks and update progress from pickup to completion.': {
    hi: 'अस्पताल परिवहन, चिकित्सा सामग्री या बुजुर्ग देखभाल का अनुरोध करें। स्वयंसेवक कार्य स्वीकार कर प्रगति अपडेट करते हैं।',
    mr: 'रुग्णालय वाहतूक, वैद्यकीय साहित्य किंवा ज्येष्ठ काळजीची विनंती करा. स्वयंसेवक कामे स्वीकारून प्रगती अद्यतनित करतात.',
  },
  'How Vitality Connects Everything': {
    hi: 'Vitality सब कुछ कैसे जोड़ता है',
    mr: 'Vitality सर्व काही कसे जोडते',
  },
  'From finding a doctor to arranging blood support and volunteer transport.': {
    hi: 'डॉक्टर खोजने से लेकर रक्त सहायता और स्वयंसेवक परिवहन तक।',
    mr: 'डॉक्टर शोधण्यापासून रक्त मदत आणि स्वयंसेवक वाहतुकीपर्यंत.',
  },
  'Find Care & Book a Slot': {
    hi: 'सेवा खोजें और स्लॉट बुक करें',
    mr: 'सेवा शोधा आणि स्लॉट बुक करा',
  },
  'Search hospitals, clinics, and doctors by specialization and city, then reserve an available consultation slot.': {
    hi: 'विशेषज्ञता और शहर के अनुसार अस्पताल, क्लिनिक और डॉक्टर खोजें, फिर उपलब्ध परामर्श स्लॉट आरक्षित करें।',
    mr: 'तज्ज्ञता आणि शहरानुसार रुग्णालये, दवाखाने व डॉक्टर शोधा, आणि उपलब्ध सल्लामसलत स्लॉट राखून ठेवा.',
  },
  'Request Medical or Practical Aid': {
    hi: 'चिकित्सा या व्यावहारिक सहायता मांगें',
    mr: 'वैद्यकीय किंवा व्यावहारिक मदत मागा',
  },
  'Need blood, medicines, or wheelchair transport to the clinic? Submit a connected request in one straightforward form.': {
    hi: 'क्या रक्त, दवाइयों या क्लिनिक के लिए व्हीलचेयर परिवहन की आवश्यकता है? एक सरल फ़ॉर्म में अनुरोध सबमिट करें।',
    mr: 'रक्त, औषधे किंवा दवाखान्यासाठी व्हीलचेअर वाहतुकीची गरज आहे का? एका सोप्या फॉर्ममध्ये विनंती पाठवा.',
  },
  'Providers & Volunteers Respond': {
    hi: 'प्रदाता और स्वयंसेवक तुरंत मदद करते हैं',
    mr: 'प्रदाता आणि स्वयंसेवक प्रतिसाद देतात',
  },
  'Verified blood banks, donors, and community volunteers accept tasks and update progress transparently on your dashboard.': {
    hi: 'सत्यापित ब्लड बैंक, दाता और सामुदायिक स्वयंसेवक कार्य स्वीकार करते हैं और आपके डैशबोर्ड पर पारदर्शी प्रगति अपडेट करते हैं।',
    mr: 'पडताळलेल्या रक्तपेढ्या, दाते आणि स्वयंसेवक कामे स्वीकारतात आणि डॅशबोर्डवर पारदर्शकपणे प्रगती अद्यतनित करतात.',
  },
  'Sample Medical Directory': { hi: 'नमूना चिकित्सा निर्देशिका', mr: 'नमुना वैद्यकीय निर्देशिका' },
  'Featured Specialists': { hi: 'प्रमुख विशेषज्ञ डॉक्टर', mr: 'प्रमुख तज्ज्ञ डॉक्टर' },
  'Built for Clarity, Trust & Real Human Support': {
    hi: 'स्पष्टता, विश्वास और वास्तविक मानवी सहायता के लिए निर्मित',
    mr: 'स्पष्टता, विश्वास आणि खऱ्या मानवी मदतीसाठी तयार केलेले',
  },
  'When a family faces a medical need, clarity matters as much as speed. Vitality unifies appointments, donor lookup, and neighborhood help without clutter.': {
    hi: 'जब किसी परिवार को चिकित्सा सहायता की ज़रूरत होती है, तो गति के साथ स्पष्टता भी ज़रूरी है। Vitality बिना उलझन के सब कुछ एक साथ लाता है।',
    mr: 'कुटुंबावर वैद्यकीय गरज येते तेव्हा वेगाइतकीच स्पष्टताही महत्त्वाची असते. Vitality सर्व सेवा एकत्र आणि सुटसुटीतपणे देते.',
  },
  'Clarity Over Complexity': { hi: 'जटिलता के बजाय स्पष्टता', mr: 'गुंतागुंतीपेक्षा स्पष्टता' },
  'Plain language, visible status indicators, and zero confusing medical jargon.': {
    hi: 'सरल भाषा, स्पष्ट स्थिति संकेतक और बिना किसी उलझने वाले शब्द।',
    mr: 'सोपी भाषा, स्पष्ट स्थिती दर्शक आणि गोंधळ न घालणारी माहिती.',
  },
  'Connected Care Journey': { hi: 'जुड़ी हुई देखभाल यात्रा', mr: 'जोडलेला आरोग्य प्रवास' },
  'Doctor appointments link seamlessly with hospital transport and medicine assistance.': {
    hi: 'डॉक्टर अपॉइंटमेंट सीधे अस्पताल परिवहन और दवा सहायता से जुड़ते हैं।',
    mr: 'डॉक्टर अपॉइंटमेंट रुग्णालय वाहतूक आणि औषध मदतीशी सहज जोडल्या जातात.',
  },
  'Transparent Role Views': { hi: 'पारदर्शी भूमिका दृश्य', mr: 'पारदर्शक भूमिका दृश्ये' },
  'Switch effortlessly between Patient view and Doctor view anytime.': {
    hi: 'किसी भी समय आसानी से मरीज़ दृश्य और डॉक्टर दृश्य के बीच स्विच करें।',
    mr: 'कधीही रुग्ण दृश्य आणि डॉक्टर दृश्य यांमध्ये सहज बदला.',
  },
  'Safe & Responsible Scope': { hi: 'सुरक्षित और जिम्मेदार दायरा', mr: 'सुरक्षित आणि जबाबदार व्याप्ती' },
  'Built strictly to coordinate healthcare access and human welfare — never medical diagnosis.': {
    hi: 'केवल स्वास्थ्य सेवा और मानव कल्याण समन्वय के लिए — चिकित्सा निदान के लिए नहीं।',
    mr: 'फक्त आरोग्यसेवा आणि मानव कल्याण समन्वयासाठी — वैद्यकीय निदानासाठी नाही.',
  },
  'Demo Community Impact Figures': {
    hi: 'डेमो सामुदायिक प्रभाव आंकड़े',
    mr: 'डेमो सामुदायिक प्रभाव आकडेवारी',
  },
  'Sample Network Overview': { hi: 'नमूना नेटवर्क अवलोकन', mr: 'नमुना नेटवर्क आढावा' },
  'Live counts reflect the simulated sample records and your interactive actions in this session.': {
    hi: 'लाइव संख्याएं इस सत्र में नमूना रिकॉर्ड और आपके इंटरैक्टिव कार्यों को दर्शाती हैं।',
    mr: 'थेट आकडे या सत्रातील नमुना नोंदी आणि तुमच्या कृती दर्शवतात.',
  },
  'Sample Hospitals & Clinics': { hi: 'नमूना अस्पताल और क्लिनिक', mr: 'नमुना रुग्णालये व दवाखाने' },
  'Registered Demo Donors': { hi: 'पंजीकृत डेमो रक्तदाता', mr: 'नोंदणीकृत डेमो रक्तदाते' },
  'Demo Appointments Tracked': { hi: 'ट्रैक किए गए डेमो अपॉइंटमेंट', mr: 'ट्रॅक केलेल्या डेमो अपॉइंटमेंट' },
  'Volunteer Tasks Listed': { hi: 'सूचीबद्ध स्वयंसेवक कार्य', mr: 'नोंदवलेली स्वयंसेवक कामे' },
  'Urgent Blood, Transport, or Medical Support?': {
    hi: 'तत्काल रक्त, परिवहन या चिकित्सा सहायता चाहिए?',
    mr: 'तातडीचे रक्त, वाहतूक किंवा वैद्यकीय मदत हवी आहे का?',
  },
  'Submit an Assistance Request or Find Matching Donors Right Now': {
    hi: 'अभी सहायता अनुरोध भेजें या उपयुक्त रक्तदाता खोजें',
    mr: 'आत्ताच मदतीची विनंती पाठवा किंवा योग्य रक्तदाता शोधा',
  },
  'Request Blood Aid': { hi: 'रक्त सहायता मांगें', mr: 'रक्त मदत मागा' },
  'Request Volunteer Help': { hi: 'स्वयंसेवक सहायता मांगें', mr: 'स्वयंसेवक मदत मागा' },

  // Cards & Headers
  'View Profile & 1h Slots': {
    hi: 'प्रोफ़ाइल और 1 घंटे के स्लॉट देखें',
    mr: 'प्रोफाइल आणि 1 तासाचे स्लॉट पहा',
  },
  'Book Slot': { hi: 'स्लॉट बुक करें', mr: 'स्लॉट बुक करा' },
  Book: { hi: 'बुक करें', mr: 'बुक करा' },
  '24/7 Emergency': { hi: '24/7 आपातकालीन', mr: '24/7 आपत्कालीन' },

  // Doctor & Patient Dashboards / Forms / Pages
  'Module 1 · Sample Facilities': { hi: 'मॉड्यूल 1 · नमूना केंद्र', mr: 'विभाग 1 · नमुना केंद्रे' },
  'Hospitals & Community Clinics': {
    hi: 'अस्पताल और सामुदायिक क्लिनिक',
    mr: 'रुग्णालये आणि सामुदायिक दवाखाने',
  },
  'Browse partner hospitals and neighborhood clinics by city, department, and 24/7 emergency support.': {
    hi: 'शहर, विभाग और 24/7 आपातकालीन सहायता के अनुसार भागीदार अस्पताल और क्लिनिक देखें।',
    mr: 'शहर, विभाग आणि 24/7 आपत्कालीन सेवेनुसार भागीदार रुग्णालये आणि दवाखाने पहा.',
  },
  'All Cities': { hi: 'सभी शहर', mr: 'सर्व शहरे' },
  'All Specializations': { hi: 'सभी विशेषज्ञताएं', mr: 'सर्व तज्ज्ञता' },
  'Any Day': { hi: 'कोई भी दिन', mr: 'कोणताही दिवस' },
  'Available Today': { hi: 'आज उपलब्ध', mr: 'आज उपलब्ध' },
  'Available Tomorrow': { hi: 'कल उपलब्ध', mr: 'उद्या उपलब्ध' },
  'Module 1 · Doctor Directory': { hi: 'मॉड्यूल 1 · डॉक्टर निर्देशिका', mr: 'विभाग 1 · डॉक्टर निर्देशिका' },
  'Find a Doctor & Check Open Slots': {
    hi: 'डॉक्टर खोजें और उपलब्ध स्लॉट देखें',
    mr: 'डॉक्टर शोधा आणि उपलब्ध स्लॉट पहा',
  },
  'Filter specialists by specialization, city, and availability, then view profiles or book an appointment slot.': {
    hi: 'विशेषज्ञता, शहर और उपलब्धता के अनुसार विशेषज्ञ चुनें, फिर प्रोफ़ाइल देखें या स्लॉट बुक करें।',
    mr: 'तज्ज्ञता, शहर आणि उपलब्धतेनुसार तज्ज्ञ निवडा, नंतर प्रोफाइल पहा किंवा स्लॉट बुक करा.',
  },
  'Browse Hospitals & Clinics': { hi: 'अस्पताल और क्लिनिक देखें', mr: 'रुग्णालये व दवाखाने पहा' },

  'Module 1 · Appointment Booking': { hi: 'मॉड्यूल 1 · अपॉइंटमेंट बुकिंग', mr: 'विभाग 1 · अपॉइंटमेंट बुकिंग' },
  'Book Doctor Appointment': { hi: 'डॉक्टर अपॉइंटमेंट बुक करें', mr: 'डॉक्टर अपॉइंटमेंट बुक करा' },
  'Select a doctor, pick an open slot, and receive instant simulated booking confirmation.': {
    hi: 'डॉक्टर चुनें, उपलब्ध स्लॉट चुनें और तुरंत डेमो बुकिंग पुष्टि प्राप्त करें।',
    mr: 'डॉक्टर निवडा, उपलब्ध स्लॉट निवडा आणि त्वरित डेमो बुकिंग पुष्टी मिळवा.',
  },
  'Patient & Slot Details': { hi: 'मरीज़ और स्लॉट विवरण', mr: 'रुग्ण आणि स्लॉट तपशील' },
  'Select Doctor *': { hi: 'डॉक्टर चुनें *', mr: 'डॉक्टर निवडा *' },
  'Preferred Date *': { hi: 'पसंदीदा तारीख *', mr: 'पसंतीची तारीख *' },
  'Choose 1-Hour Time Slot *': { hi: '1 घंटे का समय स्लॉट चुनें *', mr: '1 तासाचा वेळ स्लॉट निवडा *' },
  'Patient Full Name *': { hi: 'मरीज़ का पूरा नाम *', mr: 'रुग्णाचे पूर्ण नाव *' },
  'Mobile Number *': { hi: 'मोबाइल नंबर *', mr: 'मोबाइल नंबर *' },
  'Visit Reason / Notes': { hi: 'मुलाक़ात का कारण / नोट्स', mr: 'भेटीचे कारण / टीप' },
  'Confirm Simulated Appointment': {
    hi: 'डेमो अपॉइंटमेंट की पुष्टि करें',
    mr: 'डेमो अपॉइंटमेंट निश्चित करा',
  },
  'Selected Specialist': { hi: 'चयनित विशेषज्ञ', mr: 'निवडलेले तज्ज्ञ' },
  'Appointment History & Status': {
    hi: 'अपॉइंटमेंट इतिहास और स्थिति',
    mr: 'अपॉइंटमेंट इतिहास आणि स्थिती',
  },
  'Mark Completed': { hi: 'पूर्ण चिह्नित करें', mr: 'पूर्ण झाले' },
  Cancel: { hi: 'रद्द करें', mr: 'रद्द करा' },
  Lunch: { hi: 'भोजन अवकाश', mr: 'जेवणाची सुट्टी' },

  // Doctor Section & 30-Min Panel & Verification
  'Doctor Section · Login & Verification': {
    hi: 'डॉक्टर अनुभाग · लॉगिन और सत्यापन',
    mr: 'डॉक्टर विभाग · लॉगिन आणि पडताळणी',
  },
  'Doctor Login & Credential Verification': {
    hi: 'डॉक्टर लॉगिन और प्रमाणपत्र सत्यापन',
    mr: 'डॉक्टर लॉगिन आणि प्रमाणपत्र पडताळणी',
  },
  'Verify your name, email, phone OTP, Aadhaar, Medical Certificate number, and real certificate file to manage your available 1-hour slots.': {
    hi: 'अपने उपलब्ध 1-घंटे के स्लॉट प्रबंधित करने के लिए अपना नाम, ईमेल, फ़ोन ओटीपी, आधार, मेडिकल सर्टिफिकेट नंबर और वास्तविक सर्टिफिकेट सत्यापित करें।',
    mr: 'तुमचे उपलब्ध 1 तासाचे स्लॉट व्यवस्थापित करण्यासाठी तुमचे नाव, ईमेल, फोन ओटीपी, आधार, मेडिकल सर्टिफिकेट क्रमांक आणि मूळ प्रमाणपत्र पडताळा.',
  },
  'Doctor Section Only · Multi-Step Verification': {
    hi: 'केवल डॉक्टर अनुभाग · बहु-चरणीय सत्यापन',
    mr: 'फक्त डॉक्टर विभाग · बहु-टप्प्याची पडताळणी',
  },
  'Doctor Sign In & Credential Verification': {
    hi: 'डॉक्टर साइन इन और प्रमाणपत्र सत्यापन',
    mr: 'डॉक्टर साइन इन आणि प्रमाणपत्र पडताळणी',
  },
  'Enter your details, verify mobile OTP, verify Aadhaar, verify your Medical Certificate Number, and upload your real certificate file.': {
    hi: 'अपना विवरण दर्ज करें, मोबाइल ओटीपी, आधार, मेडिकल सर्टिफिकेट नंबर सत्यापित करें और वास्तविक सर्टिफिकेट फ़ाइल अपलोड करें।',
    mr: 'तुमची माहिती भरा, मोबाइल ओटीपी, आधार, मेडिकल सर्टिफिकेट क्रमांक पडताळा आणि मूळ प्रमाणपत्र फाइल अपलोड करा.',
  },
  '1. Doctor Profile Information': {
    hi: '1. डॉक्टर प्रोफ़ाइल जानकारी',
    mr: '1. डॉक्टर प्रोफाइल माहिती',
  },
  'Doctor Full Name *': { hi: 'डॉक्टर का पूरा नाम *', mr: 'डॉक्टरांचे पूर्ण नाव *' },
  'Email Address *': { hi: 'ईमेल पता *', mr: 'ईमेल पत्ता *' },
  Specialization: { hi: 'विशेषज्ञता', mr: 'तज्ज्ञता' },
  City: { hi: 'शहर', mr: 'शहर' },
  '2. Phone Number & OTP Verification': {
    hi: '2. फ़ोन नंबर और ओटीपी सत्यापन',
    mr: '2. फोन नंबर आणि ओटीपी पडताळणी',
  },
  'OTP Verified': { hi: 'ओटीपी सत्यापित', mr: 'ओटीपी पडताळले' },
  'Send OTP': { hi: 'ओटीपी भेजें', mr: 'ओटीपी पाठवा' },
  'Resend OTP': { hi: 'ओटीपी पुनः भेजें', mr: 'ओटीपी पुन्हा पाठवा' },
  'Verify OTP': { hi: 'ओटीपी सत्यापित करें', mr: 'ओटीपी पडताळा' },
  '3. Aadhaar Verification (Demo Simulation)': {
    hi: '3. आधार सत्यापन (डेमो सिमुलेशन)',
    mr: '3. आधार पडताळणी (डेमो सिम्युलेशन)',
  },
  'Aadhaar Verified': { hi: 'आधार सत्यापित', mr: 'आधार पडताळले' },
  '12-Digit Aadhaar Number *': {
    hi: '12 अंकों का आधार नंबर *',
    mr: '12 अंकी आधार क्रमांक *',
  },
  'Verify Aadhaar': { hi: 'आधार सत्यापित करें', mr: 'आधार पडताळा' },
  '4. Medical Certificate Number & Real Certificate Verification': {
    hi: '4. मेडिकल सर्टिफिकेट नंबर और वास्तविक प्रमाणपत्र सत्यापन',
    mr: '4. मेडिकल सर्टिफिकेट क्रमांक आणि मूळ प्रमाणपत्र पडताळणी',
  },
  'Certificate Verified': { hi: 'प्रमाणपत्र सत्यापित', mr: 'प्रमाणपत्र पडताळले' },
  'Medical Certificate / Council Registration No. *': {
    hi: 'मेडिकल सर्टिफिकेट / काउंसिल पंजीकरण संख्या *',
    mr: 'मेडिकल सर्टिफिकेट / कौन्सिल नोंदणी क्रमांक *',
  },
  'Verify Certificate No.': {
    hi: 'सर्टिफिकेट नंबर सत्यापित करें',
    mr: 'सर्टिफिकेट क्रमांक पडताळा',
  },
  'Upload Real Medical Certificate Document (PDF / PNG / JPG) *': {
    hi: 'वास्तविक मेडिकल सर्टिफिकेट दस्तावेज़ अपलोड करें (PDF / PNG / JPG) *',
    mr: 'मूळ मेडिकल सर्टिफिकेट कागदपत्र अपलोड करा (PDF / PNG / JPG) *',
  },
  'Upload Real Certificate': { hi: 'वास्तविक सर्टिफिकेट अपलोड करें', mr: 'मूळ प्रमाणपत्र अपलोड करा' },
  'Replace Certificate File': { hi: 'फ़ाइल बदलें', mr: 'फाइल बदला' },
  'Complete Verification & Open Doctor Hub': {
    hi: 'सत्यापन पूर्ण करें और डॉक्टर हब खोलें',
    mr: 'पडताळणी पूर्ण करा आणि डॉक्टर हब उघडा',
  },
  'Switch to Patient View': { hi: 'मरीज़ दृश्य पर जाएं', mr: 'रुग्ण दृश्यावर जा' },
  'Doctor Sign Out': { hi: 'डॉक्टर साइन आउट', mr: 'डॉक्टर साइन आउट' },
  '30-Minute Response Window': {
    hi: '30-मिनट प्रतिक्रिया समय',
    mr: '30 मिनिटांचा प्रतिसाद कालावधी',
  },
  'Appointment Requests — Accept or Reject Within Half Hour': {
    hi: 'अपॉइंटमेंट अनुरोध — आधे घंटे के भीतर स्वीकार या अस्वीकार करें',
    mr: 'अपॉइंटमेंट विनंत्या — अर्ध्या तासात मंजूर किंवा नाकारा',
  },
  Accept: { hi: 'स्वीकार करें', mr: 'मंजूर करा' },
  Reject: { hi: 'अस्वीकार करें', mr: 'नाकारा' },
  'Set Available Consultation Times (1-Hour Slots)': {
    hi: 'उपलब्ध परामर्श समय सेट करें (1-घंटे के स्लॉट)',
    mr: 'उपलब्ध सल्लामसलत वेळ सेट करा (1 तासाचे स्लॉट)',
  },
  'Create Total Time Slots & Lunch Break': {
    hi: 'कुल समय स्लॉट और लंच ब्रेक बनाएं',
    mr: 'एकूण वेळ स्लॉट आणि जेवणाची सुट्टी तयार करा',
  },
  'Available From': { hi: 'से उपलब्ध', mr: 'पासून उपलब्ध' },
  'Available Until': { hi: 'तक उपलब्ध', mr: 'पर्यंत उपलब्ध' },
  'Doctor Lunch Break': { hi: 'डॉक्टर लंच ब्रेक', mr: 'डॉक्टर जेवणाची सुट्टी' },
  'Lunch Start': { hi: 'लंच शुरू', mr: 'जेवण सुरुवात' },
  'Lunch End': { hi: 'लंच समाप्त', mr: 'जेवण समाप्ती' },
  'Save 1-Hour Slots & Lunch Time': {
    hi: '1-घंटे के स्लॉट और लंच समय सहेजें',
    mr: '1 तासाचे स्लॉट आणि जेवणाची वेळ जतन करा',
  },

  // Module 2 & 3 & Auth & Contact & About & Services
  'Module 2 · Blood Assistance': { hi: 'मॉड्यूल 2 · रक्त सहायता', mr: 'विभाग 2 · रक्त मदत' },
  'Blood Donation & Emergency Requests': {
    hi: 'रक्तदान और आपातकालीन अनुरोध',
    mr: 'रक्तदान आणि आपत्कालीन विनंत्या',
  },
  'Find Registered Blood Donors': {
    hi: 'पंजीकृत रक्तदाता खोजें',
    mr: 'नोंदणीकृत रक्तदाते शोधा',
  },
  'Module 2 · Blood Donor Directory': {
    hi: 'मॉड्यूल 2 · रक्तदाता निर्देशिका',
    mr: 'विभाग 2 · रक्तदाता निर्देशिका',
  },
  'Module 2 · Medical Assistance': {
    hi: 'मॉड्यूल 2 · चिकित्सा सहायता',
    mr: 'विभाग 2 · वैद्यकीय मदत',
  },
  'Medicine & Medical Assistance': {
    hi: 'दवा और चिकित्सा सहायता',
    mr: 'औषधे आणि वैद्यकीय मदत',
  },
  'Module 3 · Community Support': {
    hi: 'मॉड्यूल 3 · सामुदायिक सहायता',
    mr: 'विभाग 3 · सामुदायिक मदत',
  },
  'Community & Volunteer Assistance': {
    hi: 'सामुदायिक और स्वयंसेवक सहायता',
    mr: 'सामुदायिक आणि स्वयंसेवक मदत',
  },
  'Hospital Transportation': { hi: 'अस्पताल परिवहन', mr: 'रुग्णालय वाहतूक' },
  'Medical Supplies': { hi: 'चिकित्सा आपूर्ति', mr: 'वैद्यकीय साहित्य' },
  'Elderly Care': { hi: 'बुजुर्ग देखभाल', mr: 'ज्येष्ठ नागरिक सेवा' },
  'Module 3 · Volunteer Onboarding': {
    hi: 'मॉड्यूल 3 · स्वयंसेवक पंजीकरण',
    mr: 'विभाग 3 · स्वयंसेवक नोंदणी',
  },
  'Register as a Community Volunteer': {
    hi: 'सामुदायिक स्वयंसेवक के रूप में पंजीकरण करें',
    mr: 'सामुदायिक स्वयंसेवक म्हणून नोंदणी करा',
  },
  'Provider & Volunteer View': {
    hi: 'प्रदाता और स्वयंसेवक दृश्य',
    mr: 'प्रदाता आणि स्वयंसेवक दृश्य',
  },
  'Volunteer & Assistance Operations Hub': {
    hi: 'स्वयंसेवक एवं सहायता संचालन हब',
    mr: 'स्वयंसेवक आणि मदत संचालन हब',
  },
  'About Vitality': { hi: 'Vitality के बारे में', mr: 'Vitality बद्दल' },
  'All Modules': { hi: 'सभी सेवाएं', mr: 'सर्व विभाग' },
  'Healthcare & Human Welfare Services': {
    hi: 'स्वास्थ्य सेवा और मानव कल्याण सेवाएं',
    mr: 'आरोग्यसेवा आणि मानव कल्याण सेवा',
  },
  'Contact Vitality': { hi: 'Vitality से संपर्क करें', mr: 'Vitality शी संपर्क साधा' },
  'Help & Coordination Desk': { hi: 'सहायता और समन्वय डेस्क', mr: 'मदत आणि समन्वय कक्ष' },
  'Role-Based Demo Access': { hi: 'भूमिका-आधारित डेमो प्रवेश', mr: 'भूमिका-आधारित डेमो प्रवेश' },
  'Sign In or Create Demo Account': {
    hi: 'साइन इन करें या डेमो खाता बनाएं',
    mr: 'साइन इन करा किंवा डेमो खाते तयार करा',
  },
  'Patient & Family View': { hi: 'मरीज़ और परिवार दृश्य', mr: 'रुग्ण आणि कुटुंब दृश्य' },
  Appointments: { hi: 'अपॉइंटमेंट', mr: 'अपॉइंटमेंट' },
  'Blood & Medical Requests': {
    hi: 'रक्त और चिकित्सा अनुरोध',
    mr: 'रक्त आणि वैद्यकीय विनंत्या',
  },
  'Community Support Tasks': { hi: 'सामुदायिक सहायता कार्य', mr: 'सामुदायिक मदत कामे' },
  'My Healthcare Appointments': {
    hi: 'मेरे स्वास्थ्य अपॉइंटमेंट',
    mr: 'माझ्या आरोग्य अपॉइंटमेंट',
  },
  'Medical & Blood Assistance Status': {
    hi: 'चिकित्सा और रक्त सहायता स्थिति',
    mr: 'वैद्यकीय आणि रक्त मदत स्थिती',
  },
  'Community Support & Volunteer Progress': {
    hi: 'सामुदायिक सहायता और स्वयंसेवक प्रगति',
    mr: 'सामुदायिक मदत आणि स्वयंसेवक प्रगती',
  },
  'Clear Care Discovery': { hi: 'स्पष्ट सेवा खोज', mr: 'सोपी आरोग्यसेवा शोध' },
  'Families can browse hospitals, clinics, and doctors by specialty and city, inspect open slots, and confirm appointments without navigating fragmented portals.': {
    hi: 'परिवार विशेषज्ञता और शहर के अनुसार अस्पताल, क्लिनिक और डॉक्टर देख सकते हैं और बिना भटके अपॉइंटमेंट बुक कर सकते हैं।',
    mr: 'कुटुंबे तज्ज्ञता आणि शहरानुसार रुग्णालये, दवाखाने व डॉक्टर पाहू शकतात आणि थेट अपॉइंटमेंट बुक करू शकतात.',
  },
  'Practical Human Welfare': { hi: 'व्यावहारिक मानव कल्याण', mr: 'व्यावहारिक मानव कल्याण' },
  'Beyond clinic visits, Vitality coordinates blood donor matching, medicine access, hospital transportation, and elderly care support through community volunteers.': {
    hi: 'क्लिनिक विज़िट के अलावा, Vitality स्वयंसेवकों के माध्यम से रक्तदाता मिलान, दवा सहायता, अस्पताल परिवहन और बुजुर्ग देखभाल का समन्वय करता है।',
    mr: 'दवाखान्याच्या भेटींव्यतिरिक्त, Vitality स्वयंसेवकांमार्फत रक्तदाता जुळवणी, औषध मदत, रुग्णालय वाहतूक आणि ज्येष्ठ सेवेचे समन्वय करते.',
  },
  'Connecting Patients, Care Providers & Community Volunteers': {
    hi: 'मरीज़ों, स्वास्थ्य प्रदाताओं और स्वयंसेवकों को जोड़ना',
    mr: 'रुग्ण, आरोग्य प्रदाते आणि स्वयंसेवकांना जोडणे',
  },
  'Built for Track 03 – Healthcare & Human Welfare to make finding doctors, medical aid, blood donors, and practical support effortless.': {
    hi: 'डॉक्टर, चिकित्सा सहायता, रक्तदाता और व्यावहारिक मदद खोजने को आसान बनाने के लिए निर्मित।',
    mr: 'डॉक्टर, वैद्यकीय मदत, रक्तदाते आणि व्यावहारिक मदत शोधणे सोपे करण्यासाठी तयार केलेले.',
  },
  'Select any service below to explore sample listings, submit requests, or track live demo status updates.': {
    hi: 'नमूना सूची देखने, अनुरोध भेजने या लाइव स्थिति ट्रैक करने के लिए नीचे से कोई भी सेवा चुनें।',
    mr: 'नमुना यादी पाहण्यासाठी, विनंती पाठवण्यासाठी किंवा थेट स्थिती तपासण्यासाठी खालील सेवा निवडा.',
  },
  'Hospitals & Clinics Directory': {
    hi: 'अस्पताल और क्लिनिक निर्देशिका',
    mr: 'रुग्णालये आणि दवाखाने निर्देशिका',
  },
  'Explore verified partner hospitals and neighborhood clinics with emergency availability and departments.': {
    hi: 'आपातकालीन उपलब्धता और विभागों के साथ सत्यापित अस्पताल और क्लिनिक देखें।',
    mr: 'आपत्कालीन उपलब्धता आणि विभागांसह भागीदार रुग्णालये व दवाखाने पहा.',
  },
  'Browse Facilities': { hi: 'सुविधाएं देखें', mr: 'केंद्रे पहा' },
  'Doctor Directory & Slots': { hi: 'डॉक्टर निर्देशिका और स्लॉट', mr: 'डॉक्टर निर्देशिका आणि स्लॉट' },
  'Filter specialists by city and department, view profiles, and inspect open 1-hour appointment slots.': {
    hi: 'शहर और विभाग के अनुसार विशेषज्ञ फ़िल्टर करें, प्रोफ़ाइल देखें और 1 घंटे के स्लॉट जांचें।',
    mr: 'शहर आणि विभागानुसार तज्ज्ञ निवडा, प्रोफाइल पहा आणि 1 तासाचे स्लॉट तपासा.',
  },
  'Appointment Booking & Status': { hi: 'अपॉइंटमेंट बुकिंग और स्थिति', mr: 'अपॉइंटमेंट बुकिंग आणि स्थिती' },
  'Book a simulated consultation, receive confirmation, and optionally link volunteer transport.': {
    hi: 'डेमो परामर्श बुक करें, पुष्टि प्राप्त करें और चाहें तो स्वयंसेवक परिवहन जोड़ें।',
    mr: 'डेमो सल्लामसलत बुक करा, पुष्टी मिळवा आणि हवे असल्यास स्वयंसेवक वाहतूक जोडा.',
  },
  'Doctor Availability & Lunch Schedule': {
    hi: 'डॉक्टर उपलब्धता और लंच समय',
    mr: 'डॉक्टर उपलब्धता आणि जेवणाची वेळ',
  },
  'Publish your 1-hour consultation slots, lunch break, and available appointment hours in Doctor Hub.': {
    hi: 'डॉक्टर हब में अपने 1-घंटे के परामर्श स्लॉट, लंच ब्रेक और उपलब्ध घंटे प्रकाशित करें।',
    mr: 'डॉक्टर हबमध्ये तुमचे 1 तासाचे सल्लामसलत स्लॉट, जेवणाची सुट्टी आणि उपलब्ध वेळ प्रसिद्ध करा.',
  },
  'Open Doctor Availability Hub': {
    hi: 'डॉक्टर उपलब्धता हब खोलें',
    mr: 'डॉक्टर उपलब्धता हब उघडा',
  },
  'Blood Requests & Donor Lookup': {
    hi: 'रक्त अनुरोध और दाता खोज',
    mr: 'रक्त विनंत्या आणि दाता शोध',
  },
  'Post blood needs and filter matching donors by blood group (A+, O-, B-, etc.) and location.': {
    hi: 'रक्त आवश्यकता दर्ज करें और रक्त समूह (A+, O-, B-) तथा शहर के अनुसार दाता खोजें।',
    mr: 'रक्ताची गरज नोंदवा आणि रक्तगट (A+, O-, B-) व शहरानुसार रक्तदाते शोधा.',
  },
  'Medicine & Medical Assistance Request': {
    hi: 'दवा और चिकित्सा सहायता अनुरोध',
    mr: 'औषध आणि वैद्यकीय मदत विनंती',
  },
  'Submit prescription or equipment aid requests and match with local pharmacies and welfare trusts.': {
    hi: 'दवा या उपकरण सहायता अनुरोध भेजें और स्थानीय फ़ार्मेसी व कल्याण ट्रस्ट से जुड़ें।',
    mr: 'औषध किंवा उपकरणांच्या मदतीची विनंती पाठवा आणि स्थानिक फार्मसी व ट्रस्टशी जुळवा.',
  },
  'Request Medical Aid': { hi: 'चिकित्सा सहायता मांगें', mr: 'वैद्यकीय मदत मागा' },
  'Community & Volunteer Care': { hi: 'सामुदायिक और स्वयंसेवक देखभाल', mr: 'सामुदायिक आणि स्वयंसेवक सेवा' },
  'Request hospital transport, medical supplies, or elderly care — or register as a volunteer to help.': {
    hi: 'अस्पताल परिवहन, चिकित्सा सामग्री या बुजुर्ग देखभाल मांगें — या मदद के लिए स्वयंसेवक बनें।',
    mr: 'रुग्णालय वाहतूक, वैद्यकीय साहित्य किंवा ज्येष्ठ सेवा मागा — किंवा स्वयंसेवक म्हणून नोंदणी करा.',
  },
  'Open Community Support': { hi: 'सामुदायिक सहायता खोलें', mr: 'सामुदायिक मदत उघडा' },
  'Submit Medical Assistance Request': {
    hi: 'चिकित्सा सहायता अनुरोध भेजें',
    mr: 'वैद्यकीय मदत विनंती पाठवा',
  },
  'Request Blood Units': { hi: 'रक्त यूनिट अनुरोध करें', mr: 'रक्त युनिटची विनंती करा' },
  'Register as Blood Donor': { hi: 'रक्तदाता के रूप में पंजीकरण करें', mr: 'रक्तदाता म्हणून नोंदणी करा' },
  'All Blood Groups': { hi: 'सभी रक्त समूह', mr: 'सर्व रक्तगट' },
  'Accept Task': { hi: 'कार्य स्वीकार करें', mr: 'काम स्वीकारा' },
  'Support Channels': { hi: 'सहायता चैनल', mr: 'मदत माध्यमे' },
  'Send a Message (Demo Simulation)': {
    hi: 'संदेश भेजें (डेमो सिमुलेशन)',
    mr: 'संदेश पाठवा (डेमो सिम्युलेशन)',
  },
  'Sign In (Demo)': { hi: 'साइन इन (डेमो)', mr: 'साइन इन (डेमो)' },
  'Register (Demo)': { hi: 'पंजीकरण (डेमो)', mr: 'नोंदणी (डेमो)' },
  'Account Role': { hi: 'खाता भूमिका', mr: 'खाते भूमिका' },
  'Password (Demo) *': { hi: 'पासवर्ड (डेमो) *', mr: 'पासवर्ड (डेमो) *' },
  'Verified Doctor View': { hi: 'सत्यापित डॉक्टर दृश्य', mr: 'पडताळलेले डॉक्टर दृश्य' },
  'Set the exact 1-hour times you are available for appointments, configure lunch breaks, and manage scheduled patient consultations.': {
    hi: 'अपॉइंटमेंट के लिए उपलब्ध सटीक 1-घंटे का समय सेट करें, लंच ब्रेक तय करें और निर्धारित परामर्श प्रबंधित करें।',
    mr: 'अपॉइंटमेंटसाठी उपलब्ध असलेली अचूक 1 तासाची वेळ सेट करा, जेवणाची सुट्टी ठरवा आणि रुग्णांच्या भेटी व्यवस्थापित करा.',
  },
  'Doctor Appointment & Availability Hub': {
    hi: 'डॉक्टर अपॉइंटमेंट और उपलब्धता हब',
    mr: 'डॉक्टर अपॉइंटमेंट आणि उपलब्धता हब',
  },
  'Blood Group *': { hi: 'रक्त समूह *', mr: 'रक्तगट *' },
  'Units Needed *': { hi: 'आवश्यक यूनिट *', mr: 'लागणारे युनिट *' },
  Urgency: { hi: 'प्राथमिकता', mr: 'तातडी' },
  'Hospital Name': { hi: 'अस्पताल का नाम', mr: 'रुग्णालयाचे नाव' },
  'Full Name *': { hi: 'पूरा नाम *', mr: 'पूर्ण नाव *' },
  'Submit Blood Request & Match Donors': {
    hi: 'रक्त अनुरोध सबमिट करें और दाता खोजें',
    mr: 'रक्त विनंती पाठवा आणि दाते शोधा',
  },
  'Join Demo Donor Directory': {
    hi: 'डेमो रक्तदाता निर्देशिका से जुड़ें',
    mr: 'डेमो रक्तदाता यादीत सामील व्हा',
  },
  'Active Blood Requests': { hi: 'सक्रिय रक्त अनुरोध', mr: 'सक्रिय रक्त विनंत्या' },
  'Assistance Type': { hi: 'सहायता प्रकार', mr: 'मदतीचा प्रकार' },
  'Medicine / Assistance Title *': {
    hi: 'दवा / सहायता शीर्षक *',
    mr: 'औषध / मदतीचे नाव *',
  },
  'Patient / Requester Name *': {
    hi: 'मरीज़ / आवेदक का नाम *',
    mr: 'रुग्ण / विनंतीकर्त्याचे नाव *',
  },
  'Contact Phone *': { hi: 'संपर्क फ़ोन *', mr: 'संपर्क फोन *' },
  'Prescription / Notes': { hi: 'प्रिस्क्रिप्शन / नोट्स', mr: 'प्रिस्क्रिप्शन / टीप' },
  'Request Practical Assistance': {
    hi: 'व्यावहारिक सहायता का अनुरोध करें',
    mr: 'व्यावहारिक मदतीची विनंती करा',
  },
  'Support Category': { hi: 'सहायता श्रेणी', mr: 'मदतीचा प्रकार' },
  'Request Title *': { hi: 'अनुरोध शीर्षक *', mr: 'विनंतीचे शीर्षक *' },
  'Pickup / Visit Address *': { hi: 'पिकअप / पता *', mr: 'पिकअप / पत्ता *' },
  'Post Support Request (Demo)': {
    hi: 'सहायता अनुरोध पोस्ट करें (डेमो)',
    mr: 'मदतीची विनंती पोस्ट करा (डेमो)',
  },
  'Open Assistance Requests': { hi: 'खुले सहायता अनुरोध', mr: 'खुल्या मदतीच्या विनंत्या' },
  'Active Assistance Tasks': { hi: 'सक्रिय सहायता कार्य', mr: 'सक्रिय मदत कामे' },
  'Completed Assistance': { hi: 'पूर्ण सहायता', mr: 'पूर्ण झालेली मदत' },
  'Message *': { hi: 'संदेश *', mr: 'संदेश *' },
  Topic: { hi: 'विषय', mr: 'विषय' },
  'Submit Demo Inquiry': { hi: 'डेमो संदेश भेजें', mr: 'डेमो चौकशी पाठवा' },

  // Patient Emergency SOS & Relative Contact
  Emergency: { hi: 'आपातकाल', mr: 'आपत्कालीन' },
  'Emergency SOS': { hi: 'आपातकालीन SOS', mr: 'आपत्कालीन SOS' },
  'Emergency SOS Alert': { hi: 'आपातकालीन SOS अलर्ट', mr: 'आपत्कालीन SOS सूचना' },
  'Patient Emergency SOS (Demo Simulation)': {
    hi: 'मरीज़ आपातकालीन SOS (डेमो सिमुलेशन)',
    mr: 'रुग्ण आपत्कालीन SOS (डेमो सिम्युलेशन)',
  },
  'Notify Ambulance, Police & Relative': {
    hi: 'एम्बुलेंस, पुलिस और रिश्तेदार को सूचित करें',
    mr: 'रुग्णवाहिका, पोलीस आणि नातेवाईकाला कळवा',
  },
  'Emergency Notifications Dispatched': {
    hi: 'आपातकालीन सूचनाएं भेजी गईं',
    mr: 'आपत्कालीन सूचना पाठवल्या गेल्या',
  },
  'Simulated alert logged for': {
    hi: 'सिमुलेटेड अलर्ट दर्ज किया गया:',
    mr: 'डेमो सूचना नोंदवली गेली:',
  },
  Ambulance: { hi: 'एम्बुलेंस', mr: 'रुग्णवाहिका' },
  Police: { hi: 'पुलिस', mr: 'पोलीस' },
  Relative: { hi: 'रिश्तेदार', mr: 'नातेवाईक' },
  'Notified (Demo)': { hi: 'सूचित (डेमो)', mr: 'सूचित केले (डेमो)' },
  'For a real life-threatening emergency, immediately call 108 (Ambulance) or 112 (Police).': {
    hi: 'वास्तविक जीवन-संकट में तुरंत 108 (एम्बुलेंस) या 112 (पुलिस) पर कॉल करें।',
    mr: 'प्रत्यक्ष जीवघेण्या आपत्कालीन परिस्थितीत ताबडतोब 108 (रुग्णवाहिका) किंवा 112 (पोलीस) वर कॉल करा.',
  },
  'Send Another Alert': { hi: 'एक और अलर्ट भेजें', mr: 'आणखी एक सूचना पाठवा' },
  'Not set': { hi: 'सेट नहीं', mr: 'सेट नाही' },
  'Relative Name': { hi: 'रिश्तेदार का नाम', mr: 'नातेवाईकाचे नाव' },
  'Relative Mobile Number *': {
    hi: 'रिश्तेदार का मोबाइल नंबर *',
    mr: 'नातेवाईकाचा मोबाइल नंबर *',
  },
  'Emergency Note (Optional)': {
    hi: 'आपातकालीन नोट (वैकल्पिक)',
    mr: 'आपत्कालीन टीप (ऐच्छिक)',
  },
  'Send Emergency Alert Now': {
    hi: 'अभी आपातकालीन अलर्ट भेजें',
    mr: 'आत्ता आपत्कालीन सूचना पाठवा',
  },
  'Demo SOS alert(s) logged this session': {
    hi: 'इस सत्र में दर्ज डेमो SOS अलर्ट',
    mr: 'या सत्रात नोंदवलेले डेमो SOS अलर्ट',
  },
  'Emergency Relative Contact (Patient Only)': {
    hi: 'आपातकालीन रिश्तेदार संपर्क (केवल मरीज़ के लिए)',
    mr: 'आपत्कालीन नातेवाईक संपर्क (फक्त रुग्णासाठी)',
  },
  'Used when you press the Patient Emergency SOS button alongside Ambulance (108) & Police (112).': {
    hi: 'जब आप मरीज़ आपातकालीन SOS बटन दबाते हैं, तो एम्बुलेंस (108) और पुलिस (112) के साथ उपयोग किया जाता है।',
    mr: 'रुग्ण आपत्कालीन SOS बटण दाबल्यावर रुग्णवाहिका (108) आणि पोलीस (112) यांच्यासोबत वापरले जाते.',
  },
  'Emergency SOS & Relative Contact': {
    hi: 'आपातकालीन SOS और रिश्तेदार संपर्क',
    mr: 'आपत्कालीन SOS आणि नातेवाईक संपर्क',
  },
  'Registered Relative': { hi: 'पंजीकृत रिश्तेदार', mr: 'नोंदणीकृत नातेवाईक' },
  'Family Relative': { hi: 'परिवार के सदस्य', mr: 'कुटुंबातील सदस्य' },
  'Not set — update on Patient Login': {
    hi: 'सेट नहीं — मरीज़ लॉगिन पर अपडेट करें',
    mr: 'सेट नाही — रुग्ण लॉगिनवर अपडेट करा',
  },
  'Update Relative Number': {
    hi: 'रिश्तेदार नंबर अपडेट करें',
    mr: 'नातेवाईक नंबर अपडेट करा',
  },
  'Trigger Emergency SOS': {
    hi: 'आपातकालीन SOS भेजें',
    mr: 'आपत्कालीन SOS पाठवा',
  },
  'Smart Specialist & Nearest Hospital Finder': {
    hi: 'विशेषज्ञ और नजदीकी अस्पताल खोजक',
    mr: 'तज्ज्ञ आणि जवळचे रुग्णालय शोधक',
  },
  'Use My GPS Location': {
    hi: 'मेरा GPS स्थान उपयोग करें',
    mr: 'माझे GPS स्थान वापरा',
  },
  'Detecting GPS...': { hi: 'GPS खोजा जा रहा है...', mr: 'GPS शोधत आहे...' },
  'GPS Active ✓': { hi: 'GPS सक्रिय ✓', mr: 'GPS सक्रिय ✓' },
  '1. Choose Specialization': { hi: '1. विशेषज्ञता चुनें', mr: '1. तज्ज्ञता निवडा' },
  '2. Your City / Location': { hi: '2. आपका शहर / स्थान', mr: '2. तुमचे शहर / स्थान' },
  'Nearest Hospital': { hi: 'नजदीकी अस्पताल', mr: 'जवळचे रुग्णालय' },
  away: { hi: 'दूर', mr: 'अंतरावर' },
  'Suggested Doctors': { hi: 'सुझाए गए डॉक्टर', mr: 'सुचवलेले डॉक्टर' },
  Nearest: { hi: 'नजदीकी', mr: 'जवळचे' },
  Dark: { hi: 'डार्क', mr: 'डार्क' },
  Light: { hi: 'लाइट', mr: 'लाइट' },
  'Dark Mode': { hi: 'डार्क मोड', mr: 'डार्क मोड' },
  'Light Mode': { hi: 'लाइट मोड', mr: 'लाइट मोड' },
  'Consultation Payment (Demo Checkout)': {
    hi: 'परामर्श शुल्क भुगतान (डेमो चेकआउट)',
    mr: 'सल्लामसलत शुल्क पेमेंट (डेमो चेकआउट)',
  },
  'Booking fee scales with doctor review stars': {
    hi: 'बुकिंग शुल्क डॉक्टर की समीक्षा (स्टार रेटिंग) के अनुसार तय होता है',
    mr: 'बुकिंग शुल्क डॉक्टरांच्या स्टार रेटिंगनुसार ठरते',
  },
  'Top-Rated Specialist': { hi: 'शीर्ष-रेटेड विशेषज्ञ', mr: 'सर्वोत्तम-रेटेड तज्ज्ञ' },
  'Highly Rated': { hi: 'उच्च रेटिंग प्राप्त', mr: 'उच्च रेटिंग' },
  'Standard Care': { hi: 'मानक सेवा', mr: 'मानक सेवा' },
  'Accessible Care': { hi: 'सुलभ सेवा', mr: 'सुलभ सेवा' },
  'Total Payable': { hi: 'कुल देय राशि', mr: 'एकूण देय रक्कम' },
  UPI: { hi: 'यूपीआई (UPI)', mr: 'यूपीआय (UPI)' },
  Card: { hi: 'कार्ड', mr: 'कार्ड' },
  'Net Banking': { hi: 'नेट बैंकिंग', mr: 'नेट बँकिंग' },
  'UPI ID (PhonePe / GPay / BHIM) *': {
    hi: 'UPI आईडी (PhonePe / GPay / BHIM) *',
    mr: 'UPI आयडी (PhonePe / GPay / BHIM) *',
  },
  'Card Number *': { hi: 'कार्ड नंबर *', mr: 'कार्ड क्रमांक *' },
  'Expiry *': { hi: 'समाप्ति *', mr: 'अंतिम मुदत *' },
  'Select Bank *': { hi: 'बैंक चुनें *', mr: 'बँक निवडा *' },
  'Simulated demo payment only (no real money charged). Auto-refunded in demo if doctor rejects or you cancel.': {
    hi: 'केवल डेमो भुगतान (कोई वास्तविक पैसा नहीं काटा जाता)। डॉक्टर द्वारा अस्वीकार या रद्द करने पर स्वतः रिफंड होता है।',
    mr: 'फक्त डेमो पेमेंट (प्रत्यक्ष पैसे कापले जात नाहीत). डॉक्टरांनी नाकारल्यास किंवा रद्द केल्यास आपोआप रिफंड होते.',
  },
  Pay: { hi: 'भुगतान करें', mr: 'पैसे भरा' },
  'Payment Paid (Demo)': { hi: 'भुगतान पूर्ण (डेमो)', mr: 'पेमेंट पूर्ण (डेमो)' },
  'Pay with Google Pay (Demo)': {
    hi: 'Google Pay (GPay डेमो) से भुगतान करें',
    mr: 'Google Pay (GPay डेमो) ने पेमेंट करा',
  },
  'Google Pay UPI ID *': { hi: 'Google Pay UPI आईडी *', mr: 'Google Pay UPI आयडी *' },
  'Linked Bank Account': { hi: 'लिंक किया गया बैंक खाता', mr: 'जोडलेले बँक खाते' },
  'Simulated UPI Payment · No real money charged': {
    hi: 'सिमुलेटेड UPI भुगतान · कोई वास्तविक पैसा नहीं काटा जाता',
    mr: 'सिम्युलेटेड UPI पेमेंट · प्रत्यक्ष पैसे कापले जात नाहीत',
  },
  'Paying To': { hi: 'भुगतान प्राप्तकर्ता', mr: 'पेमेंट प्राप्तकर्ता' },
  'Enter 4-Digit GPay UPI PIN (Demo)': {
    hi: '4-अंकीय GPay UPI पिन दर्ज करें (डेमो)',
    mr: '4-अंकी GPay UPI पिन टाका (डेमो)',
  },
  'Fill Demo PIN (1234)': { hi: 'डेमो पिन भरें (1234)', mr: 'डेमो पिन भरा (1234)' },
  'Processing Google Pay Payment...': {
    hi: 'Google Pay भुगतान प्रक्रिया में है...',
    mr: 'Google Pay पेमेंट प्रक्रिया सुरू आहे...',
  },
  'Paid via Google Pay!': { hi: 'Google Pay द्वारा भुगतान सफल!', mr: 'Google Pay ने पेमेंट यशस्वी!' },
  'Confirming Appointment...': { hi: 'अपॉइंटमेंट की पुष्टि हो रही है...', mr: 'अपॉइंटमेंट निश्चित होत आहे...' },
  '24×7 AI First-Aid': { hi: '24×7 AI प्राथमिक उपचार', mr: '24×7 AI प्रथमोपचार' },
  '24×7 AI First-Aid Chat': { hi: '24×7 AI प्राथमिक उपचार चैट', mr: '24×7 AI प्रथमोपचार चॅट' },
  'Open 24×7 First-Aid AI Assistant': {
    hi: '24×7 प्राथमिक उपचार AI सहायक खोलें',
    mr: '24×7 प्रथमोपचार AI सहाय्यक उघडा',
  },
  '24×7 Active · Patient Aid': { hi: '24×7 सक्रिय · रोगी सहायता', mr: '24×7 कार्यरत · रुग्ण मदत' },
  'AI First-Aid Chat': { hi: 'AI प्राथमिक उपचार चैट', mr: 'AI प्रथमोपचार चॅट' },
  '24×7 Emergency First-Aid AI Chat': {
    hi: '24×7 आपातकालीन प्राथमिक उपचार AI चैट',
    mr: '24×7 तातडीचा प्रथमोपचार AI चॅट',
  },
  'Vitality 24×7 First-Aid AI': {
    hi: 'Vitality 24×7 प्राथमिक उपचार AI',
    mr: 'Vitality 24×7 प्रथमोपचार AI',
  },
  'Temporary relief before hospital arrival': {
    hi: 'अस्पताल पहुंचने से पहले अस्थायी राहत मार्गदर्शन',
    mr: 'रुग्णालयात पोहोचेपर्यंत तात्पुरता प्रथमोपचार सल्ला',
  },
  'New Chat': { hi: 'नई चैट', mr: 'नवीन चॅट' },
  'Demo First-Aid AI · Call 108 / 112 in emergencies': {
    hi: 'डेमो प्राथमिक उपचार AI · आपातकाल में 108 / 112 कॉल करें',
    mr: 'डेमो प्रथमोपचार AI · आणीबाणीत 108 / 112 वर कॉल करा',
  },
  'Quick Emergency Conditions': {
    hi: 'त्वरित आपातकालीन स्थितियाँ चुनें',
    mr: 'तातडीची लक्षणे निवडा',
  },
  'Immediate Steps Before Hospital': {
    hi: 'अस्पताल पहुंचने से पहले तुरंत करने योग्य कदम',
    mr: 'रुग्णालयात पोहोचेपर्यंत तात्काळ करायच्या पायऱ्या',
  },
  'Important Warnings (Do NOT)': {
    hi: 'महत्वपूर्ण चेतावनी (ऐसा न करें)',
    mr: 'महत्त्वाचा इशारा (हे करू नका)',
  },
  'Trigger SOS Now': { hi: 'अभी SOS अलर्ट भेजें', mr: 'आत्ताच SOS अलर्ट पाठवा' },
  Book: { hi: 'बुक करें:', mr: 'बुक करा:' },
  'Analyzing symptoms for first aid...': {
    hi: 'प्राथमिक उपचार के लिए लक्षणों का विश्लेषण हो रहा है...',
    mr: 'प्रथमोपचारासाठी लक्षणांचे विश्लेषण होत आहे...',
  },
  'Send message': { hi: 'संदेश भेजें', mr: 'संदेश पाठवा' },
  'Ask 24×7 AI First-Aid While Waiting': {
    hi: 'इंतजार के दौरान 24×7 AI प्राथमिक उपचार पूछें',
    mr: 'प्रतीक्षा करताना 24×7 AI प्रथमोपचार विचारा',
  },
  'Need Immediate First-Aid Steps? Open 24×7 AI Chat': {
    hi: 'तुरंत प्राथमिक उपचार चाहिए? 24×7 AI चैट खोलें',
    mr: 'तात्काळ प्रथमोपचार हवे आहेत का? 24×7 AI चॅट उघडा',
  },
  'Quick Health & Site Topics': {
    hi: 'त्वरित स्वास्थ्य और वेबसाइट विषय',
    mr: 'त्वरित आरोग्य व वेबसाइट विषय',
  },
  'Primary Advice & Care Steps': {
    hi: 'प्राथमिक सलाह और देखभाल के कदम',
    mr: 'प्राथमिक सल्ला आणि काळजीच्या पायऱ्या',
  },
  'How I Can Help': {
    hi: 'मैं कैसे मदद कर सकता हूँ',
    mr: 'मी कशी मदत करू शकतो',
  },
  'Live AI API Key (Session Only)': {
    hi: 'लाइव AI API कुंजी (केवल सत्र)',
    mr: 'लाइव्ह AI API की (फक्त सेशन)',
  },
  'Live Gemini Key (Browser Session Only)': {
    hi: 'लाइव Gemini कुंजी (केवल ब्राउज़र सत्र)',
    mr: 'लाइव्ह Gemini की (फक्त ब्राउझर सेशन)',
  },
  'Key Loaded': { hi: 'कुंजी सक्रिय', mr: 'की सक्रिय' },
  'Using Local 24×7 Engine': { hi: 'बिल्ट-इन 24×7 इंजन सक्रिय', mr: 'बिल्ट-इन 24×7 इंजिन सक्रिय' },
  'Auto-falls back to built-in 24×7 health engine if API fails or is offline.': {
    hi: 'API उपलब्ध न होने या ऑफलाइन होने पर यह स्वतः 24×7 स्वास्थ्य इंजन पर चलता है।',
    mr: 'API उपलब्ध नसल्यास किंवा ऑफलाइन असल्यास ते आपोआप बिल्ट-इन 24×7 आरोग्य इंजिन वापरते.',
  },
  'Live Gemini AI': { hi: 'लाइव Gemini AI', mr: 'लाइव्ह Gemini AI' },
  '24×7 Care Engine': { hi: '24×7 देखभाल इंजन', mr: '24×7 काळजी इंजिन' },
};

export function translate(lang, text) {
  if (!text || lang === 'en') return text;
  const entry = DICT[text];
  if (entry && entry[lang]) return entry[lang];

  const normalized = String(text).replace(/\s+/g, ' ').trim();
  const normEntry = DICT[normalized];
  if (normEntry && normEntry[lang]) return normEntry[lang];

  return text;
}
