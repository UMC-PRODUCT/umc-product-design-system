import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  SearchField,
  TopNavigation,
  TopNavigationButton,
  type TopNavigationProps,
} from "@umc-product/react"
import { NotificationIcon, SearchIcon } from "@umc-product/icons"
import { useState } from "react"

import { hiddenControl, textControl } from "../../arg-types.tsx"
import { componentParameters } from "../../docs-links.ts"
import { withWidth } from "../../decorators.tsx"

type StoryArgs = TopNavigationProps & {
  subtitleText: string
  withBack: boolean
  titleMenu: boolean
  actionsType: "none" | "icon" | "text"
}

const meta = {
  title: "앱 셸/TopNavigation",
  id: "top-navigation",
  component: TopNavigation,
  subcomponents: { TopNavigationButton },
  parameters: { ...componentParameters("TopNavigation"), layout: "fullscreen" },
  argTypes: {
    title: textControl,
    titleAlign: { control: "inline-radio", options: ["start", "center"] },
    subtitle: hiddenControl,
    search: hiddenControl,
    subtitleText: {
      name: "subtitle",
      control: "text",
      if: { arg: "titleAlign", eq: "center" },
    },
    back: hiddenControl,
    onTitleClick: hiddenControl,
    titleExpanded: hiddenControl,
    actions: hiddenControl,
    actionsType: {
      control: { type: "select" },
      options: ["none", "icon", "text"],
    },
  },
  args: {
    title: "홈",
    titleAlign: "start",
    subtitleText: "",
    withBack: false,
    titleMenu: false,
    actionsType: "icon",
  },
  decorators: [withWidth(375)],
  render: function Render({
    withBack,
    titleMenu,
    actionsType,
    title,
    titleAlign,
    subtitleText,
  }) {
    const [titleExpanded, setTitleExpanded] = useState(false)
    const alignProps =
      titleAlign === "center"
        ? {
            titleAlign,
            subtitle: subtitleText === "" ? undefined : subtitleText,
          }
        : { titleAlign }
    return (
      <TopNavigation
        title={title}
        {...alignProps}
        back={withBack ? { href: "/" } : undefined}
        onTitleClick={
          titleMenu ? () => setTitleExpanded((prev) => !prev) : undefined
        }
        titleExpanded={titleMenu ? titleExpanded : undefined}
        actions={
          actionsType === "icon" ? (
            <>
              <TopNavigationButton variant="icon" aria-label="검색">
                <SearchIcon />
              </TopNavigationButton>
              <TopNavigationButton variant="icon" aria-label="알림">
                <NotificationIcon />
              </TopNavigationButton>
            </>
          ) : actionsType === "text" ? (
            <TopNavigationButton variant="text" color="primary">
              완료
            </TopNavigationButton>
          ) : undefined
        }
      />
    )
  },
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Search: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <TopNavigation
      back={{ href: "/" }}
      search={
        <SearchField
          iconPlacement="start"
          placeholder="제목, 내용, 작성자 검색"
        />
      }
    />
  ),
}

export const TextButtonDisabled: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <TopNavigation
      title="공지 작성"
      titleAlign="center"
      back={{ href: "/" }}
      actions={
        <TopNavigationButton variant="text" disabled>
          완료
        </TopNavigationButton>
      }
    />
  ),
}

export const SmallIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <TopNavigation
      title="공지 상세"
      back={{ href: "/" }}
      actions={
        <TopNavigationButton variant="icon" size="sm" aria-label="검색">
          <SearchIcon />
        </TopNavigationButton>
      }
    />
  ),
}
