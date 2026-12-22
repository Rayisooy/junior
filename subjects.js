/* ==========================================================================
   RHINE LAB // 医学复习终端集合站 · 学科清单配置
   以后新增科目只需：
   1. 把新的 HTML 文件放到本目录（例如 pharm.html）
   2. 在下面数组里复制粘贴一段配置对象，改好标题、文件名和标签即可
   ========================================================================== */

window.RHINE_HUB_CONFIG = {
  siteTitle: "RHINE LAB // 医学复习终端集合大厅",
  brandName: "医学复习终端大厅",
  brandSub: "CLINICAL REVIEW HUB · MOBILE READY",
  subtitle: "点击下方学科卡片即可直接进入对应复习终端，刷题进度与错题本自动保存在当前设备本地。",
  subjects: [
    {
      id: "anes",
      code: "TERM-01 // ANES",
      title: "《麻醉设备学》",
      subtitle: "核心考点档案 · 专有名词图解 · 历年真题分析",
      file: "./anes.html",
      accent: "orange", // orange | blue | teal
      category: "专业课",
      tags: ["14 章节", "59 核心考点", "16 原理图解", "24/25 真题"],
      stats: [
        { label: "客观自测", value: "101 题" },
        { label: "主观自测", value: "32 题" },
        { label: "术语词条", value: "44 词" }
      ],
      totalQuestions: 133,
      storageKey: "rhine_anes_quiz_progress_v1",
      progressType: "anes"
    },
    {
      id: "pathophys",
      code: "TERM-02 // PATHO",
      title: "《病理生理学》",
      subtitle: "客观题背诵刷题 · 主观题遮罩默背 · 错题斩题",
      file: "./pathophys.html",
      accent: "blue",
      category: "医学基础",
      tags: ["15 章节", "背诵/刷题双模式", "重点强化", "进度导入导出"],
      stats: [
        { label: "客观题库", value: "1249 题" },
        { label: "主观题库", value: "380 题" },
        { label: "涵盖章节", value: "15 章" }
      ],
      totalQuestions: 1629,
      storageKey: "rhine_patho_progress_v1",
      progressType: "patho"
    }
  ]
};
