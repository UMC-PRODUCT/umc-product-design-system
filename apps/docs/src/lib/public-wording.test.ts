import { readdirSync, readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"

const REPO_ROOT = fileURLToPath(new URL("../../../../", import.meta.url))
const CONTENT_DIR = join(REPO_ROOT, "apps/docs/src/content/docs")
const CHANGESET_DIR = join(REPO_ROOT, ".changeset")
const CHANGELOG_FILES = [
  "packages/react/CHANGELOG.md",
  "packages/design-tokens/CHANGELOG.md",
  "packages/icons/CHANGELOG.md",
].map((path) => join(REPO_ROOT, path))

const DESIGN_TOOL_PATTERN = /피그마|figma|dev mode|figjam/i
const COHORT_TERM_PATTERN = /[23]기 (토큰|변수|텍스트 스타일|색)/

const contentFiles = readdirSync(CONTENT_DIR, { recursive: true })
  .map(String)
  .filter((path) => path.endsWith(".md") || path.endsWith(".mdx"))
  .map((path) => join(CONTENT_DIR, path))

const changesetFiles = readdirSync(CHANGESET_DIR)
  .filter((name) => name.endsWith(".md") && name !== "README.md")
  .map((name) => join(CHANGESET_DIR, name))

const linesMatching = (files: readonly string[], pattern: RegExp) =>
  files.flatMap((file) =>
    readFileSync(file, "utf8")
      .split("\n")
      .flatMap((line, index) =>
        pattern.test(line)
          ? [`${relative(REPO_ROOT, file)}:${index + 1}: ${line.trim()}`]
          : [],
      ),
  )

describe("문서 사이트에 실리는 글", () => {
  const publicFiles = [...contentFiles, ...changesetFiles, ...CHANGELOG_FILES]

  it("디자인 도구 이름을 쓰지 않는다", () => {
    expect(linesMatching(publicFiles, DESIGN_TOOL_PATTERN)).toEqual([])
  })

  it("토큰을 기수로 부르지 않는다", () => {
    expect(linesMatching(publicFiles, COHORT_TERM_PATTERN)).toEqual([])
  })
})
