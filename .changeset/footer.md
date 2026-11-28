---
"@umc-product/react": minor
---

푸터(Footer): 서비스 맨 아래에 놓는 UMC 소개, 링크 열, 저작권 문구, 소셜 링크 묶음이 생깁니다 (없음 → `Footer`). `variant`는 랜딩 페이지용 `hero`와 일반 서비스용 `default`(기본) 중에서, `mode`는 `light`(기본), `gray`, `dark` 배경 중에서 고릅니다. `dark`는 진한 청록 배경 위에 청록 빛 번짐을 깝니다. `columns`와 `socialLinks`를 넘기지 않으면 UMC 서비스 링크(About, Product, Policies, Contact)와 소셜 링크(Instagram, YouTube, LinkedIn, 카카오톡 채널)가 들어갑니다. 이 기본값은 `UMC_FOOTER_COLUMNS`, `UMC_FOOTER_SOCIAL_LINKS`로도 내보냅니다. `href`가 있는 항목은 마우스를 올렸을 때 밑줄이 생기는 링크가 되고 없는 항목은 일반 글자로 남습니다. `links`로 묶은 항목은 `UMC iOS / Android`처럼 `prefix` 글자 뒤에 링크를 나란히 그립니다. 링크는 `LinkProvider`에 등록한 링크 컴포넌트로 그리며, 소셜 링크는 36px 원 아이콘으로 보이고 화면 낭독기가 플랫폼 이름을 읽습니다.
