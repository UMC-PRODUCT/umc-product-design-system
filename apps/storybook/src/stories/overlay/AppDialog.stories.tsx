import type { Meta, StoryObj } from "@storybook/react-vite"
import { WarningTriangleIcon } from "@umc-product/icons"
import { AppDialog, Button, type AppDialogProps } from "@umc-product/react"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import { hiddenControl, textControl } from "../../arg-types.tsx"
import { componentParameters } from "../../docs-links.ts"

const APP_DIALOG_COLORS: NonNullable<AppDialogProps["color"]>[] = [
  "brand",
  "neutral",
  "error",
]

const meta = {
  title: "오버레이와 피드백/AppDialog",
  id: "app-dialog",
  component: AppDialog,
  parameters: componentParameters(
    "AppDialog",
    "모바일 앱 화면에서 쓰는 다이얼로그입니다. 웹 화면은 Dialog를 씁니다.",
  ),
  argTypes: {
    trigger: hiddenControl,
    icon: hiddenControl,
    children: hiddenControl,
    color: { control: { type: "inline-radio" }, options: APP_DIALOG_COLORS },
    title: textControl,
    description: textControl,
    confirmLabel: textControl,
    cancelLabel: textControl,
  },
  args: {
    open: true,
    color: "brand",
    title: "정말 삭제할까요?",
    description: "삭제한 데이터는 복구할 수 없습니다.",
    confirmLabel: "삭제",
    cancelLabel: "취소",
    onConfirm: fn(),
    onCancel: fn(),
    onOpenChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<AppDialogProps>()
    return (
      <AppDialog
        {...args}
        trigger={<Button>열기</Button>}
        onOpenChange={(open) => {
          args.onOpenChange?.(open)
          updateArgs({ open })
        }}
      />
    )
  },
} satisfies Meta<typeof AppDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    docs: { story: { inline: false, height: "420px" } },
    pseudo: { rootSelector: "body" },
  },
}

export const ErrorWithIcon: Story = {
  args: {
    color: "error",
    icon: <WarningTriangleIcon weight="fill" />,
    title: "공지를 삭제할까요?",
    description: "삭제한 공지는 복구할 수 없습니다.",
  },
  parameters: {
    docs: { story: { inline: false, height: "420px" } },
    pseudo: { rootSelector: "body" },
  },
}

export const ConfirmOnly: Story = {
  args: {
    title: "저장되었습니다.",
    description: "변경 사항이 저장되었습니다.",
    confirmLabel: "확인",
  },
  argTypes: {
    cancelLabel: hiddenControl,
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs<typeof args>()
    return (
      <AppDialog
        {...args}
        cancelLabel={undefined}
        trigger={<Button>열기</Button>}
        onOpenChange={(open) => {
          args.onOpenChange?.(open)
          updateArgs({ open })
        }}
      />
    )
  },
  parameters: {
    docs: { story: { inline: false, height: "420px" } },
    pseudo: { rootSelector: "body" },
  },
}
