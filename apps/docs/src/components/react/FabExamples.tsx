import { AddIcon, EditIcon } from "@umc-product/icons"
import { Fab, type FabProps } from "@umc-product/react"
import { useState } from "react"

import { ForceState } from "./variants/VariantCells.tsx"
import type { FigmaVariant } from "./variants/figma-variants.ts"
import { VariantGrid } from "./variants/VariantGrid.tsx"

const LABEL = "글쓰기"

export function FabBasics() {
  return (
    <div className="umc-example">
      <Fab icon={<EditIcon />} data-spec-id="fab-white-default fab-icon">
        {LABEL}
      </Fab>
      <Fab color="primary" icon={<EditIcon />}>
        {LABEL}
      </Fab>
      <Fab color="primary" variant="weak" icon={<EditIcon />}>
        {LABEL}
      </Fab>
      <Fab icon={<AddIcon />} aria-label="추가" />
    </div>
  )
}

export function FabSizes() {
  return (
    <div className="umc-example">
      <Fab size="md" icon={<EditIcon />}>
        {LABEL}
      </Fab>
      <Fab size="lg" icon={<EditIcon />} data-spec-id="fab-lg">
        {LABEL}
      </Fab>
      <Fab size="md" color="primary" icon={<AddIcon />} aria-label="추가" />
      <Fab size="lg" color="primary" icon={<AddIcon />} aria-label="추가" />
    </div>
  )
}

export function FabToggle() {
  const [selected, setSelected] = useState(false)
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="umc-example">
      <Fab
        icon={<EditIcon />}
        selected={selected}
        onClick={() => setSelected((value) => !value)}
      >
        내 글만
      </Fab>
      <Fab
        icon={<AddIcon />}
        expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        새로 만들기
      </Fab>
    </div>
  )
}

function contentOf(icon: string | undefined) {
  if (icon === "Icon Only") return { icon: <AddIcon />, "aria-label": LABEL }
  if (icon === "Left") return { icon: <AddIcon />, children: LABEL }
  return { children: LABEL }
}

function renderVariant(variant: FigmaVariant) {
  const { Color, State, Style, Size, Icon } = variant.props
  const color = Color === "Primary" ? "primary" : "white"
  const size = Size === "Lg" ? "lg" : "md"
  const props = {
    ...contentOf(Icon),
    color,
    variant: Style === "Weak" && color === "primary" ? "weak" : "fill",
    size,
    disabled: State === "Disabled",
    selected: State === "Selected" ? true : undefined,
    expanded: State === "Close" ? true : undefined,
  } as FabProps
  return (
    <ForceState states={State === "Pressed" ? ["active"] : []}>
      <Fab {...props} />
    </ForceState>
  )
}

export function FabAllVariants() {
  return (
    <VariantGrid
      set="fab"
      sections={["Size"]}
      rows={["Color", "Style", "State"]}
      columns={["Icon"]}
      order={{
        Icon: ["Left", "None", "Icon Only"],
        State: ["Default", "Pressed", "Disabled", "Selected", "Close"],
      }}
      render={renderVariant}
    />
  )
}
