import { describe, expectTypeOf, it } from "vitest"

import type {
  FloatingBannerActionStyle,
  FloatingBannerProps,
} from "./FloatingBanner.tsx"

describe("FloatingBannerProps", () => {
  it("actionStyle은 primary, secondary, tertiary 세 가지다", () => {
    expectTypeOf<FloatingBannerActionStyle>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary"
    >()
  })

  it("title과 confirmLabel은 꼭 넘긴다", () => {
    expectTypeOf<{ title: string }>().not.toMatchTypeOf<FloatingBannerProps>()
    expectTypeOf<{
      title: string
      confirmLabel: string
    }>().toMatchTypeOf<FloatingBannerProps>()
  })

  it("tertiary는 취소 버튼을 받지 않는다", () => {
    expectTypeOf<{
      actionStyle: "tertiary"
      title: string
      confirmLabel: string
      cancelLabel: string
    }>().not.toMatchTypeOf<FloatingBannerProps>()
    expectTypeOf<{
      actionStyle: "secondary"
      title: string
      confirmLabel: string
      cancelLabel: string
    }>().toMatchTypeOf<FloatingBannerProps>()
  })
})
