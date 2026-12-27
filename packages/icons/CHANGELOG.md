# @umc-product/icons

## 0.17.0 (2026-12-27)

No changes in this release.

## 0.16.0 (2026-12-11)

### Minor Changes

- c3c5ab7: 북마크, 별 아이콘(Icon/Bookmark, Icon/Star): 저장과 즐겨찾기를 나타내는 아이콘 두 개가 생깁니다 (없음 → `BookmarkIcon`, `StarIcon`). 두 아이콘 모두 Thin, Regular, Fill 세 굵기가 있고 기본 굵기는 `regular`입니다.
- 45b378c: **깨지는 변경** 캘린더 아이콘(Icon/Calendar): 굵기가 Thin, Regular, Fill 세 가지가 되고 기본 굵기가 바뀝니다 (`fill` 하나 → `thin`, `regular`, `fill`, 기본 `regular`). 세 굵기 모두 새로 그린 모양이라 지금까지의 채운 달력과 똑같은 굵기는 없습니다. Thin과 Regular는 선으로 그린 달력이고, Fill은 채운 달력 위에 날짜 점을 흰색으로 찍은 모양입니다. `<CalendarIcon />`을 굵기 없이 쓰던 화면은 Regular 모양으로 바뀌므로, 채운 모양에 가깝게 두려면 `weight="fill"`을 넘깁니다.

  | 전                             | 후                                                |
  | ------------------------------ | ------------------------------------------------- |
  | `<CalendarIcon />` (채운 달력) | `<CalendarIcon weight="fill" />` (채운 모양 유지) |

## 0.15.0 (2026-11-29)

No changes in this release.

## 0.14.2 (2026-11-09)

No changes in this release.

## 0.14.1 (2026-11-09)

No changes in this release.

## 0.14.0 (2026-11-09)

No changes in this release.

## 0.13.0 (2026-11-08)

No changes in this release.

## 0.12.2 (2026-11-06)

No changes in this release.

## 0.12.1 (2026-11-05)

No changes in this release.

## 0.12.0 (2026-11-04)

No changes in this release.

## 0.11.1 (2026-10-30)

No changes in this release.

## 0.11.0 (2026-10-30)

No changes in this release.

## 0.10.0 (2026-10-26)

No changes in this release.

## 0.9.0 (2026-10-25)

No changes in this release.

## 0.8.0 (2026-10-25)

No changes in this release.

## 0.7.0 (2026-10-24)

### Minor Changes

- b0b4317: `UmcSymbolLogo`를 추가합니다. 디자인 `Logo`의 `Type=도형 마크`(140:44)로, `UmcLogo`처럼 `height`를 받고 `currentColor`로 칠합니다. 디자인에서 두 로고를 `Logo` 한 세트로 묶어서 `logoCatalog`의 `UmcLogo` 디자인 이름이 `Logo (Type=워터마크)`로 바뀌었습니다. 그림과 컴포넌트 이름은 그대로입니다.

## 0.6.0 (2026-10-20)

### Minor Changes

- ab5413a: 아이콘 `TextLineIcon`을 더합니다. 가로줄 두 개 아이콘입니다. 다른 아이콘처럼 굵기 세 가지(thin, regular, fill)를 `weight`로 고르고, 기본 굵기는 regular입니다.

## 0.5.0 (2026-10-18)

### Minor Changes

- 08a21f3: 픽토그램 `BlankDocumentPictogram`을 더합니다. 빈 문서 그림입니다. 다른 픽토그램처럼 `currentColor`로 그리고, 기본 색은 TealGrey-300(`#cccccc`)입니다.

## 0.4.0 (2026-10-17)

### Patch Changes

- ac1b822: `@umc-product/icons` 패키지의 `LICENSE`에 Ionicons의 저작권 표시와 MIT License 고지를 더합니다. 일부 아이콘을 Ionicons에서 가져왔기 때문입니다. 아이콘 모양과 코드는 바뀌지 않습니다.

## 0.3.0 (2026-10-15)

### Patch Changes

- 53776ec: **화면 변화** `ResetIcon`의 화살표가 시계 방향에서 시계 반대 방향으로 바뀝니다(Thin, Regular, Fill 모두). 디자인에서 되돌리기 뜻에 맞게 그림을 바꿨습니다.

  **화면 변화** `LocationIcon` Fill의 디자인 프레임이 19×24.51에서 24×24로 바로잡혀, 비율을 지켜 줄여 넣던 보정을 뺐습니다. 같은 `size`에서 Regular, Thin과 같은 크기로 보입니다.

## 0.2.0 (2026-10-13)

No changes in this release.

## 0.1.1 (2026-10-13)

No changes in this release.

## 0.1.0 (2026-10-12)

### Minor Changes

- fa621e0: 첫 배포입니다.

  - `@umc-product/design-tokens`: 디자인 변수를 옮긴 토큰입니다. 컬러(semantic 152, primitive 78), 텍스트 스타일 48, 그림자 5, spacing 44, radius 17, 그리드와 레이아웃을 CSS 변수, Tailwind v4 유틸리티, vanilla-extract 객체로 냅니다. `tailwind.css`는 Tailwind 기본 팔레트를 지웁니다.
  - `@umc-product/icons`: 아이콘 65종(thin, regular, fill), 픽토그램 11종, UMC 로고입니다.
  - `@umc-product/react`: Base UI 기반 컴포넌트 47종입니다(버튼 2, 폼 입력 11, 선택 10, 표시 9, 오버레이와 피드백 6, 앱 셸 9).
