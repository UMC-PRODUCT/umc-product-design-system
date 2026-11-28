import { describe, expect, it } from "vitest"

import snapshot from "../../../data/figma-variants.json"
import { variantLabels } from "./variant-labels.ts"

const RAW_DESIGN_LABEL_PATTERN =
  /피그마|figma|Property \d|이거|Variant\d|Rectangle \d|Ellipse \d|^\*|^\.|primiti?ve|Meue|Waring|\d층/i

const displayedLabelsOf = (key: string) => {
  const set = snapshot.sets[key as keyof typeof snapshot.sets]
  const labels = variantLabels(key)
  return [
    labels.setName(set.name),
    ...Object.entries(set.axes).flatMap(([axis, values]) => [
      labels.axis(axis),
      ...values.map((value) => labels.value(axis, value)),
    ]),
  ]
}

describe("variantLabels", () => {
  it("변형 표에 원본 작업 이름이나 메모를 드러내지 않는다", () => {
    const leaked = Object.keys(snapshot.sets).flatMap((key) =>
      displayedLabelsOf(key)
        .filter((label) => RAW_DESIGN_LABEL_PATTERN.test(label))
        .map((label) => `${key}: ${label}`),
    )

    expect(leaked).toEqual([])
  })

  it("세트 이름의 primitive 접두와 빗금 주위 공백을 걷어 낸다", () => {
    const labels = variantLabels("text-field-label")

    expect(labels.setName(".primitive/ Text Field/ Label")).toBe(
      "Text Field/Label",
    )
  })

  it("대응표에 없는 축과 값은 그대로 보여 준다", () => {
    const labels = variantLabels("button")

    expect(labels.axis("Size")).toBe("Size")
    expect(labels.value("Size", "Lg")).toBe("Lg")
  })
})
