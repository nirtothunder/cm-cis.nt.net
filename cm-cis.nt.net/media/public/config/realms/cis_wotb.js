WG = window.WG || {};
WG.CommonMenu = WG.CommonMenu || {};
WG.CommonMenu.configs = WG.CommonMenu.configs || {};
WG.CommonMenu.configs.realm = {
  static_links: [
    { url: "https://eu.wargaming.net/shop/wotb/", color: "ffbe4c", id: 100, title_text: "realm_link_title_prem_shop" },
    { url: "https://eu.wargaming.net/support/?utm_content=cm-top", color: "ffffff", id: 13, title_text: "link_title_support" },
    { url: "https://github.com/wh1to/blitz-web/blob/main/readme.md", color: "ddee4c", id: 13, title_text: "link_title_coe" }
  ],
  nav_bar: [
    { type: "link", title: "Главная", href: "/ru/", active: true },
    { type: "link", title: "Магазин", href: "../../resources/wargaming.net/shop/wotb/offers/index.html", accent: true, icon: "store", target: "_blank" },
    { type: "link", title: "Лента", href: "/ru/news/" },
    { type: "dropdown", title: "Зал славы", children: [
      { title: "Рейтинг", href: "/ru/leaderboard/" },
      { title: "Кланы", href: "/ru/clans-leaderboard/" }
    ]},
    { type: "link", title: "Турниры", href: "/ru/tournaments/" },
    { type: "link", title: "Дорожная карта", href: "/ru/news/roadmap/index.html" }
  ],

  news: {
    featured: [
      {
        title: "Новая эра быстрых турниров",
        description: "Побеждай и зарабатывай золото каждую неделю!",
        tag: "Турниры",
        tagHref: "/ru/news/#/tournaments",
        href: "/ru/news/tournaments/quick-tournaments-2026/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/1920х1080-Season_5_tournaments.jpg__1048x590_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Добро пожаловать в Комьюнити-клуб!",
        description: "Новая КВ-4 КТТС и другие награды ждут!",
        tag: "События",
        tagHref: "/ru/news/#/event",
        href: "/ru/news/event/community-club/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/NewsBanner_1920x1080-community-club.jpg__1048x590_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Операция «Тёмная крепость»",
        description: "Брось вызов порождениям тьмы!",
        tag: "События",
        tagHref: "/ru/news/#/event",
        href: "/ru/news/event/battle-pass-75/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/bp-75-1920x1080.jpg__1048x590_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Что-то будет!",
        description: "Угадаешь, что именно?",
        tag: "Обновления",
        tagHref: "/ru/news/#/updates",
        href: "/ru/news/updates/coming-soon-october-2026/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/ComingSoon_NoLogo_1920x1080.jpg__1048x590_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Блистательный Ambassador",
        description: "Посол недоброй воли для твоих врагов!",
        tag: "События",
        tagHref: "/ru/news/#/event",
        href: "/ru/news/event/ambassador/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/Ambassador-Container-banner_1920х1080.jpg__1048x590_q95_crop_subsampling-2.jpg"
      }
    ],
    latest: [
      {
        title: "Что-то будет!",
        description: "Угадаешь, что именно?",
        href: "/ru/news/updates/coming-soon-october-2026/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/ComingSoon_NoLogo_1920x1080.jpg__168x98_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Блистательный Ambassador",
        description: "Посол недоброй воли для твоих врагов!",
        href: "/ru/news/event/ambassador/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/Ambassador-Container-banner_1920х1080.jpg__168x98_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Новая эра быстрых турниров",
        description: "Побеждай и зарабатывай золото каждую неделю!",
        href: "/ru/news/tournaments/quick-tournaments-2026/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/1920х1080-Season_5_tournaments.jpg__168x98_q95_crop_subsampling-2.jpg"
      },
      {
        title: "Операция «Тёмная крепость»",
        description: "Брось вызов порождениям тьмы!",
        href: "/ru/news/event/battle-pass-75/",
        image: "https://media-wbp.wgcdn.co/media/filer_public_thumbnails/filer_public/images/bp-75-1920x1080.jpg__168x98_q95_crop_subsampling-2.jpg"
      }
    ]
  },

  leaderboard_wotg_url: "http://wotgenerals.eu/leaderboard/",
  name: "cis",
  third_party_js: "",
  main_icon: "/media/public/img/4Fy2RVj9RmCO2LlF6KIbEw.svg",
  user_links: [
    { url: "http://eu.wargaming.net/personal/?utm_content=personal-link", color: "ffffff", id: 6, title_text: "realm_link_title_personal" },
    { url: "https://eu.wargaming.net/shop/redeem/?utm_content=bonus-code", color: "ffffff", id: 11, title_text: "link_title_bonus_code" }
  ],
  leaderboard_wot_url: "http://worldoftanks.eu/leaderboard/",
  change_pass_url: "http://eu.wargaming.net/personal/",
  bind_2fa_url: "https://wargaming.net/personal/credentials/2fa/otp/confirmation/",
  main_url: "http://eu.wargaming.net/?utm_content=wg-icon"
};