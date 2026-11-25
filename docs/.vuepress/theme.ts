import plumeTheme from "vuepress-theme-plume";
import { Theme } from "vuepress";
import type { ThemeSidebarItem } from "vuepress-theme-plume";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { myBulletin, myBulletinEn } from "./bulletin";
import {
  zhSidebar, enSidebar,
  zhBackendSidebar, zhPluginSidebar, zhFrontendSidebar, zhAiSidebar,
  enBackendSidebar, enPluginSidebar, enFrontendSidebar, enAiSidebar,
} from "./sidebar";
import { zhNavbar, enNavbar } from "./navbar";

const CODE_INCLUDE_RE = /@\[code(?:\s+([^\]]+))?\]\(([^)]+)\)/g;

/**
 * llms.txt 生成时展开 `@[code](相对路径)` 引用
 *
 * 这样 `docs/code` 下的文件可以同时作为网站内容与 llms.txt 的唯一来源
 */
const resolveCodeIncludes = (markdown: string, page: any): string => {
  if (!page?.filePath) return markdown;
  return markdown.replace(CODE_INCLUDE_RE, (_match, _lang, importPath) => {
    const target = resolve(dirname(page.filePath), importPath);
    if (!existsSync(target)) return "";
    return readFileSync(target, "utf-8").replace(/\n$/, "");
  });
};

/**
 * 博客集合
 *
 * 博客文章在源码中已携带 permalink / createTime，禁止主题自动改写
 */
const postCollection = (title: string) => ({
  type: "post" as const,
  dir: "blog",
  title,
  // Only files under blog/; do not broaden include to the whole docs tree.
  include: ["*.md"],
  // 不分页，博客列表一页展示全部文章
  pagination: false,
  // 相关文章推荐：只在博客集合内开启，文档页不显示该区块
  relatedPosts: {
    limit: 4,
    minScore: 0.02,
    recency: 0,
    diversity: 0.3,
    scope: "collection" as const,
    showExcerpt: true,
    excerptLength: 80,
    seriesBoost: 1.2,
  },
  // Blog posts already carry permalink/createTime in source.
  autoFrontmatter: {
    title: true,
    permalink: false,
    createTime: false,
  },
});

/**
 * 文档集合
 *
 * 注册为 `doc` 集合后可以：
 * - 参与相关文章推荐（relatedPosts 需要页面归属某个集合）
 * - 纳入 RSS / Atom / JSON Feed 订阅
 * - 页面标题自动追加所属集合名（如「模型 | 后端」）
 * - llms.txt 依据集合侧边栏生成文档目录
 */
const docCollections = (titles: {
  backend: string;
  plugin: string;
  frontend: string;
  ai: string;
}, sidebars: {
  backend: ThemeSidebarItem[];
  plugin: ThemeSidebarItem[];
  frontend: ThemeSidebarItem[];
  ai: ThemeSidebarItem[];
}) => [
  { type: "doc" as const, dir: "backend", title: titles.backend, sidebar: sidebars.backend },
  { type: "doc" as const, dir: "plugin", title: titles.plugin, sidebar: sidebars.plugin },
  { type: "doc" as const, dir: "frontend", title: titles.frontend, sidebar: sidebars.frontend },
  { type: "doc" as const, dir: "ai", title: titles.ai, sidebar: sidebars.ai },
];

/**
 * 系列 / 专栏
 *
 * 跨集合的内容分组，不改变 URL 与路由，
 * 只在正文头部/尾部给出「本文收录于《X》· 第 n / 共 m 篇」与「下一篇」提示。
 */
const seriesItems = {
  zh: {
    "core-arch": {
      title: "三层架构实战链路",
      description:
        "沿着模型 → Schema → 路由 → Service → CRUD → 分页 → 接口响应，完整走一遍 fba 的三层架构开发流程",
      order: "order" as const,
    },
    "plugin-dev": {
      title: "插件开发三部曲",
      description:
        "从插件前言、插件开发到插件分享，系统了解 fba 插件系统的完整工作流",
      order: "order" as const,
    },
  },
  en: {
    "core-arch": {
      title: "Three-Layer Architecture Walkthrough",
      description:
        "A complete walk through the fba three-layer workflow: Model → Schema → Router → Service → CRUD → Pagination → Response",
      order: "order" as const,
    },
    "plugin-dev": {
      title: "Plugin Development in Three Steps",
      description:
        "From plugin basics and plugin development to plugin sharing — the complete fba plugin workflow",
      order: "order" as const,
    },
  },
};

export const createTheme = (hostname: string): Theme => plumeTheme({
  hostname,
  logo: "https://wu-clan.github.io/picx-images-hosting/logo/fba.png",
  docsRepo:
    "https://github.com/fastapi-practices/fastapi_best_architecture_docs",
  docsBranch: "master",
  docsDir: "docs",
  social: [
    {
      icon: "github",
      link: "https://github.com/fastapi-practices/fastapi-best-architecture",
    },
  ],
  navbarSocialInclude: ["github"],

  // 展示「最后更新于」「贡献者」「变更历史」
  lastUpdated: {
    formatOptions: { dateStyle: "medium", timeStyle: "short" },
  },
  contributors: true,
  changelog: true,

  // 阅读偏好：正文宽度 / 护眼背景 / 品牌色 / 阅读辅助线 / 专注模式 / 继续阅读
  readerPreferences: true,

  // 内链悬浮预览：展示目标页标题、摘要、标签与更新时间
  linkPreview: {
    showHeadings: true,
    excerptLength: 120,
    maxWidth: 360,
  },

  // 相关文章推荐只在博客集合开启（见 postCollection），
  // 文档页不展示「相关文章」区块

  // RSS / Atom / JSON Feed 订阅
  feed: {
    perCollection: true,
    perSeries: true,
    includeDocCollections: true,
    formats: ["rss", "atom", "json"],
    content: "excerpt",
    limit: 50,
  },

  // 系列 / 专栏（各语言单独配置标题与描述）
  series: {
    index: true,
  },

  //watermark: true,
  markdown: {
    chat: true,
    mermaid: true,
    collapse: true,
    // 代码树：用于展示项目目录结构
    codeTree: true,
    // table 增强：合并单元格、行列高亮
    table: true,
    // 时间线：用于版本演进与迁移说明
    timeline: true,
    // 字段容器：用于 API 参数说明
    field: true,
    // 二维码：用于加群、扫码等场景
    qrcode: true,
    // 缩写词 / 内容注释
    abbr: true,
    annotation: true,
    // 构建时自动补齐图片宽高，避免 CLS
    imageSize: true,
  },
  codeHighlighter: {
    themes: {
      dark: "one-dark-pro",
      light: "one-light",
    },
  },
  comment: {
    provider: "Giscus",
    comment: true,
    repo: "fastapi-practices/fastapi_best_architecture_docs",
    repoId: "R_kgDOMv5sMQ",
    category: "Comment",
    categoryId: "DIC_kwDOMv5sMc4CmLp9",
    lazyLoading: true,
  },
  // Global: never auto-write permalink/createTime into ordinary docs.
  autoFrontmatter: {
    title: true,
    permalink: false,
    createTime: false,
  },
  // 使用自定义 Footer 组件，关闭主题默认页脚
  footer: false,
  // 目录展示到 4 级标题
  outline: [2, 4],
  llmstxt: {
    // 中英文分别生成 llms.txt / llms-full.txt
    locale: "all",
    transformMarkdown: resolveCodeIncludes,
    llmsTxtTemplateGetter: {
      details: (_pages: any, state: any) =>
        state?.currentLocale?.startsWith("/en")
          ? "\n\nThis file lists every section of the fba documentation, so large language models can fetch the content they need."
          : "本文件汇总 fba 官方文档的全部分节入口，便于大语言模型按需抓取正文。",
    },
  },
  locales: {
    "/": {
      selectLanguageName: "简体中文",
      selectLanguageText: "选择语言",
      selectLanguageAriaLabel: "选择语言",
      editLinkText: "编辑此页面",
      collections: [
        postCollection("博客"),
        ...docCollections({
          backend: "后端",
          plugin: "插件",
          frontend: "前端",
          ai: "AI 赋能",
        }, {
          backend: zhBackendSidebar,
          plugin: zhPluginSidebar,
          frontend: zhFrontendSidebar,
          ai: zhAiSidebar,
        }),
      ],
      profile: {
        name: "wu-clan",
        description: "An open-source enthusiast, creator and contributor",
        avatar: "https://wu-clan.github.io/picx-images-hosting/avatar.gif",
        location: "郑州，河南",
        organization: "FastAPI Practices",
        circle: true,
        layout: "right",
      },
      bulletin: myBulletin,
      sidebar: zhSidebar,
      sidebarScrollbar: false,
      navbar: zhNavbar,
      series: {
        index: true,
        items: seriesItems.zh,
      },
    },
    "/en/": {
      selectLanguageName: "English",
      selectLanguageText: "Languages",
      selectLanguageAriaLabel: "Select language",
      editLinkText: "Edit this page",
      collections: [
        postCollection("Blog"),
        ...docCollections({
          backend: "Backend",
          plugin: "Plugins",
          frontend: "Frontend",
          ai: "AI",
        }, {
          backend: enBackendSidebar,
          plugin: enPluginSidebar,
          frontend: enFrontendSidebar,
          ai: enAiSidebar,
        }),
      ],
      profile: {
        name: "wu-clan",
        description: "An open-source enthusiast, creator and contributor",
        avatar: "https://wu-clan.github.io/picx-images-hosting/avatar.gif",
        location: "Zhengzhou, Henan",
        organization: "FastAPI Practices",
        circle: true,
        layout: "right",
      },
      bulletin: myBulletinEn,
      sidebar: enSidebar,
      sidebarScrollbar: false,
      navbar: enNavbar,
      series: {
        index: true,
        items: seriesItems.en,
      },
    },
  },
});

export const myTheme: Theme = createTheme("https://docs.fba.wu-clan.cc");
