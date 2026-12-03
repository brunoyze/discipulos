import type { Dict } from "./pt";

const fr: Dict = {
  nav: { about: "À propos", home: "Accueil", myCourses: "Mes cours", myQuestions: "Mes questions", profile: "Mon profil", admin: "Administration", signIn: "Se connecter", signUp: "Inscription gratuite", signOut: "Se déconnecter", language: "Langue", watchIn: "Regarder en", goToPlatform: "Aller à la plateforme" },
  landing: {
    free: "100 % gratuit", heroBefore: "Des disciples", heroMiddle: "qui font", heroAfter: "des disciples",
    heroLead: "Le chemin de la formation d’un disciple.",
    heroText: "Des cours gratuits avec João Petreceli pour apprendre à suivre Jésus — et à enseigner aux autres à le suivre aussi.",
    ctaStart: "Commencer", ctaCourses: "Voir les cours",
    manifestoEyebrow: "Notre façon", manifestoTitle: "Un disciple en reflète un autre.",
    manifestoText: "Personne n’apprend seul. Chaque leçon est pensée pour que vous viviez ce que vous avez appris et le transmettiez — de personne à personne, comme au commencement.",
    value1Title: "Apprendre", value1Text: "Des leçons courtes et claires, à votre rythme, sur tous les écrans.",
    value2Title: "Vivre", value2Text: "Un contenu pratique pour le quotidien, pas seulement de la théorie.",
    value3Title: "Multiplier", value3Text: "Des outils pour faire de nouveaux disciples.",
    coursesEyebrow: "Parcours", coursesTitle: "Commencez ici", coursesEmpty: "De nouveaux cours arrivent bientôt.",
    modulesOne: "{n} module", modulesMany: "{n} modules",
    aboutEyebrow: "Qui enseigne", aboutCta: "Découvrir notre histoire",
    aboutBio: "Il y a vingt ans, João et son épouse Tânia ont quitté famille, église, langue et pays pour servir comme missionnaires. Avec leurs enfants Johann et Nicoly, ils sont partis les mains vides, avec une certitude : la présence de Dieu les accompagnait. Aujourd’hui, João enseigne ce qu’il a vécu : former des disciples qui forment des disciples.",
    howEyebrow: "Comment ça marche", howTitle: "Trois étapes. Aucun coût.",
    step1Title: "Connectez-vous avec Google", step1Text: "Un clic et votre compte est prêt.",
    step2Title: "Regardez les leçons", step2Text: "Suivez votre progression leçon après leçon.",
    step3Title: "Posez vos questions", step3Text: "Posez des questions à chaque leçon et recevez des réponses.",
    finalTitle: "Votre chemin commence par un pas.", finalText: "Gratuit, pour toujours. En plusieurs langues.",
  },
  auth: { signInTitle: "Heureux de vous voir", signInSubtitle: "Connectez-vous avec votre compte Google pour accéder aux leçons.", signUpTitle: "Créez votre compte gratuit", signUpSubtitle: "Un clic avec votre compte Google et c’est prêt.", google: "Se connecter avec Google", googleSignUp: "S’inscrire avec Google", firstTime: "Première visite ? Cliquez simplement ci-dessus : votre compte est créé automatiquement.", agree: "En continuant, vous acceptez les", terms: "Conditions d’utilisation", and: "et la", privacy: "Politique de confidentialité", error: "Connexion impossible. Veuillez réessayer." },
  dash: { greeting: "Bonjour, {name}", greetingFallback: "disciple", subtitle: "Content de vous revoir. On continue ?", continueTitle: "Reprenez là où vous vous êtes arrêté", startTitle: "Commencez votre parcours", lessonOf: "Leçon {n} sur {total}", continueBtn: "Continuer", startBtn: "Commencer", reviewBtn: "Revoir", statsLessons: "leçons terminées", statsCourses: "cours commencés", statsQuestions: "questions posées", yourCourses: "Cours dans votre langue", otherLanguages: "Dans d’autres langues", noCourses: "Aucun cours publié pour l’instant.", noCoursesInLang: "Il n’y a pas encore de cours en {lang}. Voici ceux disponibles dans d’autres langues.", lessonsDone: "{done} sur {total} leçons", draft: "brouillon", recentQuestions: "Vos dernières questions", seeAll: "Tout voir" },
  lesson: { markDone: "Marquer comme terminée", done: "Leçon terminée", prev: "Leçon précédente", next: "Leçon suivante", noLessons: "Ce cours n’a pas encore de leçons publiées.", comingSoon: "Bientôt", courseContent: "Contenu du cours", questionsTitle: "Questions et commentaires", askPlaceholder: "Écrivez votre question sur cette leçon…", send: "Envoyer la question", sending: "Envoi…", noQuestions: "Aucune question pour l’instant. Soyez le premier !", reply: "Répondre", sendReply: "Envoyer la réponse", delete: "Supprimer", deleteQuestion: "Supprimer la question", confirmDeleteQuestion: "Supprimer cette question et ses réponses ?", confirmDeleteAnswer: "Supprimer cette réponse ?", official: "réponse officielle", answered: "répondue", student: "Élève" },
  questions: { title: "Mes questions", subtitle: "Suivez les questions posées dans les leçons.", empty: "Vous n’avez encore posé aucune question.", pending: "en attente de réponse", answered: "répondue", openLesson: "Ouvrir la leçon", answers: "{n} réponse(s)" },
  profile: { title: "Mon profil", memberSince: "Élève depuis le {date}", email: "E-mail", name: "Nom", save: "Enregistrer", saving: "Enregistrement…", saved: "Enregistré.", nameRequired: "Indiquez votre nom." },
  footer: { privacy: "Politique de confidentialité", terms: "Conditions d’utilisation", madeWith: "Fait avec foi pour multiplier les disciples." },
  common: { loading: "Patientez…" },
};
export default fr;
