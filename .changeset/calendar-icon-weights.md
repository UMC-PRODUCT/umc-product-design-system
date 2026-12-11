---
"@umc-product/icons": minor
---

캘린더 아이콘(Icon/Calendar): 굵기가 Thin, Regular, Fill 세 가지가 되고 기본 굵기가 바뀝니다 (`fill` 하나 → `thin`, `regular`, `fill`, 기본 `regular`). 지금까지 `fill`로 내보내던 모양은 디자인에서 Thin으로 바뀌어 `weight="thin"`으로 옮겼고, Fill은 채운 달력 위에 날짜 점을 흰색으로 찍은 새 모양입니다. `<CalendarIcon />`을 굵기 없이 쓰던 화면은 Regular 모양으로 바뀌므로, 채운 모양을 유지하려면 `weight="fill"`을 넘깁니다.
