import type { Dict } from "./pt";

const ar: Dict = {
  nav: { about: "من نحن", home: "الرئيسية", myCourses: "دوراتي", myQuestions: "أسئلتي", profile: "ملفي الشخصي", admin: "الإدارة", signIn: "تسجيل الدخول", signUp: "سجّل مجانًا", signOut: "تسجيل الخروج", language: "اللغة", watchIn: "شاهد بـ", goToPlatform: "الذهاب إلى المنصة" },
  landing: {
    free: "مجاني 100%", heroBefore: "تلاميذ", heroMiddle: "يتلمذون", heroAfter: "تلاميذ",
    heroLead: "رحلة تكوين التلميذ.",
    heroText: "دورات مجانية مع جواو بيتريسيلي لكل من يريد أن يتعلّم اتباع يسوع — وأن يعلّم الآخرين اتباعه أيضًا.",
    ctaStart: "ابدأ الآن", ctaCourses: "تصفّح الدورات",
    manifestoEyebrow: "طريقتنا", manifestoTitle: "التلميذ يعكس تلميذًا آخر.",
    manifestoText: "لا أحد يتعلّم وحده. صُمّم كل درس لتعيش ما تعلّمته وتنقله للآخرين — من شخص إلى شخص، كما كان في البداية.",
    value1Title: "تعلّم", value1Text: "دروس قصيرة وواضحة، بالسرعة التي تناسبك، على أي شاشة.",
    value2Title: "عِش", value2Text: "محتوى عملي للحياة اليومية، وليس مجرد نظريات.",
    value3Title: "اضاعِف", value3Text: "أدوات لتتلمذ أشخاصًا آخرين.",
    coursesEyebrow: "المسارات", coursesTitle: "ابدأ من هنا", coursesEmpty: "دورات جديدة قريبًا.",
    modulesOne: "{n} وحدة", modulesMany: "{n} وحدات",
    aboutEyebrow: "المعلّم", aboutCta: "تعرّف على قصتنا",
    aboutBio: "قبل عشرين عامًا ترك جواو وزوجته تانيا العائلة والكنيسة واللغة والوطن ليخدما كمرسلَين. ومع طفليهما يوهان ونيكولي انطلقوا بأيدٍ فارغة، يحملون يقينًا واحدًا: أن حضور الله يرافقهم. واليوم يعلّم جواو ما عاشه — كيف نكوّن تلاميذ يكوّنون تلاميذ.",
    howEyebrow: "كيف تعمل المنصة", howTitle: "ثلاث خطوات. بلا أي تكلفة.",
    step1Title: "ادخل بحساب Google", step1Text: "نقرة واحدة وحسابك جاهز.",
    step2Title: "شاهد الدروس", step2Text: "تابع تقدّمك درسًا بعد درس.",
    step3Title: "اسأل وشارك", step3Text: "اطرح أسئلتك في كل درس واحصل على إجابات.",
    finalTitle: "رحلتك تبدأ بخطوة.", finalText: "مجاني دائمًا. وبلغات عديدة.",
  },
  auth: { signInTitle: "سعداء بوجودك", signInSubtitle: "سجّل الدخول بحساب Google للوصول إلى الدروس.", signUpTitle: "أنشئ حسابك المجاني", signUpSubtitle: "نقرة واحدة بحساب Google وتنتهي.", google: "الدخول بحساب Google", googleSignUp: "التسجيل بحساب Google", firstTime: "أول مرة هنا؟ فقط انقر أعلاه: سيتم إنشاء حسابك تلقائيًا.", agree: "بالمتابعة فإنك توافق على", terms: "شروط الاستخدام", and: "و", privacy: "سياسة الخصوصية", error: "تعذّر تسجيل الدخول. حاول مرة أخرى." },
  dash: { greeting: "مرحبًا، {name}", greetingFallback: "يا تلميذ", subtitle: "سعداء برؤيتك مجددًا. هل نكمل؟", continueTitle: "تابع من حيث توقفت", startTitle: "ابدأ رحلتك", lessonOf: "الدرس {n} من {total}", continueBtn: "متابعة", startBtn: "ابدأ", reviewBtn: "مراجعة", statsLessons: "دروس مكتملة", statsCourses: "دورات بدأتها", statsQuestions: "أسئلة مُرسلة", yourCourses: "دورات بلغتك", otherLanguages: "بلغات أخرى", noCourses: "لا توجد دورات منشورة بعد.", noCoursesInLang: "لا توجد دورات باللغة {lang} حتى الآن. اطّلع أدناه على الدورات المتاحة بلغات أخرى.", lessonsDone: "{done} من {total} دروس", draft: "مسودة", recentQuestions: "أحدث أسئلتك", seeAll: "عرض الكل" },
  lesson: { markDone: "تعيين كمكتمل", done: "اكتمل الدرس", prev: "الدرس السابق", next: "الدرس التالي", noLessons: "لا توجد دروس منشورة في هذه الدورة بعد.", comingSoon: "قريبًا", courseContent: "محتوى الدورة", questionsTitle: "الأسئلة والتعليقات", askPlaceholder: "اكتب سؤالك عن هذا الدرس…", send: "إرسال السؤال", sending: "جارٍ الإرسال…", noQuestions: "لا توجد أسئلة بعد. كن أول من يسأل!", reply: "ردّ", sendReply: "إرسال الرد", delete: "حذف", deleteQuestion: "حذف السؤال", confirmDeleteQuestion: "حذف هذا السؤال وردوده؟", confirmDeleteAnswer: "حذف هذا الرد؟", official: "إجابة رسمية", answered: "تمت الإجابة", student: "طالب" },
  questions: { title: "أسئلتي", subtitle: "تابع الأسئلة التي طرحتها في الدروس.", empty: "لم تطرح أي سؤال بعد.", pending: "بانتظار الإجابة", answered: "تمت الإجابة", openLesson: "فتح الدرس", answers: "{n} رد" },
  profile: { title: "ملفي الشخصي", memberSince: "طالب منذ {date}", email: "البريد الإلكتروني", name: "الاسم", save: "حفظ", saving: "جارٍ الحفظ…", saved: "تم الحفظ.", nameRequired: "اكتب اسمك." },
  footer: { privacy: "سياسة الخصوصية", terms: "شروط الاستخدام", madeWith: "صُنع بإيمان لمضاعفة التلاميذ." },
  common: { loading: "يرجى الانتظار…" },
};
export default ar;
