import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AddIcon } from "@umc-product/icons"
import { createRef } from "react"
import { describe, expect, it, vi } from "vitest"

import { Fab } from "./Fab.tsx"

describe("Fab", () => {
  it("라벨을 이름으로 가진 버튼을 흰색, 채움, md로 그린다", () => {
    render(<Fab>질문 추가</Fab>)
    const button = screen.getByRole("button", { name: "질문 추가" })
    expect(button).toHaveAttribute("type", "button")
    expect(button).toHaveAttribute("data-color", "white")
    expect(button).toHaveAttribute("data-variant", "fill")
    expect(button).toHaveAttribute("data-size", "md")
    expect(button).not.toHaveAttribute("data-icon-only")
    expect(button).not.toHaveAttribute("aria-pressed")
  })

  it("앞 아이콘은 숨기고 data-leading-icon을 단다", () => {
    render(<Fab icon={<AddIcon />}>질문 추가</Fab>)
    const button = screen.getByRole("button", { name: "질문 추가" })
    expect(button).toHaveAttribute("data-leading-icon")
    expect(button.querySelector(".umc-fab__icon")).toHaveAttribute(
      "aria-hidden",
      "true",
    )
  })

  it("라벨이 없으면 아이콘만 그리고 aria-label을 이름으로 쓴다", () => {
    render(<Fab icon={<AddIcon />} aria-label="질문 추가" />)
    const button = screen.getByRole("button", { name: "질문 추가" })
    expect(button).toHaveAttribute("data-icon-only")
    expect(button).not.toHaveAttribute("data-leading-icon")
  })

  it("color, variant, size를 data 속성으로 넘긴다", () => {
    render(
      <Fab color="primary" variant="weak" size="lg">
        질문 추가
      </Fab>,
    )
    const button = screen.getByRole("button")
    expect(button).toHaveAttribute("data-color", "primary")
    expect(button).toHaveAttribute("data-variant", "weak")
    expect(button).toHaveAttribute("data-size", "lg")
  })

  it("selected를 aria-pressed로 알린다", () => {
    render(<Fab selected>필터</Fab>)
    expect(screen.getByRole("button", { name: "필터" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("expanded이면 닫기 아이콘만 보이고 라벨은 이름으로 남긴다", () => {
    render(
      <Fab icon={<AddIcon />} expanded>
        질문 추가
      </Fab>,
    )
    const button = screen.getByRole("button", { name: "질문 추가" })
    expect(button).toHaveAttribute("aria-expanded", "true")
    expect(button).toHaveAttribute("data-expanded")
    expect(button).toHaveAttribute("data-icon-only")
    expect(button.querySelectorAll(".umc-fab__icon")).toHaveLength(1)
    expect(button.querySelector(".umc-fab__label")).toBeNull()
    expect(button.querySelector(".umc-visually-hidden")).toHaveTextContent(
      "질문 추가",
    )
  })

  it("expanded={false}이면 aria-expanded를 false로 알리고 라벨을 보인다", () => {
    render(<Fab expanded={false}>질문 추가</Fab>)
    const button = screen.getByRole("button")
    expect(button).toHaveAttribute("aria-expanded", "false")
    expect(button.querySelector(".umc-fab__label")).toHaveTextContent(
      "질문 추가",
    )
  })

  it("누르면 onClick을 부르고, disabled이면 부르지 않는다", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { rerender } = render(<Fab onClick={onClick}>질문 추가</Fab>)
    await user.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledTimes(1)

    rerender(
      <Fab onClick={onClick} disabled>
        질문 추가
      </Fab>,
    )
    await user.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("className과 ref를 버튼에 붙인다", () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Fab ref={ref} className="fixed">
        질문 추가
      </Fab>,
    )
    const button = screen.getByRole("button")
    expect(button).toHaveClass("umc-fab", "fixed")
    expect(ref.current).toBe(button)
  })

  it("expanded와 selected가 없으면 직접 넘긴 aria-expanded, aria-pressed를 지킨다", () => {
    render(
      <Fab aria-expanded aria-controls="actions" aria-pressed="mixed">
        작업
      </Fab>,
    )
    const button = screen.getByRole("button", { name: "작업" })
    expect(button).toHaveAttribute("aria-expanded", "true")
    expect(button).toHaveAttribute("aria-pressed", "mixed")
    expect(button).toHaveAttribute("aria-controls", "actions")
  })

  it("expanded={false}는 직접 넘긴 aria-expanded보다 앞선다", () => {
    render(
      <Fab expanded={false} aria-expanded>
        작업
      </Fab>,
    )
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false")
  })

  it("icon이 null, false, 빈 문자열이면 아이콘 칸을 만들지 않는다", () => {
    render(
      <>
        <Fab icon={null}>저장</Fab>
        <Fab icon={false}>공유</Fab>
        <Fab icon="">복제</Fab>
      </>,
    )
    for (const name of ["저장", "공유", "복제"]) {
      const button = screen.getByRole("button", { name })
      expect(button).not.toHaveAttribute("data-leading-icon")
      expect(button.querySelector(".umc-fab__icon")).toBeNull()
    }
  })
})
