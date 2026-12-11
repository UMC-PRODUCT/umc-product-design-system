import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Button,
  FloatingBanner,
  type FloatingBannerProps,
} from "@umc-product/react"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import { hiddenControl, textControl } from "../../arg-types.tsx"
import { componentParameters } from "../../docs-links.ts"

const ACTION_STYLES = ["primary", "secondary", "tertiary"] as const

const meta = {
  title: "오버레이와 피드백/FloatingBanner",
  id: "floating-banner",
  component: FloatingBanner,
  parameters: {
    ...componentParameters(
      "FloatingBanner",
      "페이지 위에 떠서 화면을 설명하거나 다음 행동을 권하는 배너입니다. 뒤 화면을 막지 않아 배너를 닫고 하던 일을 이어 갑니다.",
    ),
    layout: "padded",
  },
  argTypes: {
    children: hiddenControl,
    headerAction: hiddenControl,
    title: textControl,
    description: textControl,
    confirmLabel: textControl,
    cancelLabel: textControl,
    actionStyle: { control: { type: "inline-radio" }, options: ACTION_STYLES },
  },
  args: {
    open: true,
    actionStyle: "primary",
    title: "권한 변경이 필요하신가요?",
    description: "상단 사이드바에서 권한 전환을 할 수 있어요",
    confirmLabel: "확인",
    cancelLabel: "다음에 할게요",
    onConfirm: fn(),
    onCancel: fn(),
    onOpenChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<FloatingBannerProps>()
    if (!args.open) {
      return <Button onClick={() => updateArgs({ open: true })}>열기</Button>
    }
    return (
      <FloatingBanner
        {...args}
        onOpenChange={(open) => {
          args.onOpenChange?.(open)
          updateArgs({ open })
        }}
      />
    )
  },
} satisfies Meta<typeof FloatingBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
