"use client"

import { CloseIcon } from "@umc-product/icons"
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useId,
  useState,
} from "react"

import { Button } from "../../button/Button.tsx"
import { IconButton } from "../../icon-button/IconButton.tsx"
import { cx } from "../../internal/cx.ts"
import { TextButton } from "../../text-button/TextButton.tsx"

export type FloatingBannerActionStyle = "primary" | "secondary" | "tertiary"

type FloatingBannerActionProps =
  | {
      actionStyle?: "primary" | "secondary"
      cancelLabel?: ReactNode
      onCancel?: () => void
    }
  | {
      actionStyle: "tertiary"
      cancelLabel?: never
      onCancel?: never
    }

export type FloatingBannerProps = Omit<
  ComponentPropsWithRef<"section">,
  "title" | "children" | "role"
> &
  FloatingBannerActionProps & {
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    title: ReactNode
    description?: ReactNode
    children?: ReactNode
    confirmLabel: ReactNode
    onConfirm?: () => void
    headerAction?: ReactNode
    closeLabel?: string
  }

const DEFAULT_CLOSE_LABEL = "닫기"

type ActionsProps = {
  confirmLabel: ReactNode
  onConfirm: () => void
  cancelLabel?: ReactNode
  onCancel: () => void
}

function PrimaryActions({
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
}: ActionsProps) {
  return (
    <>
      <Button variant="fill" color="brand" size="md" onClick={onConfirm}>
        {confirmLabel}
      </Button>
      {cancelLabel !== undefined && (
        <Button variant="weak" color="white" size="md" onClick={onCancel}>
          {cancelLabel}
        </Button>
      )}
    </>
  )
}

function SecondaryActions({
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
}: ActionsProps) {
  return (
    <>
      {cancelLabel !== undefined && (
        <Button variant="weak" color="neutral" size="xs" onClick={onCancel}>
          {cancelLabel}
        </Button>
      )}
      <Button variant="fill" color="brand" size="xs" onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </>
  )
}

function TertiaryActions({ confirmLabel, onConfirm }: ActionsProps) {
  return (
    <TextButton color="brand" size="sm" onClick={onConfirm}>
      {confirmLabel}
    </TextButton>
  )
}

const ACTIONS = {
  primary: PrimaryActions,
  secondary: SecondaryActions,
  tertiary: TertiaryActions,
} as const satisfies Record<
  FloatingBannerActionStyle,
  (props: ActionsProps) => ReactNode
>

export function FloatingBanner({
  open,
  defaultOpen = true,
  onOpenChange,
  title,
  description,
  children,
  actionStyle = "primary",
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
  headerAction,
  closeLabel = DEFAULT_CLOSE_LABEL,
  className,
  ...sectionProps
}: FloatingBannerProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const titleId = useId()
  const descriptionId = useId()
  const isOpen = open ?? uncontrolledOpen
  const Actions = ACTIONS[actionStyle]

  if (!isOpen) return null

  const close = () => {
    setUncontrolledOpen(false)
    onOpenChange?.(false)
  }
  const closeAfter = (handler?: () => void) => () => {
    handler?.()
    close()
  }

  const closeButton = (
    <IconButton
      size="sm"
      color="white"
      icon={<CloseIcon />}
      aria-label={closeLabel}
      onClick={close}
    />
  )

  return (
    <section
      {...sectionProps}
      role="dialog"
      aria-labelledby={titleId}
      aria-describedby={description === undefined ? undefined : descriptionId}
      className={cx("umc-floating-banner", className)}
      data-action-style={actionStyle}
    >
      <div className="umc-floating-banner__text">
        <div className="umc-floating-banner__heading">
          <h2 id={titleId} className="umc-floating-banner__title">
            {title}
          </h2>
          {headerAction === undefined ? closeButton : headerAction}
        </div>
        {description !== undefined && (
          <p id={descriptionId} className="umc-floating-banner__description">
            {description}
          </p>
        )}
      </div>
      {children !== undefined && (
        <div className="umc-floating-banner__content">{children}</div>
      )}
      <div className="umc-floating-banner__actions">
        <Actions
          confirmLabel={confirmLabel}
          onConfirm={closeAfter(onConfirm)}
          cancelLabel={cancelLabel}
          onCancel={closeAfter(onCancel)}
        />
      </div>
    </section>
  )
}
