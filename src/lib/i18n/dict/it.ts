import type { Dict } from "./pt";

const it: Dict = {
  nav: { about: "Chi siamo", home: "Home", myCourses: "I miei corsi", myQuestions: "Le mie domande", profile: "Il mio profilo", admin: "Amministrazione", signIn: "Accedi", signUp: "Iscriviti gratis", signOut: "Esci", language: "Lingua", watchIn: "Guarda in", goToPlatform: "Vai alla piattaforma" },
  landing: {
    free: "100% gratuito", heroBefore: "Discepoli", heroMiddle: "che fanno", heroAfter: "discepoli",
    heroLead: "Il percorso di formazione di un discepolo.",
    heroText: "Corsi gratuiti con João Petreceli per chi vuole imparare a seguire Gesù — e insegnare ad altri a seguirlo.",
    ctaStart: "Inizia ora", ctaCourses: "Vedi i corsi",
    manifestoEyebrow: "Il nostro stile", manifestoTitle: "Un discepolo ne riflette un altro.",
    manifestoText: "Nessuno impara da solo. Ogni lezione è pensata perché tu viva ciò che hai imparato e lo trasmetta — da persona a persona, come all’inizio.",
    value1Title: "Imparare", value1Text: "Lezioni brevi e chiare, al tuo ritmo, su qualsiasi schermo.",
    value2Title: "Vivere", value2Text: "Contenuti pratici per la vita di ogni giorno, non solo teoria.",
    value3Title: "Moltiplicare", value3Text: "Strumenti per fare discepoli altre persone.",
    coursesEyebrow: "Percorsi", coursesTitle: "Inizia da qui", coursesEmpty: "Nuovi corsi in arrivo.",
    modulesOne: "{n} modulo", modulesMany: "{n} moduli",
    aboutEyebrow: "Chi insegna", aboutCta: "Scopri la nostra storia",
    aboutBio: "Vent’anni fa João e sua moglie Tânia hanno lasciato famiglia, chiesa, lingua e terra per servire come missionari. Con i figli Johann e Nicoly sono partiti a mani vuote, portando una certezza: la presenza di Dio andava con loro. Oggi João insegna ciò che ha vissuto: come formare discepoli che formano discepoli.",
    howEyebrow: "Come funziona", howTitle: "Tre passi. Nessun costo.",
    step1Title: "Accedi con Google", step1Text: "Un clic e il tuo account è pronto.",
    step2Title: "Guarda le lezioni", step2Text: "Segui i tuoi progressi lezione dopo lezione.",
    step3Title: "Chiedi e condividi", step3Text: "Fai domande in ogni lezione e ricevi risposte.",
    finalTitle: "Il tuo cammino inizia con un passo.", finalText: "Gratis, per sempre. In molte lingue.",
  },
  auth: { signInTitle: "Che bello averti qui", signInSubtitle: "Accedi con il tuo account Google per vedere le lezioni.", signUpTitle: "Crea il tuo account gratuito", signUpSubtitle: "Un clic con il tuo account Google ed è fatta.", google: "Accedi con Google", googleSignUp: "Iscriviti con Google", firstTime: "Prima volta qui? Basta cliccare sopra: l’account viene creato automaticamente.", agree: "Continuando accetti i", terms: "Termini d’uso", and: "e la", privacy: "Informativa sulla privacy", error: "Impossibile accedere. Riprova." },
  dash: { greeting: "Ciao, {name}", greetingFallback: "discepolo", subtitle: "Che bello rivederti. Continuiamo?", continueTitle: "Riprendi da dove avevi lasciato", startTitle: "Inizia il tuo cammino", lessonOf: "Lezione {n} di {total}", continueBtn: "Continua", startBtn: "Inizia", reviewBtn: "Rivedi", statsLessons: "lezioni completate", statsCourses: "corsi iniziati", statsQuestions: "domande inviate", yourCourses: "Corsi nella tua lingua", otherLanguages: "In altre lingue", noCourses: "Nessun corso pubblicato.", noCoursesInLang: "Non ci sono ancora corsi in {lang}. Qui sotto trovi quelli disponibili in altre lingue.", lessonsDone: "{done} di {total} lezioni", draft: "bozza", recentQuestions: "Le tue ultime domande", seeAll: "Vedi tutte" },
  lesson: { markDone: "Segna come completata", done: "Lezione completata", prev: "Lezione precedente", next: "Lezione successiva", noLessons: "Questo corso non ha ancora lezioni pubblicate.", comingSoon: "Prossimamente", courseContent: "Contenuto del corso", questionsTitle: "Domande e commenti", askPlaceholder: "Scrivi la tua domanda su questa lezione…", send: "Invia domanda", sending: "Invio…", noQuestions: "Nessuna domanda. Sii il primo!", reply: "Rispondi", sendReply: "Invia risposta", delete: "Elimina", deleteQuestion: "Elimina domanda", confirmDeleteQuestion: "Eliminare questa domanda e le risposte?", confirmDeleteAnswer: "Eliminare questa risposta?", official: "risposta ufficiale", answered: "risposta data", student: "Studente" },
  questions: { title: "Le mie domande", subtitle: "Segui le domande che hai fatto nelle lezioni.", empty: "Non hai ancora fatto domande.", pending: "in attesa di risposta", answered: "risposta data", openLesson: "Apri lezione", answers: "{n} risposta/e" },
  profile: { title: "Il mio profilo", memberSince: "Studente dal {date}", email: "E-mail", name: "Nome", save: "Salva", saving: "Salvataggio…", saved: "Salvato.", nameRequired: "Inserisci il tuo nome." },
  footer: { privacy: "Informativa sulla privacy", terms: "Termini d’uso", madeWith: "Fatto con fede per moltiplicare discepoli." },
  common: { loading: "Attendi…" },
};
export default it;
