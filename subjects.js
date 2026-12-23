/* ==========================================================================
   RHINE LAB // 医学复习终端 · 学科清单配置
   按 uploadedAt 从晚到早自动排序（最晚上传的排在最上面）
   以后新增科目只需把新对象加进数组，并填好 uploadedAt 时间即可
   ========================================================================== */

window.RHINE_HUB_CONFIG = {
  siteTitle: "Rayisooy的复习站",
  brandName: "Rayisooy的复习站",
  subjects: [
    {
      id: "pathophys",
      title: "《病理生理学》",
      file: "./pathophys.html",
      accent: "blue",
      uploadedAt: "2026-12-22T18:10:50"
    },
    {
      id: "anes",
      title: "《麻醉设备学》",
      file: "./anes.html",
      accent: "orange",
      uploadedAt: "2026-12-20T15:41:32"
    }
  ]
};
