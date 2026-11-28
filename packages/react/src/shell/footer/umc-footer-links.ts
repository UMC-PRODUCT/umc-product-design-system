import type { FooterColumn, FooterSocialLink } from "./Footer.tsx"

export const UMC_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "About",
    items: [
      {
        label: "UMC PRODUCT",
        href: "https://university.neordinary.com/about/umc-product",
      },
      {
        label: "중앙사무국",
        href: "https://university.neordinary.com/about/central-office",
      },
    ],
  },
  {
    title: "Product",
    items: [
      {
        prefix: "UMC",
        links: [
          {
            label: "iOS",
            href: "https://apps.apple.com/kr/app/umc/id6759412446",
          },
          {
            label: "Android",
            href: "https://play.google.com/store/apps/details?id=com.umc.product&pcampaignid=web_share",
          },
        ],
      },
      {
        label: "UMC 공식 홈페이지",
        href: "https://university.neordinary.com/#hero",
      },
      {
        label: "데모데이 매칭 서비스",
        href: "https://activity.university.neordinary.com/demo-day/team-matching/projects",
      },
      { label: "리크루팅 서비스" },
      { label: "UMC Operation" },
    ],
  },
  {
    title: "Policies",
    items: [
      {
        label: "서비스이용약관",
        href: "https://makeus-challenge.notion.site/v2-05fb57f4596b83e9aa9c81ca54de347f?pvs=143",
      },
      {
        label: "개인정보처리방침",
        href: "https://makeus-challenge.notion.site/v2-26db57f4596b83fba9c901def1ec35fc?pvs=143",
      },
    ],
  },
  {
    title: "Contact",
    items: [
      {
        label: "UMC PRODUCT 카카오 채널",
        href: "https://pf.kakao.com/_MDxhqX",
      },
      {
        label: "university@neordinary.com",
        href: "mailto:university@neordinary.com",
      },
      {
        label: "business@neordinary.com",
        href: "mailto:business@neordinary.com",
      },
    ],
  },
]

export const UMC_FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  {
    platform: "instagram",
    href: "https://www.instagram.com/uni_makeus_challenge",
  },
  {
    platform: "youtube",
    href: "https://www.youtube.com/@universitymakeuschallenge",
  },
  {
    platform: "linkedin",
    href: "https://www.linkedin.com/company/university-makeus-challenge/",
  },
  {
    platform: "kakao",
    href: "https://pf.kakao.com/_xjqxcln",
    label: "UMC 카카오톡 채널",
  },
]
