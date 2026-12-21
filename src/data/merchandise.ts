import type { Localized } from "../i18n/localized";

import img1 from "../pages/departments/pictures/1.jpg";
import img2 from "../pages/departments/pictures/2.jpg";
import img3 from "../pages/departments/pictures/3.jpg";
import img4 from "../pages/departments/pictures/4.jpg";
import img5 from "../pages/departments/pictures/5.jpg";
import img6 from "../pages/departments/pictures/6.jpg";
import img7 from "../pages/departments/pictures/7.jpg";
import img8 from "../pages/departments/pictures/8.jpg";
import img9 from "../pages/departments/pictures/9.jpg";
import img10 from "../pages/departments/pictures/10.jpg";
import img11 from "../pages/departments/pictures/11.jpg";
import img12 from "../pages/departments/pictures/12.jpg";
import img13 from "../pages/departments/pictures/13.jpg";
import img14 from "../pages/departments/pictures/14.jpg";
import img15 from "../pages/departments/pictures/15.jpg";

export interface MerchItem {
  src: string;
  alt: string;
  description: Localized;
}

export const merchItems: MerchItem[] = [
  { src: img1, alt: "Merchandise 1", description: { en: "SSTIA Booklet", zh: "SSTIA 手册" } },
  { src: img2, alt: "Merchandise 2", description: { en: "Code Snippet Card", zh: "代码片段卡片" } },
  { src: img3, alt: "Merchandise 3", description: { en: "Liming Cup Clothing", zh: "黎明杯服装" } },
  { src: img4, alt: "Merchandise 4", description: { en: "Freshman Fun Survey", zh: "新生趣味问卷" } },
  { src: img5, alt: "Merchandise 5", description: { en: "Freshman Welcome Gifts", zh: "新生迎新礼" } },
  { src: img6, alt: "Merchandise 6", description: { en: "SSTIA Moon-shaped Fan", zh: "SSTIA 月亮扇" } },
  { src: img7, alt: "Merchandise 7", description: { en: "Handmade Booklet", zh: "手工手册" } },
  { src: img8, alt: "Merchandise 8", description: { en: "Freshman Welcome Gifts", zh: "新生迎新礼" } },
  { src: img9, alt: "Merchandise 9", description: { en: "SSTIA Cap", zh: "SSTIA 棒球帽" } },
  { src: img15, alt: "Merchandise 15", description: { en: "SSTIA Memes", zh: "SSTIA 表情包" } },
  { src: img10, alt: "Merchandise 10", description: { en: "SSTIA Mouse Pad", zh: "SSTIA 鼠标垫" } },
  { src: img11, alt: "Merchandise 11", description: { en: "Liming \"Cup\"", zh: "黎明“杯”" } },
  { src: img12, alt: "Merchandise 12", description: { en: "SSTIA PCB Keyring", zh: "SSTIA PCB 钥匙扣" } },
  { src: img13, alt: "Merchandise 13", description: { en: "SSTIA Mascot Pillow", zh: "SSTIA 吉祥物抱枕" } },
  { src: img14, alt: "Merchandise 14", description: { en: "SSTIA Electric Fan", zh: "SSTIA 小风扇" } },
];
