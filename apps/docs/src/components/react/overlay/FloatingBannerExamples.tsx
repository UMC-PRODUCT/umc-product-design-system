"use client"

import {
  Button,
  ContextSwitcher,
  type ContextSwitcherOption,
  FloatingBanner,
  type FloatingBannerActionStyle,
} from "@umc-product/react"
import { useState } from "react"

import { lookup, type FigmaVariant } from "../variants/figma-variants.ts"
import { VariantGrid } from "../variants/VariantGrid.tsx"

const TITLE = "타이틀입니다"
const DESCRIPTION = "상단 사이드바에서 변경할 수 있어요"
const CONFIRM_LABEL = "확인"
const CANCEL_LABEL = "취소"

type View = "admin" | "challenger"

const VIEWS: ContextSwitcherOption<View>[] = [
  { value: "admin", label: "Admin View" },
  { value: "challenger", label: "Challenger View" },
]

const ACTION_STYLES: Readonly<Record<string, FloatingBannerActionStyle>> = {
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
}

function renderSlotPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="h-[160px] rounded-[8px] border border-dashed border-neutral-weaker-100 bg-surface-subtle"
    />
  )
}

function BannerOfStyle({
  actionStyle,
}: {
  actionStyle: FloatingBannerActionStyle
}) {
  return actionStyle === "tertiary" ? (
    <FloatingBanner
      actionStyle="tertiary"
      title={TITLE}
      description={DESCRIPTION}
      confirmLabel={CONFIRM_LABEL}
    >
      {renderSlotPlaceholder()}
    </FloatingBanner>
  ) : (
    <FloatingBanner
      actionStyle={actionStyle}
      title={TITLE}
      description={DESCRIPTION}
      confirmLabel={CONFIRM_LABEL}
      cancelLabel={CANCEL_LABEL}
    >
      {renderSlotPlaceholder()}
    </FloatingBanner>
  )
}

export function FloatingBannerPreview() {
  return (
    <div className="umc-example umc-example-row flex-wrap items-start gap-6">
      <div data-spec-id="floating-banner-primary floating-banner-primary-title floating-banner-primary-description floating-banner-primary-close floating-banner-primary-confirm">
        <BannerOfStyle actionStyle="primary" />
      </div>
    </div>
  )
}

export function FloatingBannerActionStyles() {
  return (
    <div className="umc-example umc-example-row flex-wrap items-start gap-6">
      <div data-spec-id="floating-banner-secondary-confirm">
        <BannerOfStyle actionStyle="secondary" />
      </div>
      <div data-spec-id="floating-banner-tertiary-actions">
        <BannerOfStyle actionStyle="tertiary" />
      </div>
    </div>
  )
}

export function FloatingBannerPlacementExample() {
  const [open, setOpen] = useState(true)
  const [view, setView] = useState<View>("admin")

  return (
    <div className="umc-example relative h-[480px] overflow-hidden bg-surface-subtle">
      {!open && (
        <Button
          variant="weak"
          color="neutral"
          size="xs"
          onClick={() => setOpen(true)}
        >
          배너 다시 보기
        </Button>
      )}
      <FloatingBanner
        open={open}
        onOpenChange={setOpen}
        className="absolute bottom-4 left-4"
        title="권한 변경이 필요하신가요?"
        description="상단 사이드바에서 권한 전환을 할 수 있어요"
        confirmLabel="확인"
      >
        <ContextSwitcher
          aria-label="보기 전환"
          options={VIEWS}
          value={view}
          onValueChange={setView}
        />
      </FloatingBanner>
    </div>
  )
}

export function FloatingBannerAllVariants() {
  return (
    <VariantGrid
      set="web-floating-banner"
      rows={[]}
      columns={["Action Button"]}
      order={{ "Action Button": ["Primary", "Secondary", "Tertiary"] }}
      render={(variant: FigmaVariant) => (
        <BannerOfStyle
          actionStyle={lookup(ACTION_STYLES, variant, "Action Button")}
        />
      )}
    />
  )
}
