import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Menu } from "./Menu.tsx"

const baseItems = [
  { label: "수정", onClick: vi.fn() },
  { label: "복사", onClick: vi.fn() },
  { label: "삭제", onClick: vi.fn() },
  { label: "비활성", disabled: true, onClick: vi.fn() },
]

describe("Menu", () => {
  it("trigger를 클릭하면 메뉴가 열린다", async () => {
    const user = userEvent.setup()
    render(<Menu trigger={<button>메뉴 열기</button>} items={baseItems} />)
    await user.click(screen.getByText("메뉴 열기"))
    await waitFor(() => expect(screen.getByText("수정")).toBeInTheDocument())
  })

  it("항목 클릭 시 onClick이 호출된다", async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        items={[{ label: "수정", onClick }]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    await waitFor(() => screen.getByText("수정"))
    await user.click(screen.getByText("수정"))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("항목에 Dropdown/Item 크기를 data-size로 단다", async () => {
    const user = userEvent.setup()
    render(<Menu trigger={<button>메뉴</button>} items={baseItems} size="xs" />)
    await user.click(screen.getByText("메뉴"))
    await waitFor(() => screen.getByText("삭제"))
    expect(screen.getByRole("menuitem", { name: "삭제" })).toHaveAttribute(
      "data-size",
      "xs",
    )
  })

  it("목록에도 크기를 data-size로 달아 최소 폭을 고른다", async () => {
    const user = userEvent.setup()
    render(<Menu trigger={<button>메뉴</button>} items={baseItems} size="md" />)
    await user.click(screen.getByText("메뉴"))
    await waitFor(() => screen.getByText("삭제"))
    expect(screen.getByRole("menu")).toHaveAttribute("data-size", "md")
  })

  it("title을 넘기면 항목 묶음의 이름으로 읽힌다", async () => {
    const user = userEvent.setup()
    render(
      <Menu trigger={<button>메뉴</button>} items={baseItems} title="정렬" />,
    )
    await user.click(screen.getByText("메뉴"))
    const group = await screen.findByRole("group", { name: "정렬" })
    expect(group).toContainElement(
      screen.getByRole("menuitem", { name: "수정" }),
    )
  })

  it("title이 없으면 항목 묶음을 만들지 않는다", async () => {
    const user = userEvent.setup()
    render(<Menu trigger={<button>메뉴</button>} items={baseItems} />)
    await user.click(screen.getByText("메뉴"))
    await waitFor(() => screen.getByText("수정"))
    expect(screen.queryByRole("group")).not.toBeInTheDocument()
  })

  it("align을 넘기지 않으면 목록을 트리거 왼쪽 끝에 맞춘다", async () => {
    const user = userEvent.setup()
    render(<Menu trigger={<button>메뉴</button>} items={baseItems} />)
    await user.click(screen.getByText("메뉴"))
    const menu = await screen.findByRole("menu")
    expect(menu.closest(".umc-dropdown-list__positioner")).toHaveAttribute(
      "data-align",
      "start",
    )
  })

  it("align이 end면 목록을 트리거 오른쪽 끝에 맞춘다", async () => {
    const user = userEvent.setup()
    render(
      <Menu trigger={<button>메뉴</button>} items={baseItems} align="end" />,
    )
    await user.click(screen.getByText("메뉴"))
    const menu = await screen.findByRole("menu")
    expect(menu.closest(".umc-dropdown-list__positioner")).toHaveAttribute(
      "data-align",
      "end",
    )
  })

  it("disabled 항목은 onClick이 호출되지 않는다", async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        items={[{ label: "비활성", disabled: true, onClick }]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    await waitFor(() => screen.getByText("비활성"))
    await user.click(screen.getByText("비활성"))
    expect(onClick).not.toHaveBeenCalled()
  })

  it("caption을 넘기면 기본 배치에서 레이블 아래에 둔다", async () => {
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        items={[{ label: "내보내기", caption: "CSV 파일" }]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    const item = await screen.findByRole("menuitem", { name: /내보내기/ })
    expect(item).toHaveAttribute("data-layout", "default")
    expect(item.firstElementChild?.lastElementChild).toHaveClass(
      "umc-dropdown-item__caption",
    )
  })

  it("layout이 inline이면 캡션을 레이블과 같은 줄 끝에 둔다", async () => {
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        size="xs"
        layout="inline"
        items={[{ label: "11기", caption: "2026" }]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    const item = await screen.findByRole("menuitem", { name: /11기/ })
    expect(item).toHaveAttribute("data-layout", "inline")
    const [label, caption] = Array.from(item.children)
    expect(label).toHaveTextContent("11기")
    expect(caption).toHaveClass("umc-dropdown-item__caption")
    expect(caption).toHaveTextContent("2026")
  })

  it("leadingIcon은 Sm, Md 항목 앞에 장식 아이콘으로 그린다", async () => {
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        size="md"
        items={[
          { label: "저장", leadingIcon: <svg data-testid="icon" /> },
          { label: "공유" },
        ]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    const icon = await screen.findByTestId("icon")
    const item = screen.getByRole("menuitem", { name: "저장" })
    expect(icon.parentElement).toHaveClass("umc-dropdown-item__leading-icon")
    expect(icon.parentElement).toHaveAttribute("aria-hidden", "true")
    expect(item).toHaveAttribute("data-leading-icon", "")
    expect(screen.getByRole("menuitem", { name: "공유" })).not.toHaveAttribute(
      "data-leading-icon",
    )
  })

  it("Xs 항목은 leadingIcon을 그리지 않는다", async () => {
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        size="xs"
        items={[{ label: "저장", leadingIcon: <svg data-testid="icon" /> }]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    await screen.findByRole("menuitem", { name: "저장" })
    expect(screen.queryByTestId("icon")).toBeNull()
  })

  it("leadingIcon이 null, false, 빈 문자열이면 아이콘 칸을 만들지 않는다", async () => {
    const user = userEvent.setup()
    render(
      <Menu
        trigger={<button>메뉴</button>}
        size="md"
        items={[
          { label: "저장", leadingIcon: null },
          { label: "공유", leadingIcon: false },
          { label: "복제", leadingIcon: "" },
        ]}
      />,
    )
    await user.click(screen.getByText("메뉴"))
    for (const name of ["저장", "공유", "복제"]) {
      const item = await screen.findByRole("menuitem", { name })
      expect(item).not.toHaveAttribute("data-leading-icon")
      expect(item.querySelector(".umc-dropdown-item__leading-icon")).toBeNull()
    }
  })
})
