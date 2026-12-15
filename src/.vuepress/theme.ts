import { hopeTheme } from "vuepress-theme-hope";
import { enNavbar, zhNavbar } from "./navbar/index.js";
import { enSidebar, zhSidebar } from "./sidebar/index.js";

export default hopeTheme({
  hostname: "https://ai4energy.cn",

  author: {
    name: "Ai4Energy",
    url: "https://www.ai4energy.cn",
  },

  logo: "/logo.svg",

  editLink: false,

  repo: "ai4energy/",

  docsDir: "src",

  locales: {
    "/en/": {
      // navbar
      navbar: enNavbar,

      // sidebar
      sidebar: enSidebar,

      footer: "<div style=\"display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;line-height:1.6;\"><span style=\"display:inline-flex;align-items:center;gap:6px;\"><img src=\"/logo.svg\" alt=\"Ai4Energy\" style=\"height:18px;width:auto;padding:2px 5px;background:#fff;border:1px solid #e2e8f0;border-radius:5px;display:inline-block;margin:0;\">西安交通大学 · 绿色氢电全国重点实验室</span><span style=\"opacity:.45;\">|</span><a href=\"https://beian.miit.gov.cn/\" target=\"_blank\" rel=\"noopener\">陕ICP备19000424号-2</a><span style=\"opacity:.45;\">|</span><a href=\"http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034\" target=\"_blank\" rel=\"noopener\" style=\"display:inline-flex;align-items:center;gap:4px;\"><img src=\"/assets/image/beianicon.png\" alt=\"公网安备\" style=\"height:15px;width:15px;display:inline-block;margin:0;\"><span>陕公网安备 61010302001034号</span></a></div>",

      displayFooter: true,

      metaLocales: {
        editLink: "Edit this page on GitHub",
      },
    },

    /**
     * Chinese locale config
     */
    "/": {
      // navbar
      navbar: zhNavbar,

      // sidebar
      sidebar: zhSidebar,

      footer: "<div style=\"display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;line-height:1.6;\"><span style=\"display:inline-flex;align-items:center;gap:6px;\"><img src=\"/logo.svg\" alt=\"Ai4Energy\" style=\"height:18px;width:auto;padding:2px 5px;background:#fff;border:1px solid #e2e8f0;border-radius:5px;display:inline-block;margin:0;\">西安交通大学 · 绿色氢电全国重点实验室</span><span style=\"opacity:.45;\">|</span><a href=\"https://beian.miit.gov.cn/\" target=\"_blank\" rel=\"noopener\">陕ICP备19000424号-2</a><span style=\"opacity:.45;\">|</span><a href=\"http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034\" target=\"_blank\" rel=\"noopener\" style=\"display:inline-flex;align-items:center;gap:4px;\"><img src=\"/assets/image/beianicon.png\" alt=\"公网安备\" style=\"height:15px;width:15px;display:inline-block;margin:0;\"><span>陕公网安备 61010302001034号</span></a></div>",

      displayFooter: true,

      // page meta
      metaLocales: {
        editLink: "在 GitHub 上编辑此页",
      },
    },
  },

  encrypt: {
    config: {
      "/sponsors/": ["ai4energy"],      
    },
  },

  plugins: {
    // You should generate and use your own comment service
    // comment: {
    //   provider: "Giscus",
    //   repo: "vuepress-theme-hope/giscus-discussions",
    //   repoId: "R_kgDOG_Pt2A",
    //   category: "Announcements",
    //   categoryId: "DIC_kwDOG_Pt2M4COD69",
    // },

    // All features are enabled for demo, only preserve features you need here
    mdEnhance: {
      align: true,
      attrs: true,
      chart: true,
      codetabs: true,
      demo: true,
      echarts: true,
      figure: true,
      flowchart: true,
      gfm: true,
      imgLazyload: true,
      imgSize: true,
      include: true,
      katex: true,
      mark: true,
      mermaid: true,
      playground: {
        presets: ["ts", "vue"],
      },
      presentation: ["highlight", "math", "search", "notes", "zoom"],
      stylize: [
        {
          matcher: "Recommended",
          replacer: ({ tag }) => {
            if (tag === "em")
              return {
                tag: "Badge",
                attrs: { type: "tip" },
                content: "Recommended",
              };
          },
        },
      ],
      sub: true,
      sup: true,
      tabs: true,
      vPre: true,
      vuePlayground: true,
    },

    // uncomment these if you want a pwa
    // pwa: {
    //   favicon: "/favicon.ico",
    //   cacheHTML: true,
    //   cachePic: true,
    //   appendBase: true,
    //   apple: {
    //     icon: "/assets/icon/apple-icon-152.png",
    //     statusBarColor: "black",
    //   },
    //   msTile: {
    //     image: "/assets/icon/ms-icon-144.png",
    //     color: "#ffffff",
    //   },
    //   manifest: {
    //     icons: [
    //       {
    //         src: "/assets/icon/chrome-mask-512.png",
    //         sizes: "512x512",
    //         purpose: "maskable",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-mask-192.png",
    //         sizes: "192x192",
    //         purpose: "maskable",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-512.png",
    //         sizes: "512x512",
    //         type: "image/png",
    //       },
    //       {
    //         src: "/assets/icon/chrome-192.png",
    //         sizes: "192x192",
    //         type: "image/png",
    //       },
    //     ],
    //     shortcuts: [
    //       {
    //         name: "Demo",
    //         short_name: "Demo",
    //         url: "/demo/",
    //         icons: [
    //           {
    //             src: "/assets/icon/guide-maskable.png",
    //             sizes: "192x192",
    //             purpose: "maskable",
    //             type: "image/png",
    //           },
    //         ],
    //       },
    //     ],
    //   },
    // },
  },
});
