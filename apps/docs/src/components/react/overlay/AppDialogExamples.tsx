"use client"

import { WarningTriangleIcon } from "@umc-product/icons"
import { AppDialog, Button, type AppDialogColor } from "@umc-product/react"
import { useState } from "react"

import {
  CODE_PLACEHOLDER,
  codeAttributeOf,
  componentCodeOf,
} from "../../../lib/component-code.ts"
import { lookup, type FigmaVariant } from "../variants/figma-variants.ts"
import { VariantGrid } from "../variants/VariantGrid.tsx"

const PREVIEW_TITLE = "제목을 입력하세요"
const PREVIEW_DESCRIPTION = "다이얼로그 설명 문구가 들어갑니다."
const CONFIRM_LABEL = "확인"
const CANCEL_LABEL = "취소"

const CONFIRM_BUTTON_ATTRIBUTES: Readonly<
  Record<AppDialogColor, { "data-variant": string; "data-color": string }>
> = {
  brand: { "data-variant": "fill", "data-color": "brand" },
  neutral: { "data-variant": "fill", "data-color": "neutral" },
  error: { "data-variant": "weak", "data-color": "red" },
}

function AppDialogPreviewItem({
  specId,
  type,
  color = "brand",
  withContent = false,
}: {
  specId?: string
  type: "alert" | "confirm"
  color?: AppDialogColor
  withContent?: boolean
}) {
  const hasTwoButtons = type === "alert"
  const code = componentCodeOf(AppDialog, {
    open: true,
    color: color === "brand" ? undefined : color,
    title: PREVIEW_TITLE,
    description: PREVIEW_DESCRIPTION,
    confirmLabel: CONFIRM_LABEL,
    cancelLabel: hasTwoButtons ? CANCEL_LABEL : undefined,
    children: withContent ? CODE_PLACEHOLDER : undefined,
  })
  return (
    <div
      className="umc-app-dialog__popup"
      data-color={color}
      data-spec-id={specId}
      style={{ position: "static", translate: "none", zIndex: "auto" }}
      {...codeAttributeOf(code)}
    >
      <div
        className="umc-app-dialog__text"
        data-layout={type}
        data-content={withContent ? "" : undefined}
      >
        <div className="umc-app-dialog__heading">
          <div className="umc-app-dialog__title">{PREVIEW_TITLE}</div>
        </div>
        <div className="umc-app-dialog__description">{PREVIEW_DESCRIPTION}</div>
        {withContent && (
          <div className="h-[120px] rounded-lg bg-fill-neutral-weak-75" />
        )}
      </div>
      {hasTwoButtons ? (
        <div className="umc-app-dialog__button-area" data-variant="default">
          <button
            className="umc-button"
            data-variant="weak"
            data-color="neutral"
            data-size="md"
            type="button"
          >
            <span className="umc-button__label">{CANCEL_LABEL}</span>
          </button>
          <button
            className="umc-button"
            {...CONFIRM_BUTTON_ATTRIBUTES[color]}
            data-size="md"
            type="button"
          >
            <span className="umc-button__label">{CONFIRM_LABEL}</span>
          </button>
        </div>
      ) : (
        <div className="umc-app-dialog__button-area" data-variant="weak">
          <button
            className="umc-text-button"
            data-color={color === "neutral" ? "neutral" : "brand"}
            data-size="xs"
            data-variant="plain"
            type="button"
          >
            <span className="umc-text-button__label">{CONFIRM_LABEL}</span>
          </button>
        </div>
      )}
    </div>
  )
}

export function AppDialogStaticPreview() {
  return (
    <div
      className="umc-example umc-example-stack"
      style={{ background: "var(--umc-color-fill-neutral-medium-100)" }}
    >
      <AppDialogPreviewItem
        specId="app-dialog-alert app-dialog-alert-title app-dialog-alert-description app-dialog-alert-button-area app-dialog-alert-cancel-button"
        type="alert"
      />
      <AppDialogPreviewItem
        specId="app-dialog-confirm-button-area app-dialog-confirm-button"
        type="confirm"
      />
      <AppDialogPreviewItem
        specId="app-dialog-error-title app-dialog-error-confirm-button"
        type="alert"
        color="error"
      />
      <AppDialogPreviewItem
        specId="app-dialog-error-text-button"
        type="confirm"
        color="error"
      />
      <AppDialogPreviewItem
        specId="app-dialog-content"
        type="alert"
        withContent
      />
    </div>
  )
}

export function AppDialogInteractiveAlert() {
  const [open, setOpen] = useState(false)
  return (
    <div className="umc-example">
      <Button
        size="sm"
        variant="weak"
        color="neutral"
        onClick={() => setOpen(true)}
      >
        Alert 다이얼로그 열기
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title="정말 삭제할까요?"
        description="삭제한 데이터는 복구할 수 없습니다."
        confirmLabel="삭제"
        cancelLabel="취소"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </div>
  )
}

export function AppDialogInteractiveConfirm() {
  const [open, setOpen] = useState(false)
  return (
    <div className="umc-example">
      <Button
        size="sm"
        variant="weak"
        color="neutral"
        onClick={() => setOpen(true)}
      >
        Confirm 다이얼로그 열기
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title="저장되었습니다."
        description="변경 사항이 저장되었습니다."
        confirmLabel="확인"
        onConfirm={() => setOpen(false)}
      />
    </div>
  )
}

export function AppDialogInteractiveError() {
  const [open, setOpen] = useState(false)
  return (
    <div className="umc-example">
      <Button
        size="sm"
        variant="weak"
        color="neutral"
        onClick={() => setOpen(true)}
      >
        삭제 확인 열기
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        color="error"
        icon={<WarningTriangleIcon weight="fill" />}
        title="공지를 삭제할까요?"
        description="삭제한 공지는 복구할 수 없습니다."
        confirmLabel="삭제"
        cancelLabel="취소"
      />
    </div>
  )
}

export function AppDialogInteractiveContent() {
  const [open, setOpen] = useState(false)
  return (
    <div className="umc-example">
      <Button
        size="sm"
        variant="weak"
        color="neutral"
        onClick={() => setOpen(true)}
      >
        콘텐츠가 있는 다이얼로그 열기
      </Button>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title="출석을 확인할까요?"
        description="아래 세션에 출석으로 기록합니다."
        confirmLabel="확인"
        cancelLabel="취소"
      >
        <div className="rounded-lg bg-fill-neutral-weak-75 p-4 text-body-2-regular text-neutral-medium-600">
          3주차 웹 파트 세션
        </div>
      </AppDialog>
    </div>
  )
}

const DIALOG_TYPES: Record<
  string,
  { type: "alert" | "confirm"; withContent?: boolean }
> = {
  Alert: { type: "alert" },
  "Alert · Slot Content": { type: "alert", withContent: true },
  Confirm: { type: "confirm" },
}

const DIALOG_TONES: Record<string, AppDialogColor> = {
  Default: "brand",
  "Title Warning": "error",
}

const BUTTON_AREA_STYLES: Record<string, "alert" | "confirm"> = {
  Default: "alert",
  Weak: "confirm",
}

const BUTTON_AREA_COLORS: Record<string, AppDialogColor> = {
  Brand: "brand",
  Neutral: "neutral",
  Red: "error",
}

const PREVIEW_FRAME = "w-[342px]"

export function AppDialogAllVariants() {
  return (
    <VariantGrid
      set="app-dialog"
      rows={["Type"]}
      columns={["Tone"]}
      render={(variant: FigmaVariant) => (
        <div className={PREVIEW_FRAME}>
          <AppDialogPreviewItem
            {...lookup(DIALOG_TYPES, variant, "Type")}
            color={lookup(DIALOG_TONES, variant, "Tone")}
          />
        </div>
      )}
    />
  )
}

export function AppDialogButtonAreaVariants() {
  return (
    <VariantGrid
      set="app-dialog-button-area"
      rows={["Style"]}
      columns={["Color"]}
      render={(variant: FigmaVariant) => (
        <div className={PREVIEW_FRAME}>
          <AppDialogPreviewItem
            type={lookup(BUTTON_AREA_STYLES, variant, "Style")}
            color={lookup(BUTTON_AREA_COLORS, variant, "Color")}
          />
        </div>
      )}
    />
  )
}
