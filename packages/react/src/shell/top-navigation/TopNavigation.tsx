"use client"

import type { ComponentPropsWithRef, ReactNode } from "react"

import { ChevronLeftIcon, ExpandMoreIcon } from "@umc-product/icons"

import { cx } from "../../internal/cx.ts"
import { useLinkComponent } from "../link-provider/LinkProvider.tsx"

export type TopNavigationBackProps = {
  label?: string
  onClick?: () => void
  href?: string
}

type TopNavigationBaseProps = {
  title?: ReactNode
  search?: never
  back?: TopNavigationBackProps
  onTitleClick?: () => void
  titleExpanded?: boolean
  actions?: ReactNode
  className?: string
}

type TopNavigationStartAlignProps = {
  titleAlign?: "start"
  subtitle?: never
}

type TopNavigationCenterAlignProps = {
  titleAlign: "center"
  subtitle?: ReactNode
}

type TopNavigationSearchProps = {
  search: ReactNode
  back?: TopNavigationBackProps
  className?: string
  title?: never
  titleAlign?: never
  subtitle?: never
  onTitleClick?: never
  titleExpanded?: never
  actions?: never
}

export type TopNavigationProps =
  | (TopNavigationBaseProps &
      (TopNavigationStartAlignProps | TopNavigationCenterAlignProps))
  | TopNavigationSearchProps

export type TopNavigationButtonIconProps = Omit<
  ComponentPropsWithRef<"button">,
  "color"
> & {
  variant: "icon"
  size?: "sm" | "md"
  color?: never
  "aria-label": string
  children?: ReactNode
}

export type TopNavigationButtonTextProps = Omit<
  ComponentPropsWithRef<"button">,
  "color"
> & {
  variant: "text"
  size?: never
  color?: "primary" | "neutral"
  children?: ReactNode
}

export type TopNavigationButtonProps =
  TopNavigationButtonIconProps | TopNavigationButtonTextProps

export function TopNavigationButton({
  variant,
  size = "md",
  color = "primary",
  className,
  type = "button",
  children,
  ...props
}: TopNavigationButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={cx("umc-top-navigation-button", className)}
      data-variant={variant}
      data-size={variant === "icon" ? size : undefined}
      data-color={variant === "text" ? color : undefined}
    >
      {variant === "icon" ? (
        <span className="umc-top-navigation-button__icon" aria-hidden="true">
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  )
}

export function TopNavigation({
  title,
  titleAlign = "start",
  subtitle,
  search,
  back,
  onTitleClick,
  titleExpanded,
  actions,
  className,
}: TopNavigationProps) {
  const Link = useLinkComponent()
  const backLabel = back?.label ?? "뒤로 가기"

  const backElement = back && (
    <>
      {back.href ? (
        <Link
          href={back.href}
          className="umc-top-navigation__back-btn"
          aria-label={backLabel}
        >
          <span className="umc-top-navigation__back-icon" aria-hidden="true">
            <ChevronLeftIcon weight="fill" />
          </span>
        </Link>
      ) : (
        <button
          type="button"
          className="umc-top-navigation__back-btn"
          aria-label={backLabel}
          onClick={back.onClick}
        >
          <span className="umc-top-navigation__back-icon" aria-hidden="true">
            <ChevronLeftIcon weight="fill" />
          </span>
        </button>
      )}
    </>
  )

  const titleContent = onTitleClick ? (
    <button
      type="button"
      className="umc-top-navigation__title-btn"
      aria-expanded={titleExpanded}
      onClick={onTitleClick}
    >
      <span className="umc-top-navigation__title-text">{title}</span>
      <span className="umc-top-navigation__title-chevron" aria-hidden="true">
        <ExpandMoreIcon />
      </span>
    </button>
  ) : (
    <span className="umc-top-navigation__title-text">{title}</span>
  )

  if (search !== undefined) {
    return (
      <header
        className={cx("umc-top-navigation", className)}
        data-page="search"
        data-has-back={back !== undefined ? "" : undefined}
      >
        {backElement}
        <div className="umc-top-navigation__search" role="search">
          {search}
        </div>
      </header>
    )
  }

  return (
    <header
      className={cx("umc-top-navigation", className)}
      data-title-align={titleAlign}
      data-has-back={back !== undefined ? "" : undefined}
    >
      <div className="umc-top-navigation__leading">{backElement}</div>
      <div className="umc-top-navigation__title">
        {title !== undefined && titleContent}
        {subtitle !== undefined && (
          <span className="umc-top-navigation__subtitle">{subtitle}</span>
        )}
      </div>
      {actions && <div className="umc-top-navigation__trailing">{actions}</div>}
    </header>
  )
}
