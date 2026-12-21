import type { Localized } from "../i18n/localized";

import workshopImg from "../assets/covers/workshop-2026.jpg";
import innovationEventImg from "../assets/covers/innovation-event.jpg";
import gcScienceImg from "../assets/covers/gc-science.jpg";

export interface ActivityContent {
  to: string;
  image: string;
  title: Localized;
  description: Localized;
}

export const activities: ActivityContent[] = [
  {
    to: "/activities/workshops",
    image: workshopImg,
    title: { en: "Workshops", zh: "Workshops" },
    description: {
      en: "Hands-on workshops where students can learn new technologies and develop practical, applicable, and transferable skills.",
      zh: "在动手实践中学习新技术，培养真正用得上的实践能力。",
    },
  },
  {
    to: "/activities/events",
    image: innovationEventImg,
    title: { en: "Innovation Events", zh: "创新活动" },
    description: {
      en: "Talks, competitions and events that bring students together to exchange ideas and explore innovation.",
      zh: "在讲座、竞赛与活动中交流想法，一起探索创新的更多可能。",
    },
  },
  {
    to: "/activities/gc-science",
    image: gcScienceImg,
    title: { en: "GC Science", zh: "GC Science" },
    description: {
      en: "A student-led publication that showcases the latest research, projects and achievements in science and technology.",
      zh: "一本由学生主理的刊物，带你了解科学与技术领域的新研究、新项目与新成果。",
    },
  },
];
