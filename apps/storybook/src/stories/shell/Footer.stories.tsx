import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Footer,
  UMC_FOOTER_COLUMNS,
  UMC_FOOTER_SOCIAL_LINKS,
  type FooterProps,
} from "@umc-product/react"

import { hiddenControl, textControl } from "../../arg-types.tsx"
import { componentParameters } from "../../docs-links.ts"

const meta = {
  title: "앱 셸/Footer",
  id: "footer",
  component: Footer,
  parameters: {
    ...componentParameters("Footer"),
    layout: "fullscreen",
  },
  argTypes: {
    variant: { control: "inline-radio" },
    mode: { control: "inline-radio" },
    title: textControl,
    copyright: textControl,
    columns: hiddenControl,
    socialLinks: hiddenControl,
  },
  args: {
    variant: "default",
    mode: "light",
    columns: UMC_FOOTER_COLUMNS,
    socialLinks: UMC_FOOTER_SOCIAL_LINKS,
  },
} satisfies Meta<FooterProps>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
