"use client"

import { AlertDialog } from "@base-ui/react"
import type { ReactElement, ReactNode } from "react"

import {
  Button,
  type ButtonColor,
  type ButtonVariant,
} from "../../button/Button.tsx"
import { cx } from "../../internal/cx.ts"
import { rendersSomething } from "../../internal/renders-something.ts"
import {
  TextButton,
  type TextButtonColor,
} from "../../text-button/TextButton.tsx"

export type AppDialogColor = "brand" | "neutral" | "error"

export type AppDialogProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactElement
  color?: AppDialogColor
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  confirmLabel: ReactNode
  onConfirm?: () => void
  cancelLabel?: ReactNode
  onCancel?: () => void
  className?: string
}

const CONFIRM_BUTTONS: Readonly<
  Record<AppDialogColor, { variant: ButtonVariant; color: ButtonColor }>
> = {
  brand: { variant: "fill", color: "brand" },
  neutral: { variant: "fill", color: "neutral" },
  error: { variant: "weak", color: "red" },
}

const CONFIRM_TEXT_BUTTONS: Readonly<Record<AppDialogColor, TextButtonColor>> =
  {
    brand: "brand",
    neutral: "neutral",
    error: "brand",
  }

export function AppDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  color = "brand",
  icon,
  title,
  description,
  children,
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
  className,
}: AppDialogProps) {
  const hasTwoButtons = cancelLabel !== undefined
  const confirmButton = CONFIRM_BUTTONS[color]

  return (
    <AlertDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      {trigger !== undefined && <AlertDialog.Trigger render={trigger} />}
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="umc-app-dialog__backdrop" />
        <AlertDialog.Popup
          className={cx("umc-app-dialog__popup", className)}
          data-color={color}
        >
          <div
            className="umc-app-dialog__text"
            data-layout={hasTwoButtons ? "alert" : "confirm"}
            data-content={rendersSomething(children) ? "" : undefined}
          >
            <div className="umc-app-dialog__heading">
              {rendersSomething(icon) && (
                <span className="umc-app-dialog__icon" aria-hidden="true">
                  {icon}
                </span>
              )}
              <AlertDialog.Title className="umc-app-dialog__title">
                {title}
              </AlertDialog.Title>
            </div>
            {description !== undefined && (
              <AlertDialog.Description className="umc-app-dialog__description">
                {description}
              </AlertDialog.Description>
            )}
            {children}
          </div>

          {hasTwoButtons ? (
            <div className="umc-app-dialog__button-area" data-variant="default">
              <AlertDialog.Close
                render={
                  <Button
                    variant="weak"
                    color="neutral"
                    size="md"
                    onClick={onCancel}
                  >
                    {cancelLabel}
                  </Button>
                }
              />
              <AlertDialog.Close
                render={
                  <Button
                    variant={confirmButton.variant}
                    color={confirmButton.color}
                    size="md"
                    onClick={onConfirm}
                  >
                    {confirmLabel}
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="umc-app-dialog__button-area" data-variant="weak">
              <AlertDialog.Close
                render={
                  <TextButton
                    color={CONFIRM_TEXT_BUTTONS[color]}
                    size="xs"
                    onClick={onConfirm}
                  >
                    {confirmLabel}
                  </TextButton>
                }
              />
            </div>
          )}
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
