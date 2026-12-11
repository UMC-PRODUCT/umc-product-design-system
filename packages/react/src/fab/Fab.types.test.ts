import type { ComponentProps } from "react"
import { describe, expectTypeOf, it } from "vitest"

import { Fab, type FabProps } from "./Fab.tsx"

describe("FabProps 타입", () => {
  it("라벨이 없으면 아이콘과 접근 가능한 이름을 꼭 받는다", () => {
    expectTypeOf<{
      icon: null
      "aria-label": string
    }>().not.toMatchTypeOf<FabProps>()
    expectTypeOf<{ icon: string }>().not.toMatchTypeOf<FabProps>()
    expectTypeOf<{
      icon: string
      "aria-label": string
    }>().toMatchTypeOf<FabProps>()
  })

  it("weak와 selected는 각자 한 가지 색에서만 받는다", () => {
    expectTypeOf<{
      color: "primary"
      variant: "weak"
      children: string
    }>().toMatchTypeOf<FabProps>()
    expectTypeOf<{
      variant: "weak"
      children: string
    }>().not.toMatchTypeOf<FabProps>()
    expectTypeOf<{
      color: "primary"
      selected: true
      children: string
    }>().not.toMatchTypeOf<FabProps>()
  })

  it("Fab의 props 타입이 FabProps와 같다", () => {
    expectTypeOf<ComponentProps<typeof Fab>>().toEqualTypeOf<FabProps>()
  })
})
