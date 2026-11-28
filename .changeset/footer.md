---
"@umc-product/react": minor
---

푸터(Footer): 서비스 맨 아래에 놓는 UMC 소개, 링크 열, 저작권 문구, 소셜 링크 묶음이 생깁니다 (없음 → `Footer`). 피그마 `Footer`를 옮긴 것으로, `variant`는 랜딩 페이지용 `hero`와 일반 서비스용 `default`(기본) 중에서, `mode`는 `light`(기본), `gray`, `dark` 배경 중에서 고릅니다. `dark`는 진한 청록 배경 위에 청록 빛 번짐을 깝니다. `columns`와 `socialLinks`를 넘기지 않으면 UMC 서비스 링크(About, Product, Policies, Contact)와 소셜 링크(Instagram, YouTube, LinkedIn, 카카오톡 채널)를 그리며, 같은 값을 `UMC_FOOTER_COLUMNS`와 `UMC_FOOTER_SOCIAL_LINKS`로 내보냅니다. 항목에 `href`가 있으면 마우스를 올렸을 때 밑줄을 긋는 링크, 없으면 글자가 되고, `links`로 묶은 항목은 `UMC iOS / Android`처럼 한 줄에 링크를 나란히 그립니다. 링크는 `LinkProvider`에 등록한 링크 컴포넌트로 그리고, 소셜 링크는 36px 원 아이콘에 플랫폼 이름을 화면 낭독기로 읽어 줍니다.
