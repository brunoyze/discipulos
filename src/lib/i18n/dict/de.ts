import type { Dict } from "./pt";

const de: Dict = {
  nav: { about: "Über uns", home: "Start", myCourses: "Meine Kurse", myQuestions: "Meine Fragen", profile: "Mein Profil", admin: "Verwaltung", signIn: "Anmelden", signUp: "Kostenlos registrieren", signOut: "Abmelden", language: "Sprache", watchIn: "Ansehen auf", goToPlatform: "Zur Plattform" },
  landing: {
    free: "100 % kostenlos", heroBefore: "Jünger", heroMiddle: "machen", heroAfter: "Jünger",
    heroLead: "Der Weg, ein Jünger zu werden.",
    heroText: "Kostenlose Kurse mit João Petreceli für alle, die lernen wollen, Jesus nachzufolgen — und andere darin anzuleiten.",
    ctaStart: "Jetzt starten", ctaCourses: "Kurse ansehen",
    manifestoEyebrow: "Unser Weg", manifestoTitle: "Ein Jünger spiegelt den anderen.",
    manifestoText: "Niemand lernt allein. Jede Lektion ist dafür gedacht, das Gelernte zu leben und weiterzugeben — von Mensch zu Mensch, wie am Anfang.",
    value1Title: "Lernen", value1Text: "Kurze, klare Lektionen in deinem Tempo, auf jedem Bildschirm.",
    value2Title: "Leben", value2Text: "Praktische Inhalte für den Alltag, nicht nur Theorie.",
    value3Title: "Multiplizieren", value3Text: "Werkzeuge, um andere Menschen zu begleiten.",
    coursesEyebrow: "Lernpfade", coursesTitle: "Hier beginnen", coursesEmpty: "Neue Kurse folgen bald.",
    modulesOne: "{n} Modul", modulesMany: "{n} Module",
    aboutEyebrow: "Wer lehrt", aboutCta: "Unsere Geschichte",
    aboutBio: "Vor zwanzig Jahren verließen João und seine Frau Tânia Familie, Gemeinde, Sprache und Heimat, um als Missionare zu dienen. Mit ihren Kindern Johann und Nicoly brachen sie mit leeren Händen auf – mit einer Gewissheit: Gottes Gegenwart ging mit ihnen. Heute lehrt João, was er erlebt hat: Jünger zu formen, die Jünger formen.",
    howEyebrow: "So funktioniert’s", howTitle: "Drei Schritte. Keine Kosten.",
    step1Title: "Mit Google anmelden", step1Text: "Ein Klick und dein Konto ist bereit.",
    step2Title: "Lektionen ansehen", step2Text: "Verfolge deinen Fortschritt Lektion für Lektion.",
    step3Title: "Fragen und teilen", step3Text: "Stelle in jeder Lektion Fragen und erhalte Antworten.",
    finalTitle: "Deine Reise beginnt mit einem Schritt.", finalText: "Kostenlos, für immer. In vielen Sprachen.",
  },
  auth: { signInTitle: "Schön, dass du da bist", signInSubtitle: "Melde dich mit deinem Google-Konto an, um die Lektionen zu sehen.", signUpTitle: "Erstelle dein kostenloses Konto", signUpSubtitle: "Ein Klick mit deinem Google-Konto und fertig.", google: "Mit Google anmelden", googleSignUp: "Mit Google registrieren", firstTime: "Zum ersten Mal hier? Einfach oben klicken: Dein Konto wird automatisch erstellt.", agree: "Mit dem Fortfahren akzeptierst du die", terms: "Nutzungsbedingungen", and: "und die", privacy: "Datenschutzerklärung", error: "Anmeldung nicht möglich. Bitte versuche es erneut." },
  dash: { greeting: "Hallo, {name}", greetingFallback: "Jünger", subtitle: "Schön, dich wiederzusehen. Machen wir weiter?", continueTitle: "Mach dort weiter, wo du aufgehört hast", startTitle: "Beginne deine Reise", lessonOf: "Lektion {n} von {total}", continueBtn: "Weiter", startBtn: "Starten", reviewBtn: "Wiederholen", statsLessons: "Lektionen abgeschlossen", statsCourses: "Kurse begonnen", statsQuestions: "Fragen gestellt", yourCourses: "Kurse in deiner Sprache", otherLanguages: "In anderen Sprachen", noCourses: "Noch keine Kurse veröffentlicht.", noCoursesInLang: "Es gibt noch keine Kurse auf {lang}. Unten findest du Kurse in anderen Sprachen.", lessonsDone: "{done} von {total} Lektionen", draft: "Entwurf", recentQuestions: "Deine letzten Fragen", seeAll: "Alle ansehen" },
  lesson: { markDone: "Als erledigt markieren", done: "Lektion erledigt", prev: "Vorherige Lektion", next: "Nächste Lektion", noLessons: "Dieser Kurs hat noch keine veröffentlichten Lektionen.", comingSoon: "Demnächst", courseContent: "Kursinhalt", questionsTitle: "Fragen und Kommentare", askPlaceholder: "Schreibe deine Frage zu dieser Lektion…", send: "Frage senden", sending: "Wird gesendet…", noQuestions: "Noch keine Fragen. Sei der Erste!", reply: "Antworten", sendReply: "Antwort senden", delete: "Löschen", deleteQuestion: "Frage löschen", confirmDeleteQuestion: "Diese Frage und ihre Antworten löschen?", confirmDeleteAnswer: "Diese Antwort löschen?", official: "offizielle Antwort", answered: "beantwortet", student: "Teilnehmer" },
  questions: { title: "Meine Fragen", subtitle: "Verfolge die Fragen, die du in den Lektionen gestellt hast.", empty: "Du hast noch keine Fragen gestellt.", pending: "wartet auf Antwort", answered: "beantwortet", openLesson: "Lektion öffnen", answers: "{n} Antwort(en)" },
  profile: { title: "Mein Profil", memberSince: "Dabei seit {date}", email: "E-Mail", name: "Name", save: "Speichern", saving: "Wird gespeichert…", saved: "Gespeichert.", nameRequired: "Bitte gib deinen Namen ein." },
  footer: { privacy: "Datenschutzerklärung", terms: "Nutzungsbedingungen", madeWith: "Mit Glauben gemacht, um Jünger zu multiplizieren." },
  common: { loading: "Bitte warten…" },
};
export default de;
