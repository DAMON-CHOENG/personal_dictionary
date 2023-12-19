import { defineConfig } from "vitepress";
import { giteeSvg } from "./gitee-svg";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "zh-CN",
  title: "个人词库",
  titleTemplate: "高亮生词",
  description: "解决英文生词问题，辅助英文阅读的浏览器插件",

  lastUpdated: true,
  cleanUrls: true,

  head: [
    ["link", { rel: "icon", href: "/hl.svg" }],
    [
      "script",
      {
        async: "",
        src: "https://www.googletagmanager.com/gtag/js?id=G-38WMZRMCSW",
      },
    ],
    [
      "script",
      {},
      `
      window.dataLayer = window.dataLayer || [];
      function gtag() { dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', 'G-38WMZRMCSW');
      `,
    ],
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: { src: "/hl.svg", width: 24, height: 24 },
    outline: "deep",

    nav: [
      { text: "首页", link: "/" },
      { text: "使用教程", link: "/Tutorial" },
      { text: "更新日志", link: "/UpdateLog" },
      { text: "英文Online", link: "/EnglishOnline" },
      { text: "隐私政策", link: "/Privacy" },
      {
        text: "建议反馈",
        link: "https://gitee.com/wamich/personal-vocabulary/issues",
      },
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
      copyright: "Copyright © 2023-Present | 沪 ICP 备 2023021618 号 ",
    },

    lastUpdatedText: "最后更新",

    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    outlineTitle: "本页",

    search: {
      provider: "local",
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: "搜索文档",
                buttonAriaLabel: "搜索文档",
              },
              modal: {
                noResultsText: "无法找到相关结果",
                resetButtonTitle: "清除查询条件",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                },
              },
            },
          },
        },
      },
    },
  },
});
