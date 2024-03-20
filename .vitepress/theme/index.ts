import DefaultTheme from "vitepress/theme";
import { inBrowser, useRoute } from "vitepress";
import mediumZoom from "medium-zoom";
import { nextTick, watch } from "vue";

import "./custom.scss";
import "ant-design-vue/dist/reset.css";

import { Steps, Carousel } from "ant-design-vue";

export default {
  ...DefaultTheme,
  setup() {
    const route = useRoute();
    watch(
      () => route.path,
      () =>
        nextTick(() => {
          if (inBrowser) mediumZoom("[data-zoomable]", { background: "var(--vp-c-bg)" });
        }),
      { immediate: true }
    );
  },
  enhanceApp({ app, router, siteData }) {
    app.use(Steps);
    app.use(Carousel);
  },
};
