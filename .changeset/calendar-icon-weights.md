---
"@umc-product/icons": minor
---

**깨지는 변경** 캘린더 아이콘(Icon/Calendar): 굵기가 Thin, Regular, Fill 세 가지가 되고 기본 굵기가 바뀝니다 (`fill` 하나 → `thin`, `regular`, `fill`, 기본 `regular`). 세 굵기 모두 새로 그린 모양이라 지금까지의 채운 달력과 똑같은 굵기는 없습니다. Thin과 Regular는 선으로 그린 달력이고, Fill은 채운 달력 위에 날짜 점을 흰색으로 찍은 모양입니다. `<CalendarIcon />`을 굵기 없이 쓰던 화면은 Regular 모양으로 바뀌므로, 채운 모양에 가깝게 두려면 `weight="fill"`을 넘깁니다.

| 전                             | 후                                                |
| ------------------------------ | ------------------------------------------------- |
| `<CalendarIcon />` (채운 달력) | `<CalendarIcon weight="fill" />` (채운 모양 유지) |
