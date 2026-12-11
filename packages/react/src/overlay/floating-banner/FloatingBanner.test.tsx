import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { FloatingBanner } from "./FloatingBanner.tsx"

const bannerOf = () => document.querySelector(".umc-floating-banner")

describe("FloatingBanner", () => {
  it("제목을 이름으로, 설명을 설명으로 읽는 모달 아닌 dialog를 그린다", () => {
    render(
      <FloatingBanner
        title="권한 변경이 필요하신가요?"
        description="상단 사이드바에서 권한을 바꿀 수 있어요"
        confirmLabel="확인"
      />,
    )
    const banner = screen.getByRole("dialog", {
      name: "권한 변경이 필요하신가요?",
    })
    expect(banner).toHaveAccessibleDescription(
      "상단 사이드바에서 권한을 바꿀 수 있어요",
    )
    expect(banner).not.toHaveAttribute("aria-modal")
  })

  it("기본은 열려 있고 primary 버튼 배치다", () => {
    render(<FloatingBanner title="제목" confirmLabel="확인" />)
    expect(bannerOf()).toHaveAttribute("data-action-style", "primary")
  })

  it("defaultOpen이 false면 그리지 않는다", () => {
    render(
      <FloatingBanner defaultOpen={false} title="제목" confirmLabel="확인" />,
    )
    expect(bannerOf()).toBeNull()
  })

  it("닫기 버튼을 누르면 닫고 onOpenChange(false)를 부른다", async () => {
    const onOpenChange = vi.fn()
    render(
      <FloatingBanner
        title="제목"
        confirmLabel="확인"
        onOpenChange={onOpenChange}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "닫기" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(bannerOf()).toBeNull()
  })

  it("open을 넘기면 앱이 연 상태를 쥔다", async () => {
    const onOpenChange = vi.fn()
    render(
      <FloatingBanner
        open
        title="제목"
        confirmLabel="확인"
        onOpenChange={onOpenChange}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "확인" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(bannerOf()).not.toBeNull()
  })

  it("확인과 취소는 핸들러를 부르고 배너를 닫는다", async () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    const { rerender } = render(
      <FloatingBanner
        key="confirm"
        title="제목"
        confirmLabel="확인"
        cancelLabel="취소"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "확인" }))
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(bannerOf()).toBeNull()

    rerender(
      <FloatingBanner
        key="cancel"
        title="제목"
        confirmLabel="확인"
        cancelLabel="취소"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "취소" }))
    expect(onCancel).toHaveBeenCalledOnce()
    expect(bannerOf()).toBeNull()
  })

  it("primary는 확인, 취소 순서의 md 버튼이다", () => {
    render(
      <FloatingBanner title="제목" confirmLabel="확인" cancelLabel="취소" />,
    )
    const actions = document.querySelectorAll(
      ".umc-floating-banner__actions .umc-button",
    )
    expect([...actions].map((button) => button.textContent)).toEqual([
      "확인",
      "취소",
    ])
    expect(actions[0]).toHaveAttribute("data-size", "md")
  })

  it("secondary는 취소, 확인 순서의 xs 버튼이다", () => {
    render(
      <FloatingBanner
        actionStyle="secondary"
        title="제목"
        confirmLabel="확인"
        cancelLabel="취소"
      />,
    )
    const actions = document.querySelectorAll(
      ".umc-floating-banner__actions .umc-button",
    )
    expect([...actions].map((button) => button.textContent)).toEqual([
      "취소",
      "확인",
    ])
    expect(actions[1]).toHaveAttribute("data-size", "xs")
  })

  it("tertiary는 텍스트 버튼 하나다", () => {
    render(
      <FloatingBanner
        actionStyle="tertiary"
        title="제목"
        confirmLabel="확인"
      />,
    )
    expect(
      document.querySelector(".umc-floating-banner__actions .umc-text-button"),
    ).toHaveTextContent("확인")
  })

  it("headerAction으로 닫기 버튼을 바꾸거나 null로 뺀다", () => {
    const { rerender } = render(
      <FloatingBanner
        title="제목"
        confirmLabel="확인"
        headerAction={<button type="button">크게 보기</button>}
      />,
    )
    expect(screen.getByRole("button", { name: "크게 보기" })).toBeVisible()
    expect(screen.queryByRole("button", { name: "닫기" })).toBeNull()

    rerender(
      <FloatingBanner title="제목" confirmLabel="확인" headerAction={null} />,
    )
    expect(screen.queryByRole("button", { name: "크게 보기" })).toBeNull()
    expect(screen.queryByRole("button", { name: "닫기" })).toBeNull()
  })

  it("children을 슬롯에 그리고 closeLabel로 닫기 이름을 바꾼다", () => {
    render(
      <FloatingBanner title="제목" confirmLabel="확인" closeLabel="배너 닫기">
        <p>슬롯 내용</p>
      </FloatingBanner>,
    )
    expect(screen.getByText("슬롯 내용").parentElement).toHaveClass(
      "umc-floating-banner__content",
    )
    expect(screen.getByRole("button", { name: "배너 닫기" })).toBeVisible()
  })
})
