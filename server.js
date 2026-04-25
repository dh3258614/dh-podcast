const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// ======= 可定制内容：站点配置 =======
const siteConfig = {
  hostName: "邓辉",
  podcastName: "深呼吸健康电台",
  slogan: "把复杂健康知识，讲成你听得懂的日常习惯",
  description:
    "每周和你聊睡眠、营养、运动与情绪管理。没有焦虑营销，只有可持续的健康行动。",
  socialLinks: {
    xiaoyuzhou: "https://www.xiaoyuzhoufm.com",
    weibo: "https://weibo.com",
    wechat: "https://weixin.qq.com",
    email: "mailto:hello@deepbreath.fm"
  },
  stats: {
    listeners: 128000,
    episodes: 42,
    countries: 18
  }
};

// ======= 可定制内容：节目数据 =======
const episodes = [
  {
    id: 1,
    episode: "EP42",
    title: "睡眠修复课：为什么你总在凌晨醒来？",
    subtitle: "从神经系统与昼夜节律看“浅睡眠陷阱”",
    duration: "34 min",
    date: "2026-04-18",
    category: "Sleep",
    color: "#E76F51",
    description: "拆解夜醒常见成因，教你用简单晚间流程重建深睡。",
    tags: ["睡眠", "压力", "神经系统"]
  },
  {
    id: 2,
    episode: "EP41",
    title: "早餐到底该不该吃？",
    subtitle: "代谢灵活性与饥饿信号的真实关系",
    duration: "28 min",
    date: "2026-04-11",
    category: "Nutrition",
    color: "#1A3C34",
    description: "不同作息人群怎么安排早餐，才不会越吃越困。",
    tags: ["营养", "代谢", "饮食策略"]
  },
  {
    id: 3,
    episode: "EP40",
    title: "低门槛运动：每天15分钟也有效",
    subtitle: "如何在忙碌生活中建立可持续训练",
    duration: "31 min",
    date: "2026-04-04",
    category: "Fitness",
    color: "#E9C46A",
    description: "给久坐上班族的运动公式：强度、频率、恢复一次讲清。",
    tags: ["运动", "久坐", "习惯"]
  },
  {
    id: 4,
    episode: "EP39",
    title: "情绪性进食背后的心理机制",
    subtitle: "不是自控力差，而是触发链没被看见",
    duration: "36 min",
    date: "2026-03-28",
    category: "Mindset",
    color: "#4A6B5D",
    description: "建立“觉察-暂停-替代”三步策略，摆脱报复性进食。",
    tags: ["心理", "饮食行为", "情绪管理"]
  },
  {
    id: 5,
    episode: "EP38",
    title: "咖啡和皮质醇：喝对时间才加分",
    subtitle: "提神不焦虑的咖啡时间窗口",
    duration: "26 min",
    date: "2026-03-21",
    category: "Lifestyle",
    color: "#C97D60",
    description: "你该在几点喝第一杯？对睡眠和激素会有什么影响？",
    tags: ["咖啡", "激素", "生活方式"]
  },
  {
    id: 6,
    episode: "EP37",
    title: "肠道菌群与免疫力：最新研究速递",
    subtitle: "益生元、纤维和发酵食物怎么搭配",
    duration: "39 min",
    date: "2026-03-14",
    category: "Research",
    color: "#2C5E52",
    description: "用可执行饮食策略提升肠道生态，而不是盲目补剂堆叠。",
    tags: ["肠道", "免疫", "研究解读"]
  }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/config", (_req, res) => {
  res.json(siteConfig);
});

app.get("/api/episodes", (_req, res) => {
  res.json(episodes);
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (process.env.VERCEL) {
  module.exports = app;
} else {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
