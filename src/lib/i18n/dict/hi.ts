import type { Dict } from "./pt";

const hi: Dict = {
  nav: { about: "हमारे बारे में", home: "होम", myCourses: "मेरे कोर्स", myQuestions: "मेरे सवाल", profile: "मेरी प्रोफ़ाइल", admin: "प्रशासन", signIn: "लॉग इन", signUp: "मुफ़्त साइन अप", signOut: "लॉग आउट", language: "भाषा", watchIn: "इस भाषा में देखें", goToPlatform: "प्लेटफ़ॉर्म पर जाएँ" },
  landing: {
    free: "100% मुफ़्त", heroBefore: "चेले", heroMiddle: "बनाते हैं", heroAfter: "चेले",
    heroLead: "एक चेले के बनने की यात्रा।",
    heroText: "जोआओ पेत्रेसेली के साथ मुफ़्त कोर्स — उनके लिए जो यीशु का अनुसरण करना सीखना चाहते हैं और दूसरों को भी सिखाना चाहते हैं।",
    ctaStart: "अभी शुरू करें", ctaCourses: "कोर्स देखें",
    manifestoEyebrow: "हमारा तरीका", manifestoTitle: "एक चेला दूसरे चेले को प्रतिबिंबित करता है।",
    manifestoText: "कोई अकेले नहीं सीखता। हर पाठ इसलिए बना है कि आप जो सीखें उसे जिएँ और आगे बढ़ाएँ — व्यक्ति से व्यक्ति तक, जैसे शुरुआत में हुआ था।",
    value1Title: "सीखें", value1Text: "छोटे और साफ़ पाठ, अपनी गति से, किसी भी स्क्रीन पर।",
    value2Title: "जिएँ", value2Text: "रोज़मर्रा के जीवन के लिए व्यावहारिक सामग्री, सिर्फ़ सिद्धांत नहीं।",
    value3Title: "बढ़ाएँ", value3Text: "दूसरों को चेला बनाने के लिए उपकरण।",
    coursesEyebrow: "पाठ्यक्रम", coursesTitle: "यहाँ से शुरू करें", coursesEmpty: "नए कोर्स जल्द आ रहे हैं।",
    modulesOne: "{n} मॉड्यूल", modulesMany: "{n} मॉड्यूल",
    aboutEyebrow: "शिक्षक", aboutCta: "हमारी कहानी पढ़ें",
    aboutBio: "बीस साल पहले जोआओ और उनकी पत्नी तानिया ने मिशनरी के रूप में सेवा करने के लिए परिवार, कलीसिया, भाषा और अपना देश छोड़ दिया। अपने बच्चों योहान और निकोली के साथ वे खाली हाथ निकले, पर एक भरोसे के साथ: परमेश्वर की उपस्थिति उनके साथ थी। आज जोआओ वही सिखाते हैं जो उन्होंने जिया है — ऐसे चेले बनाना जो चेले बनाते हैं।",
    howEyebrow: "यह कैसे काम करता है", howTitle: "तीन कदम। कोई शुल्क नहीं।",
    step1Title: "Google से लॉग इन करें", step1Text: "एक क्लिक और आपका खाता तैयार।",
    step2Title: "पाठ देखें", step2Text: "हर पाठ के साथ अपनी प्रगति देखें।",
    step3Title: "पूछें और साझा करें", step3Text: "हर पाठ में सवाल पूछें और जवाब पाएँ।",
    finalTitle: "आपकी यात्रा एक कदम से शुरू होती है।", finalText: "हमेशा के लिए मुफ़्त। कई भाषाओं में।",
  },
  auth: { signInTitle: "आपका स्वागत है", signInSubtitle: "पाठ देखने के लिए अपने Google खाते से लॉग इन करें।", signUpTitle: "अपना मुफ़्त खाता बनाएँ", signUpSubtitle: "Google खाते से एक क्लिक और बस।", google: "Google से लॉग इन करें", googleSignUp: "Google से साइन अप करें", firstTime: "पहली बार आए हैं? बस ऊपर क्लिक करें: आपका खाता अपने-आप बन जाएगा।", agree: "जारी रखकर आप सहमत होते हैं", terms: "उपयोग की शर्तें", and: "और", privacy: "गोपनीयता नीति", error: "लॉग इन नहीं हो सका। फिर से कोशिश करें।" },
  dash: { greeting: "नमस्ते, {name}", greetingFallback: "चेले", subtitle: "आपको फिर से देखकर खुशी हुई। आगे बढ़ें?", continueTitle: "जहाँ छोड़ा था वहीं से जारी रखें", startTitle: "अपनी यात्रा शुरू करें", lessonOf: "पाठ {n} / {total}", continueBtn: "जारी रखें", startBtn: "शुरू करें", reviewBtn: "दोबारा देखें", statsLessons: "पूरे किए पाठ", statsCourses: "शुरू किए कोर्स", statsQuestions: "पूछे गए सवाल", yourCourses: "आपकी भाषा में कोर्स", otherLanguages: "दूसरी भाषाओं में", noCourses: "अभी कोई कोर्स प्रकाशित नहीं है।", noCoursesInLang: "{lang} में अभी कोई कोर्स नहीं है। नीचे दूसरी भाषाओं के कोर्स देखें।", lessonsDone: "{total} में से {done} पाठ", draft: "ड्राफ़्ट", recentQuestions: "आपके हाल के सवाल", seeAll: "सभी देखें" },
  lesson: { markDone: "पूरा हुआ चिह्नित करें", done: "पाठ पूरा हुआ", prev: "पिछला पाठ", next: "अगला पाठ", noLessons: "इस कोर्स में अभी कोई प्रकाशित पाठ नहीं है।", comingSoon: "जल्द आ रहा है", courseContent: "कोर्स की सामग्री", questionsTitle: "सवाल और टिप्पणियाँ", askPlaceholder: "इस पाठ के बारे में अपना सवाल लिखें…", send: "सवाल भेजें", sending: "भेजा जा रहा है…", noQuestions: "अभी कोई सवाल नहीं। पहले आप पूछें!", reply: "जवाब दें", sendReply: "जवाब भेजें", delete: "हटाएँ", deleteQuestion: "सवाल हटाएँ", confirmDeleteQuestion: "यह सवाल और इसके जवाब हटाएँ?", confirmDeleteAnswer: "यह जवाब हटाएँ?", official: "आधिकारिक जवाब", answered: "जवाब मिला", student: "छात्र" },
  questions: { title: "मेरे सवाल", subtitle: "पाठों में पूछे गए अपने सवाल देखें।", empty: "आपने अभी तक कोई सवाल नहीं पूछा है।", pending: "जवाब का इंतज़ार", answered: "जवाब मिला", openLesson: "पाठ खोलें", answers: "{n} जवाब" },
  profile: { title: "मेरी प्रोफ़ाइल", memberSince: "{date} से छात्र", email: "ईमेल", name: "नाम", save: "सहेजें", saving: "सहेजा जा रहा है…", saved: "सहेज लिया गया।", nameRequired: "अपना नाम लिखें।" },
  footer: { privacy: "गोपनीयता नीति", terms: "उपयोग की शर्तें", madeWith: "चेलों को बढ़ाने के लिए विश्वास के साथ बनाया गया।" },
  common: { loading: "कृपया प्रतीक्षा करें…" },
};
export default hi;
