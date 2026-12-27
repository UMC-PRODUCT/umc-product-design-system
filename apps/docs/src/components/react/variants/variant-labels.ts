type LabelMap = Readonly<Record<string, string>>

const PRIMITIVE_PREFIX_PATTERN = /^\.?primiti?ve\/\s*/
const SLASH_SPACING_PATTERN = /\s*\/\s*/g

const SET_NAME_OVERRIDES: LabelMap = {
  "pagination-bar-dots": "Pagination Bar/Dots",
  "pagination-bar-dot": "Pagination Bar/Dot",
  "pagination-bar-arrow": "Pagination Bar/Arrow",
  "meue-list": "Menu List",
  "dropdown-item": "Menu Item",
  "bottom-navigation": "App/Bottom Navigation",
  "top-navigation": "App/Top Navigation",
  "top-navigation-button": "App/Top Navigation/Button",
}

const SHARED_AXIS_LABELS: LabelMap = {
  "State 이거 변경 필요": "State",
  "*피그마용": "Sample",
}

const AXIS_LABELS: Readonly<Record<string, LabelMap>> = {
  footer: { "Property 1": "Mode" },
  "pagination-bar-dots": { "Property 1": "Page" },
  "pagination-bar-dot": { "Property 1": "State" },
  "header-action-button": { "Property 1": "State" },
  "header-menu-item": { "Property 1": "State" },
  "header-menu-container": { "Property 1": "Mode" },
  "progress-summary": { "Property 1": "Value" },
  "chart-legend-item": { "Property 1": "Color" },
  "pagination-bar-arrow": { type: "Type" },
}

const VALUE_LABELS: Readonly<
  Record<string, Readonly<Record<string, LabelMap>>>
> = {
  "pagination-bar-dots": {
    "Property 1": {
      Default: "1",
      Variant2: "2",
      Variant3: "3",
      Variant4: "4",
      Variant5: "5",
      Variant6: "6",
      Variant7: "7",
      Variant8: "8",
      Variant9: "9",
    },
  },
  "pagination-bar-dot": {
    "Property 1": { "Rectangle 17967": "Current", "Ellipse 83": "Default" },
  },
  "header-menu-container": { "Property 1": { Variant2: "Dark" } },
  "web-dialog-action-button-area": { Type: { Waring: "Warning" } },
  "web-bar-chart-ranked-bar": {
    "Value Range": {
      "5층: 81~100": "81~100",
      "4층: 61~80": "61~80",
      "3층: 41~60": "41~60",
      "2층: 21~40": "21~40",
      "*1층:14~20": "14~20",
      "*1층: 1~13": "1~13",
    },
  },
}

export type VariantLabels = {
  setName: (name: string) => string
  axis: (axis: string) => string
  value: (axis: string, value: string) => string
}

export const variantLabels = (key: string): VariantLabels => ({
  setName: (name) =>
    SET_NAME_OVERRIDES[key] ??
    name
      .replace(PRIMITIVE_PREFIX_PATTERN, "")
      .replace(SLASH_SPACING_PATTERN, "/"),
  axis: (axis) => AXIS_LABELS[key]?.[axis] ?? SHARED_AXIS_LABELS[axis] ?? axis,
  value: (axis, value) => VALUE_LABELS[key]?.[axis]?.[value] ?? value,
})
