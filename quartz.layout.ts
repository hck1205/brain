import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),

  // ✅ 공통 header에 넣어서 전 페이지 일관 UX
  header: [
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
        // ReaderMode는 콘텐츠 페이지에서만 의미가 커서
        // 공통 header에 넣고 싶으면 DesktopOnly 추천
        { Component: Component.DesktopOnly(Component.ReaderMode()) },
      ],
    }),
  ],

  afterBody: [],

  // ✅ footer는 내 링크로 정리(원하면 제거/수정)
  footer: Component.Footer({
    links: {
      Home: "/",
      GitHub: "https://github.com/<your-account>/<your-repo>",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],

  // ✅ left는 탐색에 집중
  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer()), Component.Explorer()],

  // ✅ right는 읽기 보조(TOC/Backlinks/Graph)
  right: [
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
    Component.DesktopOnly(Component.Graph()),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],

  left: [Component.PageTitle(), Component.MobileOnly(Component.Spacer()), Component.Explorer()],

  // ✅ 리스트 페이지는 우측 패널 비우는 게 보통 더 깔끔
  right: [],
}
