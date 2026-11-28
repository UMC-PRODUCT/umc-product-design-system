# UMC Product Design System Agent Guide

- 독자: 이 저장소에서 일하는 Claude Code와 코딩 에이전트
- 소유자: UMC PRODUCT Design Chapter
- 기준일: 2026-11-29

디자인 토큰, 아이콘, React 컴포넌트와 문서 사이트를 담은 pnpm 모노레포입니다. 저장소 규칙의 단일 출처는 [CONTRIBUTING.md](CONTRIBUTING.md)와 `contributing/` 문서이고, 이 파일에는 에이전트가 밖에서 읽히는 글을 쓸 때 지킬 것만 적습니다. 문서 사이트는 외부에 공개하는 공식 가이드라서 내부 작업 흔적이 보이면 안 됩니다.

## Bootstrap

글을 쓰기 전에 아래를 읽습니다.

1. [컴포넌트 구현 규칙](contributing/component-guide.md)의 "문서"와 "모든 변형 그리드" 절
2. 고치려는 컴포넌트의 문서 페이지와 같은 그룹의 다른 페이지 하나(절 순서와 문체를 맞추려고)
3. changeset을 쓴다면 [.changeset/README.md](.changeset/README.md)

## Directory Contract

| 경로                                                                                                | 읽는 사람                    | 이 지침 적용                                |
| --------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------- |
| `apps/docs/src/content/docs/**`                                                                     | 문서 사이트 방문자           | 예                                          |
| `apps/docs/src/components/**`의 화면 문구(표 머리, 안내 문구, `NotImplemented` 사유)                | 문서 사이트 방문자           | 예                                          |
| `.changeset/*.md`                                                                                   | 변경 기록 페이지, npm 사용자 | 예                                          |
| `apps/storybook/src/**`의 설명 문구                                                                 | Storybook 방문자             | 예                                          |
| `packages/*/README.md`의 사용 안내                                                                  | npm 사용자                   | 예                                          |
| `packages/*/CHANGELOG.md`                                                                           | 변경 기록 페이지, npm 사용자 | 예. 직접 고치지 않고 changeset으로 만듭니다 |
| `contributing/`, `design-questions.md`, `figma-spec.json`, `apps/docs/src/data/figma-variants.json` | 저장소 기여자, 디자인 챕터   | 아니요. 디자인 도구 이름을 그대로 씁니다    |

## Writing Workflow

1. Bootstrap 문서를 읽습니다.
2. 글을 씁니다. 페이지 구조와 금지 사항은 컴포넌트 구현 규칙의 "문서" 절을 따릅니다.
3. `/ko` 스킬로 한 번 다듬습니다. 문서와 changeset은 기본 모드, PR 설명과 커밋은 "짧게"입니다. 코드 블록, 인라인 코드, 값, 링크, 표 데이터는 바꾸지 않습니다. `/ko` 스킬이 없는 환경이면 Fallback Rules를 지킵니다.
4. `pnpm --filter @umc-product/docs test`를 실행합니다. `public-wording.test.ts`와 `variant-labels.test.ts`가 통과해야 합니다.
5. Completion Report를 남깁니다.

Stop when: 4단계가 `pass`이고 Completion Report를 남겼을 때 멈춥니다. 4단계가 `fail`이면 2단계로 돌아갑니다.

## Fallback Rules

`/ko` 스킬이 없을 때 지키는 최소 규칙입니다.

- 같은 종결어미를 4문장 이상 잇지 않고, 문단마다 한 번은 문장 길이를 바꿉니다
- 한 문장은 140자를 넘기지 않습니다(표 행과 링크가 있는 줄은 세지 않습니다)
- 능동태로 씁니다. 이중 피동(되어지다, 보여지다)과 "~에 의해"를 쓰지 않습니다
- "또한", "결론적으로", "궁극적으로"를 쓰지 않습니다
- 3인칭 대명사(그, 그것, 그들) 대신 대상을 명사로 다시 부릅니다
- 연결어미 뒤에 쉼표를 찍지 않고 대시(—)를 쓰지 않습니다

## What To Avoid

- 밖에서 읽히는 글에 디자인 도구 이름(피그마, Figma, Dev Mode, FigJam)을 쓰기. 변수는 "디자인 변수", 변수의 Dev Mode 이름은 "코드 표기"라고 부릅니다
- 토큰을 기수(2기, 3기)로 부르기
- "피그마 X를 구현했습니다" 같은 구현 경위, 디자인 원본과 다른 점, 디자인 팀에 확인 중인 사항을 밖에서 읽히는 글에 쓰기. 이런 내용은 `figma-spec.json`의 `figmaDiffers`와 `design-questions.md`에 남깁니다
- 변형 표에 `Property 1`, `Variant2`처럼 뜻 없는 이름이 보일 때 본문 설명으로 덮기. `apps/docs/src/components/react/variants/variant-labels.ts`에 표시 이름을 더합니다
- `/ko`로 다듬으면서 사실, 수치, 말의 세기를 바꾸거나 원문에 없던 사실을 더하기
- 사용자가 요청하지 않았는데 `packages/*/CHANGELOG.md`를 직접 고치기

## Completion Report

```text
- status: pass | fail
- changed: <바꾼 파일 목록>
- ko: applied | fallback
- wording test: pass | fail
- biggest remaining gap: <남은 문제 한 줄, 없으면 none>
```
