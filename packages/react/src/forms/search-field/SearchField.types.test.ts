import { describe, expectTypeOf, it } from "vitest"

import type { SearchFieldProps } from "./SearchField.tsx"

describe("SearchFieldProps 타입", () => {
  it("variant는 default 또는 dropdown만 받는다", () => {
    expectTypeOf<SearchFieldProps["variant"]>().toEqualTypeOf<
      "default" | "dropdown" | undefined
    >()
  })

  it("iconPlacement는 기본 모양에서 start, end, none을 받는다", () => {
    expectTypeOf<{
      iconPlacement: "start" | "end" | "none"
    }>().toExtend<SearchFieldProps>()
    expectTypeOf<{
      variant: "default"
      iconPlacement: "end"
    }>().toExtend<SearchFieldProps>()
  })

  it("돋보기를 양쪽에 두는 값은 받지 않는다", () => {
    expectTypeOf<{ iconPlacement: "both" }>().not.toExtend<SearchFieldProps>()
  })

  it("dropdown은 iconPlacement를 받지 않는다", () => {
    expectTypeOf<{
      variant: "dropdown"
      iconPlacement: "start"
    }>().not.toExtend<SearchFieldProps>()
  })

  it("clearable은 선택적 boolean이다", () => {
    expectTypeOf<SearchFieldProps["clearable"]>().toEqualTypeOf<
      boolean | undefined
    >()
  })

  it("네이티브 input 속성을 받는다", () => {
    expectTypeOf<SearchFieldProps>().toHaveProperty("placeholder")
    expectTypeOf<SearchFieldProps>().toHaveProperty("onChange")
  })
})
