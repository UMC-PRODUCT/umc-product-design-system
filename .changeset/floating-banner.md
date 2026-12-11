---
"@umc-product/react": minor
---

플로팅 배너(Web/Floating Banner): 페이지 위에 떠서 화면을 설명하거나 다음 행동을 권하는 배너가 생깁니다 (없음 → `FloatingBanner`). 뒤 화면을 막지 않는 배너라서 사용자가 닫고 하던 일을 이어 갑니다. `actionStyle`로 폭을 채운 버튼(`primary`, 기본), 오른쪽에 나란히 놓인 두 버튼(`secondary`), 확인 텍스트 버튼(`tertiary`) 중 하나를 고르고, `children`은 설명과 버튼 사이 슬롯에 그립니다. 놓일 자리는 화면마다 달라서 `className`으로 정하고, 제목 오른쪽 닫기 버튼은 `headerAction`으로 바꾸거나 뺍니다.
