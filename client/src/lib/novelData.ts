/**
 * Style direction: 夜航書頁 — demo content follows a dark editorial reading-room
 * mood, with warm paper prose and navigation-lamp amber for progress markers.
 * This file is a temporary content contract fixture; production chapters belong
 * to the separate novel-reader-content repository and should be synced here at build time.
 */

export type Chapter = {
  slug: string;
  number: number;
  title: string;
  date: string;
  summary: string;
  readTime: string;
  paragraphs: string[];
};

export type Novel = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  author: string;
  status: string;
  updated: string;
  cover: string;
  detailImage: string;
  accent: string;
  chapters: Chapter[];
};

export const novel: Novel = {
  slug: "dawn-chronicle",
  title: "黎明編年史",
  subtitle: "第一卷・雨季的站台",
  description: "一封在雨夜寄到的信，把她推向一座不在地圖上的車站。那裡保存著每個人曾經遺失的清晨。",
  author: "林未央",
  status: "連載中",
  updated: "2026.08.13",
  // The two secondary generated assets failed at generation time; use distinct,
  // restrained editorial photographs as resilient temporary content-repo assets.
  cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=960&q=85",
  detailImage: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1400&q=85",
  accent: "#D69A53",
  chapters: [
    {
      slug: "chapter-001-rainy-letter",
      number: 1,
      title: "雨夜的信",
      date: "2026.07.02",
      summary: "一封沒有寄件人的信，在打烊前抵達巷口的舊書店。",
      readTime: "8 分鐘",
      paragraphs: [
        "那天的雨從下午開始，一直下到書店準備關門。雨水沿著玻璃往下走，把街上的霓虹拉成細長而模糊的線。",
        "她在最後一盞燈下整理退書，聽見門縫被風推開的聲音。門口沒有客人，只有一個被雨淋得很深的牛皮紙信封。",
        "信封上沒有地址，只有她的名字。字跡很慢，像寫信的人知道每一個筆畫都會被保存下來。",
      ],
    },
    {
      slug: "chapter-002-the-arrival",
      number: 2,
      title: "抵達之前",
      date: "2026.07.13",
      summary: "她沿著信上的時間，找到了城市北側一個早已停駛的月台。",
      readTime: "11 分鐘",
      paragraphs: [
        "北側的月台在地圖上只剩下一條很淡的灰線。她走過三個路口，穿過一座沒有名字的天橋，才看見鐵門後方的站牌。",
        "站牌上的字被風刮去了一半，剩下的筆畫指向一個不屬於任何時刻的方向。",
        "她把信折好放回外套口袋。遠處傳來列車進站的聲音，可是鐵軌上沒有光。",
      ],
    },
    {
      slug: "chapter-003-platform-zero",
      number: 3,
      title: "零號月台",
      date: "2026.07.26",
      summary: "月台只在午夜後出現；每一位上車的人，都必須交出一段記憶。",
      readTime: "13 分鐘",
      paragraphs: [
        "零號月台比她想像中安靜。所有人都低頭看著自己的鞋尖，像是在等待一個不會被宣布的答案。",
        "站務員穿著深色制服，胸前別著一枚黃銅徽章。他沒有問她要去哪裡，只問她願意留下什麼。",
        "她想起那封信。信紙的背面有一行幾乎看不見的字：不要把最早的清晨交出去。",
      ],
    },
    {
      slug: "chapter-004-the-lampkeeper",
      number: 4,
      title: "掌燈的人",
      date: "2026.08.13",
      summary: "她在末班車上遇見一位不記得自己姓名的掌燈人。",
      readTime: "15 分鐘",
      paragraphs: [
        "列車啟動時，窗外的月台沒有後退。它只是安靜地被黑暗收走，像一頁從書脊裡抽出的紙。",
        "她坐在最後一節車廂，對面是一盞沒有燈芯的提燈。提燈旁邊坐著一個男人，手掌覆在膝上，指節有細小的燙痕。",
        "「你也要去找那個清晨嗎？」男人問。",
        "他的聲音不像在問她，更像在確認一件已經發生過很多次的事。",
        "她沒有回答。車窗映出兩個人的臉，卻映不出車廂裡的燈。",
        "男人將提燈推到她面前。燈罩內的黑暗忽然亮了一下，短得像眨眼。",
        "「每一盞燈只能照亮一個人的回程。」他說，「但你要先記得，自己從哪裡出發。」",
        "遠方傳來海潮聲。她把手放上提燈，掌心感到一點遲來的溫度。那一刻，她想起母親曾經說過，黎明不是太陽升起，而是有人願意替你留燈。",
      ],
    },
    {
      slug: "chapter-005-the-unwritten-map",
      number: 5,
      title: "沒有畫完的地圖",
      date: "待發布",
      summary: "她必須在列車抵達終點前，找出信封上缺失的最後一行。",
      readTime: "即將發布",
      paragraphs: [
        "下一站尚未命名。列車在黑暗裡慢慢減速，所有提燈同時亮了起來。",
        "她低頭看著那張沒有畫完的地圖，發現空白處正一點一點浮出新的線。",
      ],
    },
  ],
};

export function getChapter(slug: string) {
  return novel.chapters.find((chapter) => chapter.slug === slug) ?? novel.chapters[3];
}

export function getAdjacentChapters(slug: string) {
  const index = novel.chapters.findIndex((chapter) => chapter.slug === slug);
  return {
    previous: index > 0 ? novel.chapters[index - 1] : undefined,
    next: index >= 0 && index < novel.chapters.length - 1 ? novel.chapters[index + 1] : undefined,
  };
}
