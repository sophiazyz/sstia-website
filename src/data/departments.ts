import type { Localized } from "../i18n/localized";

import workshopImg from "../assets/covers/workshop-2026.jpg";
import competitionImg from "../assets/covers/department-competition.jpg";
import gcScienceImg from "../assets/covers/gc-science.jpg";
import projectsImg from "../assets/covers/department-projects.jpg";
import publicityImg from "../assets/covers/department-publicity.jpg";
import mentorMeetupsImg from "../assets/covers/mentor-meetups.jpg";
import gcInnovationImg from "../assets/covers/gcinnovation-plus.jpg";

export type DepartmentKey = "competition" | "projects" | "publicity";

export interface DepartmentCardContent {
  image: string;
  tag: Localized;
  title: Localized;
  description: Localized;
}

export interface DepartmentContent {
  cover: string;
  title: Localized;
  intro: Localized;
  cards: DepartmentCardContent[];
}

export const departmentContent: Record<DepartmentKey, DepartmentContent> = {
  competition: {
    cover: competitionImg,
    title: { en: "Competition", zh: "竞赛部" },
    intro: {
      en: "Empowering students through hands-on workshops and comprehensive competition resources.",
      zh: "用实践型 Workshop 与丰富的竞赛资源，帮助学生拓展能力、积累经验。",
    },
    cards: [
      {
        image: workshopImg,
        tag: { en: "Workshops", zh: "Workshops" },
        title: { en: "Technical Workshops", zh: "技术 Workshop" },
        description: {
          en: "We organize hands-on workshops covering various technologies and tools. From programming languages to engineering software, our workshops provide practical skills that complement academic learning and prepare students for real-world challenges.",
          zh: "我们举办涵盖多种技术与工具的实践型 Workshop，从编程语言到工程软件，帮助大家掌握课堂之外的实用技能，为应对现实挑战做好准备。",
        },
      },
      {
        image: competitionImg,
        tag: { en: "Competitions", zh: "竞赛" },
        title: { en: "Competition Information", zh: "竞赛资讯" },
        description: {
          en: "We provide comprehensive information and support for academic competitions including MCM/ICM (Mathematical Contest in Modeling) and UPC (University Physics Competition). Get guidance on registration, preparation, and teamwork strategies.",
          zh: "我们为 MCM/ICM（数学建模竞赛）、UPC（大学物理竞赛）等学术竞赛整理信息并提供支持，涵盖报名、备赛与团队协作等方面的指导。",
        },
      },
    ],
  },

  projects: {
    cover: projectsImg,
    title: { en: "Projects", zh: "项目部" },
    intro: {
      en: "Bridging knowledge and experience through publishing and mentorship.",
      zh: "通过内容出版与导师交流，让知识与经验彼此连接。",
    },
    cards: [
      {
        image: gcScienceImg,
        tag: { en: "Publishing", zh: "内容出版" },
        title: { en: "GC Science", zh: "GC Science" },
        description: {
          en: "A science platform dedicated to introducing cutting-edge knowledge and research. Content is curated and published through our official WeChat account GCInnovation+, making complex topics accessible to the student community.",
          zh: "一个专注介绍前沿知识与研究的科学平台。我们通过官方微信公众号 GCInnovation+ 策划并发布内容，把复杂的科学话题讲得更容易理解。",
        },
      },
      {
        image: mentorMeetupsImg,
        tag: { en: "Mentorship", zh: "导师交流" },
        title: { en: "Mentor Meetups", zh: "导师面对面" },
        description: {
          en: "We organize in-person sessions where experienced mentors share their insights and professional knowledge. These intimate gatherings provide students with valuable guidance on academic planning, career development, and industry trends.",
          zh: "我们定期举办线下交流活动，邀请经验丰富的导师分享见解与行业经验。在轻松的小型聚会中，你可以获得学业规划、职业发展与行业趋势方面的实用建议。",
        },
      },
    ],
  },

  publicity: {
    cover: publicityImg,
    title: { en: "Publicity", zh: "宣传部" },
    intro: {
      en: "Elevating SSTIA's brand through creative design and strategic digital communication.",
      zh: "用创意设计与数字化传播，让更多人认识并记住 SSTIA。",
    },
    cards: [
      {
        image: publicityImg,
        tag: { en: "Creative Design", zh: "创意设计" },
        title: { en: "SSTIA Merchandise", zh: "SSTIA 文创周边" },
        description: {
          en: "We bring the spirit of SSTIA to life by designing and producing logos, cultural creative merchandise, and emoji packs. We handle the entire creative process — from initial sketching to material selection.",
          zh: "从标志、文创周边到表情包，我们让 SSTIA 的精神变得可见、可触。从最初的草图到材料挑选，整个创意过程都由我们亲手完成。",
        },
      },
      {
        image: gcInnovationImg,
        tag: { en: "Social Media", zh: "新媒体" },
        title: { en: "GCInnovation+", zh: "GCInnovation+" },
        description: {
          en: "The digital voice of our community. We manage the official WeChat Account, delivering high-quality content, event highlights, and tech insights to our dedicated followers.",
          zh: "我们是 SSTIA 在数字世界的声音。日常运营官方微信公众号，持续为大家带来优质内容、活动亮点与技术洞察。",
        },
      },
    ],
  },
};
