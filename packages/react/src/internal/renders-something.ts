import type { ReactNode } from "react"

export const rendersSomething = (node: ReactNode): boolean =>
  node !== undefined &&
  node !== null &&
  node !== "" &&
  typeof node !== "boolean"
