import type { Localized } from "../i18n/localized";

import latexGraphic from "../assets/graphics/topic-latex.svg";
import sampleCarGraphic from "../assets/graphics/topic-sample-car.svg";
import solidworksGraphic from "../assets/graphics/topic-solidworks.svg";
import upcGraphic from "../assets/graphics/topic-upc.svg";
import pythonGraphic from "../assets/graphics/topic-python.svg";
import deepLearningGraphic from "../assets/graphics/topic-deep-learning.svg";
import githubGraphic from "../assets/graphics/topic-github.svg";

export interface WorkshopResource {
  href: string;
  label: Localized;
}

export interface WorkshopTopic {
  title: Localized;
  paragraphs: Localized<string[]>;
}

export interface WorkshopFacts {
  time: string;
  location: string;
  bring?: string;
}

export interface Workshop {
  year: string;
  title: string;
  image: string;
  intro: Localized;
  tagline: Localized<string[]>;
  facts: Localized<WorkshopFacts>;
  topics: WorkshopTopic[];
  resources: WorkshopResource[];
}

export const workshops: Record<string, Workshop> = {
  "2025/latex": {
    image: latexGraphic,
    year: "2025",
    title: "LaTeX",
    intro: {
      en: "A hands-on LaTeX workshop designed to introduce students to professional typesetting and academic document preparation.",
      zh: "一场注重实操的 LaTeX Workshop，带你掌握专业排版与学术文档写作。",
    },
    tagline: {
      en: ["LaTeX.", "Write.", "Publish."],
      zh: ["LaTeX。", "写作。", "发布。"],
    },
    facts: {
      en: {
        time: "2025.9.20 19:00-20:30",
        location: "LBL 325",
        bring: "Computer.",
      },
      zh: {
        time: "2025.9.20 19:00-20:30",
        location: "LBL 325",
        bring: "电脑。",
      },
    },
    topics: [
      {
        title: { en: "LaTeX Basics", zh: "LaTeX 基础" },
        paragraphs: {
          en: [
            "Introduction to LaTeX syntax, document structure, sections, lists and basic formatting commands.",
            "Understanding compilation workflow and common error messages.",
          ],
          zh: [
            "了解 LaTeX 语法、文档结构、章节、列表与基础排版命令。",
            "熟悉编译流程，并读懂常见报错信息。",
          ],
        },
      },
      {
        title: { en: "Math & Figures", zh: "数学公式与图表" },
        paragraphs: {
          en: [
            "Learning how to typeset mathematical equations, insert figures, tables and cross-references.",
          ],
          zh: [
            "学习数学公式排版，以及图片、表格与交叉引用的插入方法。",
          ],
        },
      },
      {
        title: { en: "Academic Writing", zh: "学术写作" },
        paragraphs: {
          en: [
            "Creating professional academic documents such as reports, presentations and posters using LaTeX templates.",
          ],
          zh: [
            "借助 LaTeX 模板，制作报告、演示文稿与海报等专业学术文档。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcnzkkcd4ds58q7525426uk",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/LaTex-Workshop-2025",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
    ],
  },

  "2025/upc": {
    image: upcGraphic,
    year: "2025",
    title: "UPC",
    intro: {
      en: "A workshop on University Physics Competition, featuring physics insights and sharing experience from award-winning teams.",
      zh: "围绕大学物理竞赛（UPC）展开的 Workshop，带你了解物理竞赛要点，并听获奖团队分享实战经验。",
    },
    tagline: {
      en: ["UPC.", "Explore.", "Compete."],
      zh: ["UPC。", "探索。", "竞技。"],
    },
    facts: {
      en: {
        time: "2025.10.15 13:00-14:00",
        location: "LBL 300",
        bring: "Curiosity and enthusiasm for physics.",
      },
      zh: {
        time: "2025.10.15 13:00-14:00",
        location: "LBL 300",
        bring: "对物理的好奇心与热情。",
      },
    },
    topics: [
      {
        title: { en: "Part I — Physics Talk", zh: "第一部分 — 物理讲座" },
        paragraphs: {
          en: [
            "Invite Zijie Qu to talk about the physics fundamentals relevant to the University Physics Competition.",
          ],
          zh: [
            "邀请 Zijie Qu 讲解与大学物理竞赛相关的物理基础。",
          ],
        },
      },
      {
        title: { en: "Part II — UPC Experience", zh: "第二部分 — UPC 经验分享" },
        paragraphs: {
          en: [
            "Invite Golden Metal Team to share their UPC experience, including problem-solving strategies and teamwork insights.",
          ],
          zh: [
            "邀请 Golden Metal 团队分享 UPC 参赛经验，包括解题思路与团队协作心得。",
          ],
        },
      },
      {
        title: { en: "ABOUT UPC", zh: "关于 UPC" },
        paragraphs: {
          en: [
            "The University Physics Competition (UPC) is an international physics competition that challenges students to apply physics principles to solve real-world problems through teamwork and innovation.",
          ],
          zh: [
            "大学物理竞赛（University Physics Competition，UPC）是一项国际物理竞赛，要求参赛者通过团队合作与创新，运用物理原理解决现实问题。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcnhjt25lk9shg4ht49c63f?from=from_copylink",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
    ],
  },

  "2025/solidworks": {
    image: solidworksGraphic,
    year: "2025",
    title: "SolidWorks",
    intro: {
      en: "A hands-on SolidWorks workshop designed to introduce students to 3D modeling, assembly design and engineering drawing.",
      zh: "一场注重实操的 SolidWorks Workshop，带你了解三维建模、装配设计与工程制图。",
    },
    tagline: {
      en: ["SolidWorks.", "Design.", "Build."],
      zh: ["SolidWorks。", "设计。", "构建。"],
    },
    facts: {
      en: {
        time: "2025.11.23 16:00-18:00",
        location: "dzy 4-102",
        bring: "Computer with SolidWorks installed.",
      },
      zh: {
        time: "2025.11.23 16:00-18:00",
        location: "dzy 4-102",
        bring: "安装了 SolidWorks 的电脑。",
      },
    },
    topics: [
      {
        title: { en: "Part Modeling", zh: "零件建模" },
        paragraphs: {
          en: [
            "Introduction to sketching, extrusion, revolution and other fundamental feature creation tools.",
            "Understanding design intent, constraints and parametric modeling concepts.",
          ],
          zh: [
            "认识草图、拉伸、旋转等基础特征工具。",
            "理解设计意图、约束关系与参数化建模思路。",
          ],
        },
      },
      {
        title: { en: "Assembly Design", zh: "装配设计" },
        paragraphs: {
          en: [
            "Learning how to create assemblies, apply mates and validate mechanical interactions between components.",
          ],
          zh: [
            "学习创建装配体、添加配合关系，并验证零部件之间的机械配合。",
          ],
        },
      },
      {
        title: { en: "Hands-on Modeling", zh: "动手建模" },
        paragraphs: {
          en: [
            "Live instructor-led modeling from scratch. Create parts, assemblies, and drawings together in SolidWorks - no prior experience needed.",
          ],
          zh: [
            "讲师现场带你从零开始建模，一起在 SolidWorks 中完成零件、装配体与工程图——无需任何基础。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcn9dn3r3h58354u28t1ji9",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
    ],
  },

  "2025/python": {
    image: pythonGraphic,
    year: "2025",
    title: "Python",
    intro: {
      en: "A hands-on Python workshop designed to introduce students to programming fundamentals and practical coding skills.",
      zh: "一场注重实操的 Python Workshop，带你掌握编程基础与实用编码技能。",
    },
    tagline: {
      en: ["Python.", "Code.", "Create."],
      zh: ["Python。", "编码。", "创造。"],
    },
    facts: {
      en: {
        time: "2026.3.15 14:00-16:00",
        location: "lbl 325",
        bring: "Computer with Python installed.",
      },
      zh: {
        time: "2026.3.15 14:00-16:00",
        location: "lbl 325",
        bring: "安装了 Python 的电脑。",
      },
    },
    topics: [
      {
        title: { en: "Python Basics", zh: "Python 基础" },
        paragraphs: {
          en: [
            "Introduction to Python syntax, variables, data types and basic programming concepts.",
            "Understanding conditional statements, loops and basic program logic.",
          ],
          zh: [
            "认识 Python 语法、变量、数据类型与基础编程概念。",
            "理解条件语句、循环与基本程序逻辑。",
          ],
        },
      },
      {
        title: { en: "Data Analysis", zh: "数据分析" },
        paragraphs: {
          en: [
            "Learning how to analyze and visualize data using Python libraries, such as pandas, numpy and matplotlib.",
          ],
          zh: [
            "学习使用 pandas、numpy、matplotlib 等 Python 库进行数据分析与可视化。",
          ],
        },
      },
      {
        title: { en: "Practical Coding", zh: "实战编程" },
        paragraphs: {
          en: [
            "Creating your own Python games, applications and scripts to solve real-world problems.",
          ],
          zh: [
            "亲手编写 Python 游戏、应用与脚本，用代码解决实际问题。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcnf3ld782jq22l4of3wd57?from=from_copylink",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/Python-Workshop-2026",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/Python-Workshop-2026/tree/main/setup",
        label: { en: "Setup Instructions (File)", zh: "环境配置说明（文件）" },
      },
      {
        href: "https://www.bilibili.com/video/BV17P7DzeEmm/",
        label: { en: "Setup Instructions (Video)", zh: "环境配置说明（视频）" },
      },
    ],
  },

  "2025/liming-cup-sample-car": {
    image: sampleCarGraphic,
    year: "2025",
    title: "Liming Cup Sample Car",
    intro: {
      en: "A hands-on workshop on building a sample car for the Liming Cup, covering mechanical design, electronics and Arduino programming.",
      zh: "一场动手实操的 Workshop，围绕黎明杯样车制作展开，涵盖机械设计、电子电路与 Arduino 编程。",
    },
    tagline: {
      en: ["Sample Car.", "Build.", "Drive."],
      zh: ["样车。", "搭建。", "驱动。"],
    },
    facts: {
      en: {
        time: "2026.3.29 18:00-19:00",
        location: "dsy 215",
        bring: "Laptop with Arduino IDE installed.",
      },
      zh: {
        time: "2026.3.29 18:00-19:00",
        location: "dsy 215",
        bring: "安装了 Arduino IDE 的笔记本电脑。",
      },
    },
    topics: [
      {
        title: { en: "Mechanical Structure", zh: "机械结构" },
        paragraphs: {
          en: [
            "Modeling and fabrication of the car's mechanical structure, including chassis, wheels and mounting components.",
          ],
          zh: [
            "对样车的机械结构进行建模与制作，包括底盘、车轮与安装部件。",
          ],
        },
      },
      {
        title: { en: "Electronics Control", zh: "电子控制" },
        paragraphs: {
          en: [
            "Circuit wiring, component introduction and understanding how electronic parts work together to control the car.",
          ],
          zh: [
            "学习电路接线、认识常用元器件，并理解各电子部件如何协同控制样车。",
          ],
        },
      },
      {
        title: { en: "Arduino Programming", zh: "Arduino 编程" },
        paragraphs: {
          en: [
            "Writing Arduino code to control motors, sensors and other components to make the car move autonomously.",
          ],
          zh: [
            "编写 Arduino 程序控制电机、传感器等部件，让样车自主行驶。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcnps94f92q5w231172jefl",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://sjtu.feishu.cn/docx/JJxJdYLRIodKQDxuqR3cWJXQnqe",
        label: { en: "Meeting Materials", zh: "会议资料" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/Liming-Cup-Sample-Car-2026",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
    ],
  },

  "2025/deep-learning": {
    image: deepLearningGraphic,
    year: "2025",
    title: "Deep Learning",
    intro: {
      en: "A hands-on Deep Learning workshop that takes you from core prerequisites to classic models (KNN, CNN, RNN) and cutting-edge topics like PPO and VLA - all with real coding practice.",
      zh: "一场注重实操的深度学习 Workshop，从必备基础讲起，逐步走向经典模型（KNN、CNN、RNN）与 PPO、VLA 等前沿主题，全程配合真实编码练习。",
    },
    tagline: {
      en: ["Deep Learning.", "Train.", "Innovate."],
      zh: ["深度学习。", "训练。", "创新。"],
    },
    facts: {
      en: {
        time: "2026.4.26 14:00-16:00",
        location: "dzy 4-102",
        bring: "Computer with Python installed.",
      },
      zh: {
        time: "2026.4.26 14:00-16:00",
        location: "dzy 4-102",
        bring: "安装了 Python 的电脑。",
      },
    },
    topics: [
      {
        title: { en: "Prerequisite Knowledge", zh: "先修知识" },
        paragraphs: {
          en: [
            "Brush up on Python, NumPy, linear algebra, calculus, and basic machine learning concepts - so you can jump straight into deep learning without getting stuck.",
          ],
          zh: [
            "复习 Python、NumPy、线性代数、微积分与机器学习基础，为学习深度学习打好底子，让你顺利入门、不再中途卡壳。",
          ],
        },
      },
      {
        title: { en: "Core Models: KNN, CNN, RNN", zh: "核心模型：KNN、CNN、RNN" },
        paragraphs: {
          en: [
            "Start with KNN and linear classifiers, then dive into convolutional neural networks for image processing and recurrent neural networks for sequence modeling. Understand their inner workings and when to use each.",
          ],
          zh: [
            "从 KNN 与线性分类器入手，深入学习用于图像处理的卷积神经网络和用于序列建模的循环神经网络，理解它们的工作原理与适用场景。",
          ],
        },
      },
      {
        title: { en: "PPO & VLA", zh: "PPO 与 VLA" },
        paragraphs: {
          en: [
            "Explore Proximal Policy Optimization (PPO) for reinforcement learning, and Vision-Language-Action (VLA) models that unify perception, language, and control.",
          ],
          zh: [
            "探索用于强化学习的近端策略优化（PPO），以及将感知、语言与控制融为一体的视觉—语言—动作（VLA）模型。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcn9w3qqg64718j1e81k5q9",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/Deeplearning-wksp-2025",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
      {
        href: "https://umji-sstia.github.io/Deep-Learning-Workshop/",
        label: { en: "Workshop Website", zh: "Workshop 网站" },
      },
    ],
  },

  "2026/latex": {
    image: latexGraphic,
    year: "2026",
    title: "LaTeX",
    intro: {
      en: "A hands-on LaTeX workshop designed to introduce students to professional typesetting and academic document preparation.",
      zh: "一场注重实操的 LaTeX Workshop，带你掌握专业排版与学术文档写作。",
    },
    tagline: {
      en: ["LaTeX.", "Write.", "Publish."],
      zh: ["LaTeX。", "写作。", "发布。"],
    },
    facts: {
      en: {
        time: "2026.9.19 15:00-17:00",
        location: "SY 100",
        bring: "Computer with VS code.",
      },
      zh: {
        time: "2026.9.19 15:00-17:00",
        location: "SY 100",
        bring: "安装了 VS Code 的电脑。",
      },
    },
    topics: [
      {
        title: { en: "LaTeX Basics", zh: "LaTeX 基础" },
        paragraphs: {
          en: [
            "Introduction to LaTeX syntax, document structure, sections, lists and basic formatting commands.",
            "Understanding compilation workflow and common error messages.",
          ],
          zh: [
            "了解 LaTeX 语法、文档结构、章节、列表与基础排版命令。",
            "熟悉编译流程，并读懂常见报错信息。",
          ],
        },
      },
      {
        title: { en: "Math & Figures", zh: "数学公式与图表" },
        paragraphs: {
          en: [
            "Learning how to typeset mathematical equations, insert figures, tables and cross-references.",
            "Introduction to powerful tools helping you typeset your documents.",
          ],
          zh: [
            "学习数学公式排版，以及图片、表格与交叉引用的插入方法。",
            "认识能帮你更高效排版的实用工具。",
          ],
        },
      },
      {
        title: {
          en: "Beamer Slides & Typesetting Alternatives",
          zh: "Beamer 幻灯片与排版替代工具",
        },
        paragraphs: {
          en: [
            "Creating slides with the Beamer document class in LaTeX, which allows for convenient formatting of formulas, code, graphics, and references.",
            "Introduction to the usage and differences between Markdown and Typst.",
          ],
          zh: [
            "使用 LaTeX 的 Beamer 文档类制作幻灯片，轻松排版公式、代码、图形与参考文献。",
            "了解 Markdown 与 Typst 的用法及差异。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcn41b35ztb8avbbzwh9d65",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/LaTeX-Workshop-2026",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
    ],
  },

  "2026/solidworks": {
    image: solidworksGraphic,
    year: "2026",
    title: "SolidWorks",
    intro: {
      en: "A hands-on SolidWorks workshop designed to introduce students to 3D modeling, assembly design and engineering drawing.",
      zh: "一场注重实操的 SolidWorks Workshop，带你了解三维建模、装配设计与工程制图。",
    },
    tagline: {
      en: ["SolidWorks.", "Design.", "Build."],
      zh: ["SolidWorks。", "设计。", "构建。"],
    },
    facts: {
      en: {
        time: "2026.10.25 14:00 - 16:00",
        location: "DSY 115",
        bring: "Mouse and computer with SolidWorks and Bambu Studio installed.",
      },
      zh: {
        time: "2026.10.25 14:00 - 16:00",
        location: "DSY 115",
        bring: "鼠标，以及安装了 SolidWorks 与 Bambu Studio 的电脑。",
      },
    },
    topics: [
      {
        title: { en: "Sketching", zh: "草图绘制" },
        paragraphs: {
          en: [
            "Master the foundation of parametric design. Learn to create sketches using geometric relations, smart dimensions, and constraints to achieve a fully defined state and capture design intent.",
          ],
          zh: [
            "打好参数化设计的基础。学习运用几何关系、智能尺寸与约束绘制草图，让草图达到完全定义状态，并准确体现设计意图。",
          ],
        },
      },
      {
        title: { en: "Features", zh: "特征建模" },
        paragraphs: {
          en: [
            "Transform sketches into 3D parts using core features like Extrude Boss/Base and Extrude Cut.",
            "Learn how to prepare your models for slicing and execute 3D printing using on-campus facilities.",
          ],
          zh: [
            "通过拉伸凸台/基体、拉伸切除等核心特征，把草图变成三维零件。",
            "学习为模型做好切片准备，并利用校内设备完成 3D 打印。",
          ],
        },
      },
      {
        title: { en: "Assembly Design", zh: "装配设计" },
        paragraphs: {
          en: [
            "Bring components together using standard, advanced, and mechanical mates. Validate mechanical interactions, run interference checks, and create exploded views.",
          ],
          zh: [
            "使用标准配合、高级配合与机械配合把零部件组装起来，验证机械运动关系，完成干涉检查，并生成爆炸视图。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://sjtu.feishu.cn/minutes/obcntpjcph28k2k88364917x?from=from_copylink#",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/Solidworks-Workshop-26",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
    ],
  },

  "2026/upc": {
    image: upcGraphic,
    year: "2026",
    title: "UPC",
    intro: {
      en: "International University Physics Competition preparation, inviting professor and gold medalist to share insights.",
      zh: "面向国际大学物理竞赛（UPC）的备赛 Workshop，邀请教授与金牌获得者分享经验与见解。",
    },
    tagline: {
      en: ["UPC.", "Explore.", "Compete."],
      zh: ["UPC。", "探索。", "竞技。"],
    },
    facts: {
      en: {
        time: "2026.10.09 18:20-19:40",
        location: "DSY 100",
        bring: "Interest in physics.",
      },
      zh: {
        time: "2026.10.09 18:20-19:40",
        location: "DSY 100",
        bring: "对物理的兴趣。",
      },
    },
    topics: [
      {
        title: { en: "Part I — Physics Talk", zh: "第一部分 — 物理讲座" },
        paragraphs: {
          en: [
            "Invite Zijie Qu to talk about the physics fundamentals relevant to the University Physics Competition.",
          ],
          zh: [
            "邀请 Zijie Qu 讲解与大学物理竞赛相关的物理基础。",
          ],
        },
      },
      {
        title: { en: "Part II — UPC Experience", zh: "第二部分 — UPC 经验分享" },
        paragraphs: {
          en: [
            "Invite Golden Metal Team to share their UPC experience, including problem-solving strategies and teamwork insights.",
          ],
          zh: [
            "邀请 Golden Metal 团队分享 UPC 参赛经验，包括解题思路与团队协作心得。",
          ],
        },
      },
      {
        title: { en: "ABOUT UPC", zh: "关于 UPC" },
        paragraphs: {
          en: [
            "The University Physics Competition (UPC) is an international physics competition that challenges students to apply physics principles to solve real-world problems through teamwork and innovation.",
          ],
          zh: [
            "大学物理竞赛（University Physics Competition，UPC）是一项国际物理竞赛，要求参赛者通过团队合作与创新，运用物理原理解决现实问题。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "#",
        label: { en: "Feishu Meeting", zh: "飞书会议" },
      },
      {
        href: "https://github.com/UMJI-SSTIA/UPC-Workshop-26",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
    ],
  },

  "2026/github-workshop": {
    image: githubGraphic,
    year: "2026",
    title: "GitHub Workshop",
    intro: {
      en: "A beginner-friendly GitHub workshop by SSTIA. In two parts, you will explore GitHub and the open-source community, learn how to find, evaluate, and download repositories, then create and maintain a repository while experiencing the complete open-source collaboration workflow.",
      zh: "本次 GitHub Workshop 由 SSTIA 举办，面向零基础同学。课程分为两部分：先带你认识 GitHub 与开源社区，学习如何查找、评估和下载仓库；再亲手创建并维护一个仓库，完整体验开源协作流程。",
    },
    tagline: {
      en: ["GitHub.", "Collaborate.", "Contribute."],
      zh: ["GitHub。", "协作。", "贡献。"],
    },
    facts: {
      en: {
        time: "2026.11.22 14:00-16:00",
        location: "DSY 115",
      },
      zh: {
        time: "2026.11.22 14:00-16:00",
        location: "东上院 115",
      },
    },
    topics: [
      {
        title: { en: "Explore & Discover", zh: "探索与发现" },
        paragraphs: {
          en: [
            "Explore GitHub and the open-source community, and learn how to find, evaluate, and download repositories.",
            "Find open-source projects and decide whether they are suitable for use.",
          ],
          zh: [
            "认识 GitHub 与开源社区，学习如何查找、评估和下载仓库。",
            "学会寻找开源项目，并判断它是否适合使用。",
          ],
        },
      },
      {
        title: { en: "Create & Collaborate", zh: "创建与协作" },
        paragraphs: {
          en: [
            "Create and maintain a repository, and experience the complete open-source collaboration workflow.",
            "Create repositories and use Git to commit and push code.",
            "Collaborate through Forks, Issues, and Pull Requests.",
          ],
          zh: [
            "亲手创建并维护仓库，完整体验开源协作流程。",
            "学会创建仓库，并使用 Git 提交和推送代码。",
            "通过 Fork、Issue 和 Pull Request 与他人协作。",
          ],
        },
      },
      {
        title: { en: "Publish & Share", zh: "发布与分享" },
        paragraphs: {
          en: [
            "Write a README, choose an open-source license, and publish a website with GitHub Pages.",
          ],
          zh: [
            "撰写 README，选择合适的开源许可证，并用 GitHub Pages 发布个人网站。",
          ],
        },
      },
    ],
    resources: [
      {
        href: "https://github.com/UMJI-SSTIA/GitHubWorkshop",
        label: { en: "GitHub Repository", zh: "GitHub 仓库" },
      },
      {
        href: "https://umji-sstia.github.io/GitHubWorkshop/",
        label: { en: "Workshop Guide", zh: "Workshop 文档" },
      },
      {
        href: "https://sjtu.feishu.cn/minutes/obcndvd895354322d7o3326h",
        label: { en: "Session Recording", zh: "回放" },
      },
    ],
  },
};
