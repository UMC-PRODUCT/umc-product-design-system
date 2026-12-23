import { describe, expectTypeOf, it } from "vitest"

import type { SearchFieldProps } from "./SearchField.tsx"

interface ExtendedSearchFieldProps extends SearchFieldProps {
  hint: string
}

describe("SearchFieldProps 타입", () => {
  it("variant는 default 또는 dropdown만 받는다", () => {
    expectTypeOf<SearchFieldProps["variant"]>().toEqualTypeOf<
      "default" | "dropdown" | undefined
    >()
  })

  it("iconPlacement는 start, end, none만 받는다", () => {
    expectTypeOf<SearchFieldProps["iconPlacement"]>().toEqualTypeOf<
      "start" | "end" | "none" | undefined
    >()
  })

  it("interface로 확장할 수 있다", () => {
    expectTypeOf<ExtendedSearchFieldProps>().toExtend<SearchFieldProps>()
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
