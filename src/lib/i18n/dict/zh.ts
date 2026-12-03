import type { Dict } from "./pt";

const zh: Dict = {
  nav: { about: "关于我们", home: "首页", myCourses: "我的课程", myQuestions: "我的提问", profile: "个人资料", admin: "管理", signIn: "登录", signUp: "免费注册", signOut: "退出", language: "语言", watchIn: "观看语言", goToPlatform: "进入平台" },
  landing: {
    free: "完全免费", heroBefore: "门徒", heroMiddle: "带领", heroAfter: "门徒",
    heroLead: "成为门徒的成长之路。",
    heroText: "与若昂·佩特雷切利一起学习的免费课程，帮助你学会跟随耶稣——也带领别人跟随他。",
    ctaStart: "立即开始", ctaCourses: "查看课程",
    manifestoEyebrow: "我们的方式", manifestoTitle: "一个门徒映照另一个门徒。",
    manifestoText: "没有人能独自学习。每一课都是为了让你活出所学并传递下去——一个人接着一个人，就像起初那样。",
    value1Title: "学习", value1Text: "简短清晰的课程，按你的节奏，在任何屏幕上学习。",
    value2Title: "实践", value2Text: "面向日常生活的实用内容，而不只是理论。",
    value3Title: "倍增", value3Text: "帮助你带领他人成为门徒的工具。",
    coursesEyebrow: "学习路径", coursesTitle: "从这里开始", coursesEmpty: "新课程即将上线。",
    modulesOne: "{n} 个单元", modulesMany: "{n} 个单元",
    aboutEyebrow: "授课老师", aboutCta: "了解我们的故事",
    aboutBio: "二十年前，若昂和妻子塔尼娅离开了家人、教会、母语和故土，去做宣教士。他们带着孩子约翰和尼科莉两手空空地出发，只带着一个确信：神的同在与他们同行。如今，若昂教导他亲身经历的一切——如何培育能够培育门徒的门徒。",
    howEyebrow: "如何使用", howTitle: "三步即可，完全免费。",
    step1Title: "使用 Google 登录", step1Text: "一键即可创建账号。",
    step2Title: "观看课程", step2Text: "逐课追踪你的学习进度。",
    step3Title: "提问与分享", step3Text: "在每一课提问并获得解答。",
    finalTitle: "你的旅程从一步开始。", finalText: "永久免费，支持多种语言。",
  },
  auth: { signInTitle: "很高兴见到你", signInSubtitle: "使用 Google 账号登录即可观看课程。", signUpTitle: "创建免费账号", signUpSubtitle: "用 Google 账号一键完成。", google: "使用 Google 登录", googleSignUp: "使用 Google 注册", firstTime: "第一次来？点击上方按钮即可，系统会自动为你创建账号。", agree: "继续即表示你同意", terms: "使用条款", and: "和", privacy: "隐私政策", error: "登录失败，请重试。" },
  dash: { greeting: "你好，{name}", greetingFallback: "门徒", subtitle: "欢迎回来，我们继续吧？", continueTitle: "从上次停下的地方继续", startTitle: "开始你的旅程", lessonOf: "第 {n} 课，共 {total} 课", continueBtn: "继续", startBtn: "开始", reviewBtn: "复习", statsLessons: "已完成课程", statsCourses: "已开始的课程", statsQuestions: "已提问", yourCourses: "你的语言的课程", otherLanguages: "其他语言", noCourses: "暂无已发布的课程。", noCoursesInLang: "暂时还没有{lang}课程。下面是其他语言的课程。", lessonsDone: "已完成 {done}/{total} 课", draft: "草稿", recentQuestions: "你最近的提问", seeAll: "查看全部" },
  lesson: { markDone: "标记为已完成", done: "已完成本课", prev: "上一课", next: "下一课", noLessons: "本课程暂无已发布的课时。", comingSoon: "即将推出", courseContent: "课程内容", questionsTitle: "提问与评论", askPlaceholder: "写下你关于本课的问题…", send: "发送问题", sending: "发送中…", noQuestions: "还没有提问，来做第一个吧！", reply: "回复", sendReply: "发送回复", delete: "删除", deleteQuestion: "删除问题", confirmDeleteQuestion: "删除此问题及其回复？", confirmDeleteAnswer: "删除此回复？", official: "官方回复", answered: "已回复", student: "学员" },
  questions: { title: "我的提问", subtitle: "查看你在课程中提出的问题。", empty: "你还没有提过问题。", pending: "等待回复", answered: "已回复", openLesson: "打开课程", answers: "{n} 条回复" },
  profile: { title: "个人资料", memberSince: "加入时间：{date}", email: "电子邮箱", name: "姓名", save: "保存", saving: "保存中…", saved: "已保存。", nameRequired: "请填写你的姓名。" },
  footer: { privacy: "隐私政策", terms: "使用条款", madeWith: "怀着信心而做，为了倍增门徒。" },
  common: { loading: "请稍候…" },
};
export default zh;
