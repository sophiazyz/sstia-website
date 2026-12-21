import type { Lang } from "./localized";

const en = {
  "brand.full": "Student Science Technology Innovation Association",
  "brand.line1": "Student Science Technology",
  "brand.line2": "Innovation Association",

  "topbar.tagline": "Student Science Technology Innovation Association",
  "topbar.affiliation": "SJTU Global College",

  "lang.label": "Language",

  "nav.primary": "Primary navigation",
  "nav.breadcrumb": "Breadcrumb",
  "nav.home": "Home",
  "nav.activities": "Activities",
  "nav.workshops": "Workshops",
  "nav.events": "Innovation Events",
  "nav.gcScience": "GC Science",
  "nav.research": "Research",
  "nav.merchandise": "Merchandise",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.skipToContent": "Skip to main content",

  "common.learnMore": "Learn More",
  "common.exploreActivities": "Explore Activities",
  "common.department": "Department",
  "common.readMore": "Read More",
  "common.original": "Original ↗",
  "common.notFound": "Post Not Found",
  "common.postNotFound": "The post you are looking for does not exist.",
  "common.eventNotFound": "The event you are looking for does not exist.",
  "common.pinned": "Pinned",
  "common.pageNotFound": "The page you are looking for does not exist or has been moved.",
  "common.backHome": "Back to Home",

  "footer.ctaTitle": "Technology. Innovation. Collaboration.",
  "footer.ctaText":
    "Explore our workshops, technical events and projects designed to help students learn, create and connect.",
  "footer.about":
    "SSTIA, Student Science Technology Innovation Association, is a student organization under SJTU Global College.",
  "footer.explore": "Explore",
  "footer.activities": "Activities",
  "footer.departments": "Departments",
  "footer.copyright":
    "© {year} SSTIA · Student Science Technology Innovation Association. All rights reserved.",
  "footer.backTop": "Back to top ↑",

  "home.heroSubtitle": "Student Science Technology Innovation Association",
  "home.heroDesc":
    "Connecting students through technology, innovation and collaboration.",
  "home.heroPrev": "Previous slide",
  "home.heroNext": "Next slide",
  "home.heroSlide": "Go to slide {n}",
  "home.heroDots": "Choose a hero slide",
  "home.aboutEyebrow": "Who We Are",
  "home.aboutTitle": "About SSTIA",
  "home.aboutLead":
    "SSTIA, Student Science Technology Innovation Association, is a student organization under SJTU Global College.",
  "home.aboutP1":
    "We provide a platform for students to explore new technologies, develop practical skills, exchange ideas and work together on meaningful projects.",
  "home.aboutP2":
    "Through workshops, technical events and competitions, we aim to foster a culture of innovation and creativity among students. SSTIA aims to create an active and open community where students can turn ideas into real-world solutions.",
  "home.aboutImageAlt": "SSTIA students taking part in an activity",
  "home.activitiesEyebrow": "What We Do",
  "home.activitiesTitle": "Activities",
  "home.activitiesIntro":
    "Explore our workshops, technical events and projects designed to help students learn, create and connect.",
  "home.orgEyebrow": "Our Organization",
  "home.orgTitle": "Organization",
  "home.orgIntro":
    "A collaborative structure built around technology, innovation and student development.",

  "pages.workshops.title": "Workshops",
  "pages.workshops.desc":
    "Explore workshops organized by SSTIA, including technical sessions, hands-on activities and student-led learning experiences.",
  "pages.workshops.yearTitle": "{year} Academic Year",

  "pages.events.title": "Innovation Events",
  "pages.events.desc":
    "Discover innovation events, competitions, talks and other activities that connect students through technology and creativity.",
  "pages.events.yearTitle": "{year} Events",
  "pages.events.countOne": "1 innovation event and student activities in {year}.",
  "pages.events.countMany":
    "{count} innovation events and student activities in {year}.",
  "pages.events.noEventsInYear": "No events found for {year}.",
  "pages.events.noEvents": "No events found.",
  "pages.events.viewEvents": "View Events",

  "pages.gcscience.title": "GC Science",
  "pages.gcscience.desc":
    "GC Science is a student-led publication featuring research, projects, achievements and ideas in science and technology.",

  "pages.research.title": "Research",
  "pages.research.desc":
    "Discover undergraduate research opportunities and the latest research internship projects at SJTU Global College.",
  "pages.research.eyebrow": "Undergraduate Research",
  "pages.research.heading": "Research Project Platform",
  "pages.research.p1":
    "The SJTU Global College undergraduate research platform brings together the latest research internship projects, project updates and application information in one place.",
  "pages.research.p2":
    "Visit the platform to explore and apply for the latest research internship projects at SJTU Global College, and find the research direction that fits you.",
  "pages.research.cta": "Visit Research Platform",

  "pages.merchandise.title": "SSTIA Merchandise",
  "pages.merchandise.desc":
    "Explore our collection of SSTIA-branded merchandise, designed and produced by the Publicity Department.",
  "pages.merchandise.enlarge": "Enlarge {name}",
  "pages.merchandise.closeLightbox": "Close enlarged image",

  "department.competition": "Competition",
  "department.projects": "Projects",
  "department.publicity": "Publicity",

  "workshop.about": "About the Workshop",
  "workshop.topics": "What We Covered",
  "workshop.topicsHeading": "Workshop Topics",
  "workshop.resources": "Workshop Resources",
  "workshop.resourcesHeading": "Materials & Recordings",
  "workshop.time": "Time",
  "workshop.location": "Location",
  "workshop.bring": "Bring",
  "workshop.back": "Back to Workshops",

  "post.backToGcScience": "Back to GC Science",
  "post.backToYear": "Back to {year} Events",
} as const;

export type TranslationKey = keyof typeof en;

const zh: Record<TranslationKey, string> = {
  "brand.full": "学生科技创新协会",
  "brand.line1": "学生科技创新协会",
  "brand.line2": "",

  "topbar.tagline": "学生科技创新协会",
  "topbar.affiliation": "上海交通大学浦江国际学院",
  "lang.label": "语言",

  "nav.primary": "主导航",
  "nav.breadcrumb": "面包屑导航",
  "nav.home": "首页",
  "nav.activities": "社团活动",
  "nav.workshops": "Workshops",
  "nav.events": "创新活动",
  "nav.gcScience": "GC Science",
  "nav.research": "科研项目",
  "nav.merchandise": "文创周边",
  "nav.openMenu": "打开菜单",
  "nav.closeMenu": "关闭菜单",
  "nav.skipToContent": "跳到主要内容",

  "common.learnMore": "了解更多",
  "common.exploreActivities": "浏览社团活动",
  "common.department": "部门",
  "common.readMore": "阅读全文",
  "common.original": "查看原文 ↗",
  "common.notFound": "未找到内容",
  "common.postNotFound": "没有找到这篇文章，它可能已被移除。",
  "common.eventNotFound": "没有找到这场活动，它可能已被移除。",
  "common.pinned": "置顶",
  "common.pageNotFound": "你访问的页面不存在，或已被移动。",
  "common.backHome": "返回首页",

  "footer.ctaTitle": "技术 · 创新 · 协作",
  "footer.ctaText":
    "走进我们的 Workshop、技术活动与项目，在这里学习新知、动手创造，结识志同道合的伙伴。",
  "footer.about": "SSTIA（学生科技创新协会）是上海交通大学浦江国际学院的学生组织。",
  "footer.explore": "快速导航",
  "footer.activities": "社团活动",
  "footer.departments": "部门",
  "footer.copyright": "© {year} SSTIA · 学生科技创新协会 版权所有。",
  "footer.backTop": "返回顶部 ↑",

  "home.heroSubtitle": "学生科技创新协会",
  "home.heroDesc": "以技术、创新与协作，连接每一位同学。",
  "home.heroPrev": "上一张",
  "home.heroNext": "下一张",
  "home.heroSlide": "查看第 {n} 张",
  "home.heroDots": "选择首页图片",
  "home.aboutEyebrow": "我们是谁",
  "home.aboutTitle": "关于 SSTIA",
  "home.aboutLead": "SSTIA（学生科技创新协会）是上海交通大学浦江国际学院的学生组织。",
  "home.aboutP1":
    "我们为学生搭建了一个探索新技术、锻炼实践能力、交流想法并共同完成项目的平台。",
  "home.aboutP2":
    "通过 Workshop、技术活动与各类竞赛，我们希望激发学生的创新热情与创造力，营造一个活跃、开放的社区，让想法真正落地为现实解决方案。",
  "home.aboutImageAlt": "SSTIA 学生参与活动",
  "home.activitiesEyebrow": "我们在做什么",
  "home.activitiesTitle": "社团活动",
  "home.activitiesIntro":
    "了解我们举办的 Workshop、技术活动与项目，在这里学习新知、动手实践、结识伙伴。",
  "home.orgEyebrow": "我们的组织",
  "home.orgTitle": "组织架构",
  "home.orgIntro": "一个围绕技术、创新与学生成长展开协作的组织。",

  "pages.workshops.title": "Workshops",
  "pages.workshops.desc":
    "了解 SSTIA 举办的各类 Workshop：从技术讲解、动手实践，到由学生主导的学习体验，都在这里。",
  "pages.workshops.yearTitle": "{year} 学年",

  "pages.events.title": "创新活动",
  "pages.events.desc":
    "发现 SSTIA 的创新活动、竞赛、讲座，以及更多用技术与创意连接彼此的活动。",
  "pages.events.yearTitle": "{year} 年活动",
  "pages.events.countOne": "{year} 年共举办 1 场创新活动与学生活动。",
  "pages.events.countMany": "{year} 年共举办 {count} 场创新活动与学生活动。",
  "pages.events.noEventsInYear": "{year} 年暂无活动。",
  "pages.events.noEvents": "暂无活动。",
  "pages.events.viewEvents": "查看活动",

  "pages.gcscience.title": "GC Science",
  "pages.gcscience.desc":
    "GC Science 是一本由学生自主运营的刊物，聚焦科学与技术领域的研究、项目、成果与创意。",

  "pages.research.title": "科研项目",
  "pages.research.desc":
    "了解浦江国际学院最新的科研实习项目与本科生科研机会，并在线报名参与。",
  "pages.research.eyebrow": "本科生科研",
  "pages.research.heading": "科研项目发布平台",
  "pages.research.p1":
    "上海交通大学浦江国际学院本科生科研平台汇集了最新的科研实习项目、项目动态与报名信息。",
  "pages.research.p2":
    "前往平台即可了解和报名浦江国际学院最新的科研实习项目，找到适合自己的研究方向。",
  "pages.research.cta": "前往科研项目平台",

  "pages.merchandise.title": "SSTIA 文创周边",
  "pages.merchandise.desc": "看看宣传部为 SSTIA 设计了哪些文创周边。",
  "pages.merchandise.enlarge": "放大查看{name}",
  "pages.merchandise.closeLightbox": "关闭图片",

  "department.competition": "竞赛部",
  "department.projects": "项目部",
  "department.publicity": "宣传部",

  "workshop.about": "关于本次 Workshop",
  "workshop.topics": "内容回顾",
  "workshop.topicsHeading": "本次内容",
  "workshop.resources": "相关资源",
  "workshop.resourcesHeading": "资料与回放",
  "workshop.time": "时间",
  "workshop.location": "地点",
  "workshop.bring": "需准备",
  "workshop.back": "返回 Workshops",

  "post.backToGcScience": "返回 GC Science",
  "post.backToYear": "返回 {year} 年活动",
};

export const translations: Record<Lang, Record<TranslationKey, string>> = {
  en,
  zh,
};
