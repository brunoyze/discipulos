import type { Dict } from "./pt";

const en: Dict = {
  nav: { about: "About", home: "Home", myCourses: "My courses", myQuestions: "My questions", profile: "My profile", admin: "Admin", signIn: "Sign in", signUp: "Sign up free", signOut: "Sign out", language: "Language", watchIn: "Watch in", goToPlatform: "Go to the platform" },
  landing: {
    free: "100% free", heroBefore: "Disciples", heroMiddle: "making", heroAfter: "disciples",
    heroLead: "The journey of forming a disciple.",
    heroText: "Free courses with João Petreceli for those who want to learn to follow Jesus — and teach others to follow Him too.",
    ctaStart: "Start now", ctaCourses: "See the courses",
    manifestoEyebrow: "Our way", manifestoTitle: "One disciple reflects another.",
    manifestoText: "Nobody learns alone. Every lesson is designed for you to live what you learned and pass it on — person to person, just like in the beginning.",
    value1Title: "Learn", value1Text: "Short, clear lessons at your own pace, on any screen.",
    value2Title: "Live", value2Text: "Practical content for everyday life, not just theory.",
    value3Title: "Multiply", value3Text: "Tools to help you disciple other people.",
    coursesEyebrow: "Tracks", coursesTitle: "Start here", coursesEmpty: "New courses coming soon.",
    modulesOne: "{n} module", modulesMany: "{n} modules",
    aboutEyebrow: "Your teacher", aboutCta: "Read our story",
    aboutBio: "Twenty years ago, João and his wife Tânia left family, church, language and homeland to serve as missionaries. With their children Johann and Nicoly, they set out empty-handed, carrying one certainty: God's presence went with them. Today João teaches what he has lived — how to form disciples who form disciples.",
    howEyebrow: "How it works", howTitle: "Three steps. No cost.",
    step1Title: "Sign in with Google", step1Text: "One click and your account is ready.",
    step2Title: "Watch the lessons", step2Text: "Track your progress lesson by lesson.",
    step3Title: "Ask and share", step3Text: "Ask questions on every lesson and get answers.",
    finalTitle: "Your journey starts with one step.", finalText: "Free, forever. In many languages.",
  },
  auth: { signInTitle: "Glad you're here", signInSubtitle: "Sign in with your Google account to access the lessons.", signUpTitle: "Create your free account", signUpSubtitle: "One click with your Google account and you're in.", google: "Sign in with Google", googleSignUp: "Sign up with Google", firstTime: "First time here? Just click above: your account is created automatically.", agree: "By continuing you agree to the", terms: "Terms of Use", and: "and the", privacy: "Privacy Policy", error: "We couldn't sign you in. Please try again." },
  dash: { greeting: "Hi, {name}", greetingFallback: "disciple", subtitle: "Good to see you again. Shall we continue?", continueTitle: "Pick up where you left off", startTitle: "Begin your journey", lessonOf: "Lesson {n} of {total}", continueBtn: "Continue", startBtn: "Start", reviewBtn: "Review", statsLessons: "lessons completed", statsCourses: "courses started", statsQuestions: "questions asked", yourCourses: "Courses in your language", otherLanguages: "In other languages", noCourses: "No courses published yet.", noCoursesInLang: "There are no courses in {lang} yet. See the ones available in other languages below.", lessonsDone: "{done} of {total} lessons", draft: "draft", recentQuestions: "Your latest questions", seeAll: "See all" },
  lesson: { markDone: "Mark as completed", done: "Lesson completed", prev: "Previous lesson", next: "Next lesson", noLessons: "This course has no published lessons yet.", comingSoon: "Coming soon", courseContent: "Course content", questionsTitle: "Questions and comments", askPlaceholder: "Write your question about this lesson…", send: "Send question", sending: "Sending…", noQuestions: "No questions yet. Be the first!", reply: "Reply", sendReply: "Send reply", delete: "Delete", deleteQuestion: "Delete question", confirmDeleteQuestion: "Delete this question and its replies?", confirmDeleteAnswer: "Delete this reply?", official: "official answer", answered: "answered", student: "Student" },
  questions: { title: "My questions", subtitle: "Follow the questions you asked in the lessons.", empty: "You haven't asked any questions yet.", pending: "awaiting answer", answered: "answered", openLesson: "Open lesson", answers: "{n} reply(ies)" },
  profile: { title: "My profile", memberSince: "Student since {date}", email: "Email", name: "Name", save: "Save", saving: "Saving…", saved: "Saved.", nameRequired: "Please enter your name." },
  footer: { privacy: "Privacy Policy", terms: "Terms of Use", madeWith: "Made with faith to multiply disciples." },
  common: { loading: "Please wait…" },
};
export default en;
