import { CloseIcon } from "@umc-product/icons"
import type { ComponentPropsWithRef, ReactNode } from "react"

import type { AccessibleName } from "../internal/accessible-name.ts"
import { cx } from "../internal/cx.ts"
import { rendersSomething } from "../internal/renders-something.ts"

export type FabColor = "white" | "primary"

export type FabVariant = "fill" | "weak"

export type FabSize = "md" | "lg"

type FabColorProps =
  | { color?: "white"; variant?: "fill"; selected?: boolean }
  | { color: "primary"; variant?: FabVariant; selected?: never }

type FabLabelProps = {
  icon?: ReactNode
  children: NonNullable<ReactNode>
}

type FabIconOnlyProps = AccessibleName & {
  icon: NonNullable<ReactNode>
  children?: undefined
}

export type FabProps = Omit<
  ComponentPropsWithRef<"button">,
  "color" | "children" | "aria-label" | "aria-labelledby"
> &
  FabColorProps &
  (FabLabelProps | FabIconOnlyProps) & {
    size?: FabSize
    expanded?: boolean
  }

const presence = (condition: boolean | undefined): "" | undefined =>
  condition ? "" : undefined

function FabIcon({ children }: { children: ReactNode }) {
  return (
    <span className="umc-fab__icon" aria-hidden="true">
      {children}
    </span>
  )
}

function FabLabel({
  hidden,
  children,
}: {
  hidden: boolean
  children: ReactNode
}) {
  return (
    <span className={hidden ? "umc-visually-hidden" : "umc-fab__label"}>
      {children}
    </span>
  )
}

export function Fab({
  color = "white",
  variant = "fill",
  size = "md",
  selected,
  expanded,
  icon,
  children,
  type = "button",
  className,
  ...props
}: FabProps) {
  const hasLabel = children !== undefined
  const hasIcon = rendersSomething(icon)
  const iconOnly = expanded === true || !hasLabel
  const visibleIcon = expanded ? <CloseIcon /> : hasIcon ? icon : undefined

  return (
    <button
      {...props}
      type={type}
      className={cx("umc-fab", className)}
      data-color={color}
      data-variant={variant}
      data-size={size}
      data-icon-only={presence(iconOnly)}
      data-leading-icon={presence(!iconOnly && hasIcon)}
      data-expanded={presence(expanded)}
      aria-pressed={selected ?? props["aria-pressed"]}
      aria-expanded={expanded ?? props["aria-expanded"]}
    >
      {visibleIcon !== undefined && <FabIcon>{visibleIcon}</FabIcon>}
      {hasLabel && <FabLabel hidden={iconOnly}>{children}</FabLabel>}
    </button>
  )
}
