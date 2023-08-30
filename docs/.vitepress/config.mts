import { defineConfig } from "vitepress";
import { giteeSvg } from "./gitee-svg";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "zh-CN",
  title: "个人词库",
  titleTemplate: "高亮生词",
  description: "辅助英文阅读的浏览器插件",

  lastUpdated: true,
  cleanUrls: true,

  head: [["link", { rel: "icon", href: "/hl.svg" }]],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: { src: "/hl.svg", width: 24, height: 24 },

    nav: [
      { text: "首页", link: "/" },
      { text: "使用教程", link: "https://gitee.com/wamich/personal-vocabulary/blob/main/README.md" },
      { text: "建议反馈", link: "https://gitee.com/wamich/personal-vocabulary/issues" },
    ],

    // sidebar: [
    //   {
    //     text: "安装教程",
    //     collapsed: false,
    //     items: [
    //       { text: "安装教程", link: "/setup-tutorial" },
    //     ],
    //   },
    //   {
    //     text: "使用教程",
    //     collapsed: false,
    //     items: [
    //       { text: "使用教程", link: "/use-tutorial" },
    //     ],
    //   },
    // ],

    socialLinks: [
      {
        icon: { svg: giteeSvg },
        link: "https://gitee.com/wamich/personal-vocabulary",
      },
    ],

    footer: {
      // message: "",
      copyright: "Copyright © 2023-现在 | 沪ICP备2023021618号 ",
    },

    lastUpdatedText: "最后更新",

    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    outlineTitle: "本页",
  },
  outDir: '../gh-pages'
});
