"use client"

import {
  SearchField,
  TopNavigation,
  TopNavigationButton,
} from "@umc-product/react"
import {
  ExpandMoreIcon,
  MenuIcon,
  NotificationIcon,
  SearchIcon,
  SettingIcon,
} from "@umc-product/icons"
import { useState, type ReactNode } from "react"

import { lookup, type FigmaVariant } from "../variants/figma-variants.ts"
import { VariantGrid } from "../variants/VariantGrid.tsx"
import { PreviewLinks } from "./PreviewLinks.tsx"

const PHONE_FRAME = "w-full max-w-[375px] bg-white shadow-sm overflow-hidden"
const VARIANT_PHONE_FRAME = "w-[375px] bg-white shadow-sm overflow-hidden"

function makeActions(withSearch: boolean) {
  return (
    <>
      {withSearch && (
        <TopNavigationButton variant="icon" aria-label="검색">
          <SearchIcon />
        </TopNavigationButton>
      )}
      <TopNavigationButton variant="icon" aria-label="알림">
        <NotificationIcon />
      </TopNavigationButton>
      <TopNavigationButton variant="icon" aria-label="메뉴">
        <MenuIcon weight="fill" />
      </TopNavigationButton>
    </>
  )
}

export function TopNavigationDefault() {
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div className={PHONE_FRAME} data-spec-id="top-navigation-main-left">
          <TopNavigation title="홈" actions={makeActions(true)} />
        </div>
      </PreviewLinks>
    </div>
  )
}

export function TopNavigationWithBack() {
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div className={PHONE_FRAME} data-spec-id="top-navigation-sub-center">
          <TopNavigation
            title="프로필 수정"
            titleAlign="center"
            back={{ href: "/profile" }}
            actions={makeActions(false)}
          />
        </div>
      </PreviewLinks>
    </div>
  )
}

export function TopNavigationSubtitle() {
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div
          className={PHONE_FRAME}
          data-spec-id="top-navigation-center-title top-navigation-subtitle"
        >
          <TopNavigation
            title="학습 일정"
            titleAlign="center"
            subtitle="11기 웹 파트"
            back={{ href: "/study" }}
            actions={makeActions(false)}
          />
        </div>
      </PreviewLinks>
    </div>
  )
}

export function TopNavigationSubStart() {
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div
          className={PHONE_FRAME}
          data-spec-id="top-navigation-sub-left-title top-navigation-sub-left-back"
        >
          <TopNavigation
            title="공지 상세"
            back={{ href: "/notices" }}
            actions={makeActions(true)}
          />
        </div>
      </PreviewLinks>
    </div>
  )
}

export function TopNavigationSearch() {
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div className={PHONE_FRAME} data-spec-id="top-navigation-search">
          <TopNavigation
            back={{ href: "/notices" }}
            search={
              <SearchField
                iconPlacement="start"
                placeholder="제목, 내용, 작성자 검색"
              />
            }
          />
        </div>
      </PreviewLinks>
    </div>
  )
}

export function TopNavigationTextButtons() {
  return (
    <div className="umc-example">
      <div data-spec-id="top-navigation-text-button">
        <TopNavigationButton variant="text">완료</TopNavigationButton>
      </div>
      <div data-spec-id="top-navigation-text-button-neutral">
        <TopNavigationButton variant="text" color="neutral">
          취소
        </TopNavigationButton>
      </div>
      <div data-spec-id="top-navigation-text-button-disabled">
        <TopNavigationButton variant="text" disabled>
          완료
        </TopNavigationButton>
      </div>
    </div>
  )
}

export function TopNavigationDropdown() {
  const [open, setOpen] = useState(false)
  return (
    <div className="umc-example umc-example-flush">
      <PreviewLinks>
        <div
          className={PHONE_FRAME}
          data-spec-id="top-navigation-dropdown-chevron"
        >
          <TopNavigation
            title="서울 캠퍼스"
            onTitleClick={() => setOpen((prev) => !prev)}
            titleExpanded={open}
            actions={makeActions(false)}
          />
        </div>
      </PreviewLinks>
    </div>
  )
}

const PAGE_CELLS: Readonly<Record<string, () => ReactNode>> = {
  Default: () => <TopNavigation title="홈" actions={makeActions(true)} />,
  Dropdown: () => (
    <TopNavigation
      title="홈"
      onTitleClick={() => {}}
      actions={makeActions(true)}
    />
  ),
  "Left Title": () => (
    <TopNavigation
      title="상세 페이지"
      back={{ href: "/prev" }}
      actions={makeActions(true)}
    />
  ),
  "Center Title": () => (
    <TopNavigation
      title="상세 페이지"
      titleAlign="center"
      subtitle="부제"
      back={{ href: "/prev" }}
      actions={makeActions(false)}
    />
  ),
}

function TopNavigationCell({ variant }: { variant: FigmaVariant }) {
  if (variant.props["Page Type"] === "Search") {
    return (
      <div className={VARIANT_PHONE_FRAME}>
        <TopNavigation
          back={{ href: "/prev" }}
          search={<SearchField iconPlacement="start" placeholder="검색" />}
        />
      </div>
    )
  }
  return (
    <div className={VARIANT_PHONE_FRAME}>
      {lookup(PAGE_CELLS, variant, "Type")()}
    </div>
  )
}

const BUTTON_CELLS: Readonly<Record<string, (disabled: boolean) => ReactNode>> =
  {
    "Icon-S": () => (
      <TopNavigationButton variant="icon" size="sm" aria-label="더 보기">
        <ExpandMoreIcon />
      </TopNavigationButton>
    ),
    "Icon-M": () => (
      <TopNavigationButton variant="icon" aria-label="검색">
        <SearchIcon />
      </TopNavigationButton>
    ),
    "Slot-S": () => (
      <TopNavigationButton variant="icon" size="sm" aria-label="설정">
        <SettingIcon />
      </TopNavigationButton>
    ),
    "Slot-M": () => (
      <TopNavigationButton variant="icon" aria-label="설정">
        <SettingIcon />
      </TopNavigationButton>
    ),
    "Text-Primary": (disabled) => (
      <TopNavigationButton variant="text" disabled={disabled}>
        완료
      </TopNavigationButton>
    ),
    "Text-Neutral": (disabled) => (
      <TopNavigationButton variant="text" color="neutral" disabled={disabled}>
        취소
      </TopNavigationButton>
    ),
  }

export function TopNavigationAllVariants() {
  return (
    <PreviewLinks>
      <>
        <VariantGrid
          set="top-navigation"
          rows={["Page Type", "Type"]}
          columns={[]}
          render={(variant) => <TopNavigationCell variant={variant} />}
        />
        <VariantGrid
          set="top-navigation-button"
          rows={["Type"]}
          columns={["State"]}
          render={(variant) =>
            lookup(
              BUTTON_CELLS,
              variant,
              "Type",
            )(variant.props["State"] === "Disabled")
          }
        />
      </>
    </PreviewLinks>
  )
}
