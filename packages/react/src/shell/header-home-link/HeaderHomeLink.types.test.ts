import { describe, expectTypeOf, it } from "vitest"

import { type HeaderHomeLinkProps } from "./HeaderHomeLink.tsx"

describe("HeaderHomeLinkProps", () => {
  it("operation, activity, recruiting은 generation이 있어야 한다", () => {
    expectTypeOf<{
      context: "operation"
    }>().not.toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{
      context: "recruiting"
    }>().not.toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{
      context: "recruiting"
      generation: number
    }>().toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{
      context: "activity"
    }>().not.toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{
      context: "activity"
      generation: number
    }>().toMatchTypeOf<HeaderHomeLinkProps>()
  })

  it("main과 product-tech는 generation을 받지 않는다", () => {
    expectTypeOf<{
      context: "product-tech"
      generation: number
    }>().not.toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{
      generation: number
    }>().not.toMatchTypeOf<HeaderHomeLinkProps>()
    expectTypeOf<{ context: "main" }>().toMatchTypeOf<HeaderHomeLinkProps>()
  })
})
