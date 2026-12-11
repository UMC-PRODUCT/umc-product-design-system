import type { Meta, StoryObj } from "@storybook/react-vite"
import { Fab } from "@umc-product/react"
import { fn } from "storybook/test"

import { iconArgType } from "../../arg-types.tsx"
import { componentParameters } from "../../docs-links.ts"

const meta = {
  title: "액션/Fab",
  id: "fab",
  component: Fab,
  parameters: componentParameters(
    "Fab",
    "화면 위에 떠 있는 라벨 버튼입니다. 흰색과 브랜드색, md와 lg 크기를 고릅니다.",
  ),
  argTypes: {
    icon: iconArgType,
    color: { control: "inline-radio", options: ["white", "primary"] },
    variant: { control: "inline-radio", options: ["fill", "weak"] },
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
  args: {
    icon: "더하기",
    children: "글쓰기",
    size: "md",
    disabled: false,
    onClick: fn(),
  },
} satisfies Meta<typeof Fab>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Primary: Story = {
  args: { color: "primary", variant: "fill" },
}

export const Selected: Story = {
  args: { selected: true },
}

export const Expanded: Story = {
  args: { expanded: true },
}
