import type { Dict } from "./pt";

const es: Dict = {
  nav: { about: "Sobre nosotros", home: "Inicio", myCourses: "Mis cursos", myQuestions: "Mis preguntas", profile: "Mi perfil", admin: "Administración", signIn: "Entrar", signUp: "Regístrate gratis", signOut: "Salir", language: "Idioma", watchIn: "Ver en", goToPlatform: "Ir a la plataforma" },
  landing: {
    free: "100% gratis", heroBefore: "Discípulos", heroMiddle: "haciendo", heroAfter: "discípulos",
    heroLead: "El proceso de formación de un discípulo.",
    heroText: "Cursos gratuitos con João Petreceli para quien quiere aprender a seguir a Jesús — y enseñar a otros a seguirlo también.",
    ctaStart: "Empezar ahora", ctaCourses: "Ver los cursos",
    manifestoEyebrow: "Nuestra manera", manifestoTitle: "Un discípulo refleja a otro.",
    manifestoText: "Nadie aprende solo. Cada clase fue pensada para que vivas lo que aprendiste y lo transmitas — de persona a persona, como al principio.",
    value1Title: "Aprender", value1Text: "Clases cortas y directas, a tu ritmo, en cualquier pantalla.",
    value2Title: "Vivir", value2Text: "Contenido práctico para el día a día, no solo teoría.",
    value3Title: "Multiplicar", value3Text: "Herramientas para que discipules a otras personas.",
    coursesEyebrow: "Rutas", coursesTitle: "Empieza aquí", coursesEmpty: "Pronto llegarán nuevos cursos.",
    modulesOne: "{n} módulo", modulesMany: "{n} módulos",
    aboutEyebrow: "Quién enseña", aboutCta: "Conoce nuestra historia",
    aboutBio: "Hace veinte años, João y su esposa Tânia dejaron familia, iglesia, idioma y tierra para servir como misioneros. Con sus hijos Johann y Nicoly partieron con las manos vacías, llevando una certeza: la presencia de Dios iba con ellos. Hoy João enseña lo que ha vivido: cómo formar discípulos que forman discípulos.",
    howEyebrow: "Cómo funciona", howTitle: "Tres pasos. Sin costo.",
    step1Title: "Entra con Google", step1Text: "Un clic y tu cuenta está lista.",
    step2Title: "Mira las clases", step2Text: "Sigue tu progreso clase por clase.",
    step3Title: "Pregunta y comparte", step3Text: "Resuelve tus dudas en cada clase y recibe respuestas.",
    finalTitle: "Tu camino empieza con un paso.", finalText: "Gratis, para siempre. En varios idiomas.",
  },
  auth: { signInTitle: "Qué bueno tenerte aquí", signInSubtitle: "Entra con tu cuenta de Google para acceder a las clases.", signUpTitle: "Crea tu cuenta gratis", signUpSubtitle: "Un clic con tu cuenta de Google y listo.", google: "Entrar con Google", googleSignUp: "Registrarse con Google", firstTime: "¿Primera vez aquí? Solo haz clic arriba: tu cuenta se crea automáticamente.", agree: "Al continuar aceptas los", terms: "Términos de Uso", and: "y la", privacy: "Política de Privacidad", error: "No fue posible entrar. Inténtalo de nuevo." },
  dash: { greeting: "Hola, {name}", greetingFallback: "discípulo", subtitle: "Qué bueno verte de nuevo. ¿Continuamos?", continueTitle: "Continúa donde lo dejaste", startTitle: "Empieza tu camino", lessonOf: "Clase {n} de {total}", continueBtn: "Continuar", startBtn: "Empezar", reviewBtn: "Repasar", statsLessons: "clases completadas", statsCourses: "cursos iniciados", statsQuestions: "preguntas enviadas", yourCourses: "Cursos en tu idioma", otherLanguages: "En otros idiomas", noCourses: "Todavía no hay cursos publicados.", noCoursesInLang: "Todavía no hay cursos en {lang}. Mira abajo los disponibles en otros idiomas.", lessonsDone: "{done} de {total} clases", draft: "borrador", recentQuestions: "Tus últimas preguntas", seeAll: "Ver todas" },
  lesson: { markDone: "Marcar como completada", done: "Clase completada", prev: "Clase anterior", next: "Siguiente clase", noLessons: "Este curso todavía no tiene clases publicadas.", comingSoon: "Próximamente", courseContent: "Contenido del curso", questionsTitle: "Preguntas y comentarios", askPlaceholder: "Escribe tu pregunta sobre esta clase…", send: "Enviar pregunta", sending: "Enviando…", noQuestions: "Aún no hay preguntas. ¡Sé el primero!", reply: "Responder", sendReply: "Enviar respuesta", delete: "Borrar", deleteQuestion: "Borrar pregunta", confirmDeleteQuestion: "¿Borrar esta pregunta y sus respuestas?", confirmDeleteAnswer: "¿Borrar esta respuesta?", official: "respuesta oficial", answered: "respondida", student: "Alumno" },
  questions: { title: "Mis preguntas", subtitle: "Sigue las preguntas que hiciste en las clases.", empty: "Todavía no has hecho ninguna pregunta.", pending: "esperando respuesta", answered: "respondida", openLesson: "Abrir clase", answers: "{n} respuesta(s)" },
  profile: { title: "Mi perfil", memberSince: "Alumno desde {date}", email: "Correo", name: "Nombre", save: "Guardar", saving: "Guardando…", saved: "Datos guardados.", nameRequired: "Escribe tu nombre." },
  footer: { privacy: "Política de Privacidad", terms: "Términos de Uso", madeWith: "Hecho con fe para multiplicar discípulos." },
  common: { loading: "Espera…" },
};
export default es;
