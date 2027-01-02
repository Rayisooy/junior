/* ==========================================================================
   RHINE LAB // Rayisooy的复习站 · 学科清单配置
   1. 正常科目按 uploadedAt 从晚到早自动排序（最晚上传的排在最上面）
   2. 设置 archived: true 的科目自动沉底，显示为模糊「已结课」且不可打开
   ========================================================================== */

window.RHINE_HUB_CONFIG = {
  siteTitle: "Rayisooy的复习站",
  brandName: "Rayisooy的复习站",
  subjects: [
    {
      id: "pathology",
      title: "《病理学》",
      file: "./pathology.html",
      accent: "orange",
      uploadedAt: "2027-01-02T15:05:00"
    },
    {
      id: "pharm",
      title: "《药理学》",
      file: "./pharm.html",
      accent: "teal",
      uploadedAt: "2026-12-28T23:04:12"
    },
    {
      id: "pathophys",
      title: "《病理生理学》",
      file: "./pathophys.html",
      accent: "blue",
      uploadedAt: "2026-12-26T22:42:54"
    },
    {
      id: "ebm",
      title: "《循证医学》",
      file: "./ebm.html",
      accent: "teal",
      uploadedAt: "2026-12-29T23:00:00"
    },
    {
      id: "medpsych",
      title: "《医学心理学》",
      file: "./medpsych.html",
      accent: "orange",
      uploadedAt: "2026-12-23T17:13:28"
    },
    {
      id: "anes",
      title: "《麻醉设备学》",
      file: "./anes.html",
      accent: "orange",
      uploadedAt: "2026-12-20T15:41:32",
      archived: true
    }
  ]
};
