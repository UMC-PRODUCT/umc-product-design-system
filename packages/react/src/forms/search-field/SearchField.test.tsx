import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { SearchField } from "./SearchField.tsx"

describe("SearchField", () => {
  it("input[type=search]를 렌더한다", () => {
    render(<SearchField />)
    expect(screen.getByRole("searchbox")).toBeInTheDocument()
  })

  it("placeholder가 표시된다", () => {
    render(<SearchField placeholder="검색어를 입력하세요" />)
    expect(
      screen.getByPlaceholderText("검색어를 입력하세요"),
    ).toBeInTheDocument()
  })

  it("값이 있을 때 clearable이면 지우기 버튼이 나타난다", () => {
    render(<SearchField value="테스트" onChange={() => {}} clearable />)
    expect(screen.getByLabelText("검색어 지우기")).toBeInTheDocument()
  })

  it("clearable=false이면 지우기 버튼이 없다", () => {
    render(<SearchField value="테스트" onChange={() => {}} clearable={false} />)
    expect(screen.queryByLabelText("검색어 지우기")).not.toBeInTheDocument()
  })

  it("onChange 콜백이 호출된다", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<SearchField onChange={onChange} />)
    await user.type(screen.getByRole("searchbox"), "검색")
    expect(onChange).toHaveBeenCalled()
  })

  it("아이콘을 앞에 두어도 입력과 지우기가 동작한다", async () => {
    const user = userEvent.setup()
    render(<SearchField iconPlacement="start" />)
    const input = screen.getByRole("searchbox")
    await user.type(input, "검색")
    expect(input).toHaveValue("검색")
    await user.click(screen.getByLabelText("검색어 지우기"))
    expect(input).toHaveValue("")
  })

  it.each([
    { iconPlacement: undefined, placements: ["end"] },
    { iconPlacement: "start", placements: ["start"] },
    { iconPlacement: "end", placements: ["end"] },
    { iconPlacement: "none", placements: [] },
  ] as const)(
    "iconPlacement=$iconPlacement이면 돋보기를 $placements 자리에 그린다",
    ({ iconPlacement, placements }) => {
      const { container } = render(
        <SearchField iconPlacement={iconPlacement} />,
      )
      const icons = container.querySelectorAll(".umc-search-field__icon")
      expect(
        Array.from(icons, (icon) => icon.getAttribute("data-placement")),
      ).toEqual(placements)
    },
  )

  it("dropdown은 돋보기를 앞에만 그린다", () => {
    const { container } = render(<SearchField variant="dropdown" />)
    const icons = container.querySelectorAll(".umc-search-field__icon")
    expect(icons).toHaveLength(1)
    expect(icons[0]).toHaveAttribute("data-placement", "start")
  })

  it.each(["start", "end", "none"] as const)(
    "dropdown은 iconPlacement=%s를 무시하고 돋보기를 앞에 그린다",
    (iconPlacement) => {
      const { container } = render(
        <SearchField variant="dropdown" iconPlacement={iconPlacement} />,
      )
      const icons = [...container.querySelectorAll(".umc-search-field__icon")]
      expect(icons.map((icon) => icon.getAttribute("data-placement"))).toEqual([
        "start",
      ])
    },
  )

  it("iconPlacement를 input 속성으로 흘리지 않는다", () => {
    render(<SearchField iconPlacement="start" />)
    const input = screen.getByRole("searchbox")
    expect(input).not.toHaveAttribute("iconplacement")
    expect(input.parentElement).toHaveAttribute("data-icon-placement", "start")
  })

  it("disabled 상태에서는 지우기 버튼이 나타나지 않는다", () => {
    render(<SearchField value="테스트" disabled clearable />)
    expect(screen.queryByLabelText("검색어 지우기")).not.toBeInTheDocument()
  })
})
