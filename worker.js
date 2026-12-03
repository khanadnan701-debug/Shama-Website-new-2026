const VIDEO_SOURCES = {
  '/video/rice': [
    'https://www.pexels.com/download/video/1841002/',
    'https://www.pexels.com/download/video/34242290/'
  ],
  '/video/spices': [
    'https://www.pexels.com/download/video/4068140/',
    'https://www.pexels.com/download/video/5491467/'
  ],
  '/video/sauces-pastes': [
    'https://www.pexels.com/download/video/5741337/',
    'https://www.pexels.com/download/video/12920458/'
  ],
  '/video/miscellaneous': [
    'https://www.pexels.com/download/video/4983686/',
    'https://www.pexels.com/download/video/35821317/'
  ],
  '/video/beverages': [
    'https://www.pexels.com/download/video/5935111/',
    'https://www.pexels.com/download/video/6956372/'
  ],
  '/video/flour-lentils': [
    'https://www.pexels.com/download/video/11265881/',
    'https://www.pexels.com/download/video/10977367/'
  ],
  '/video/frozen': [
    'https://www.pexels.com/download/video/3735225/',
    'https://www.pexels.com/download/video/29824279/'
  ],
  '/video/oils': [
    'https://www.pexels.com/download/video/37443196/',
    'https://www.pexels.com/download/video/7189208/'
  ],
  '/video/dry-fruits': [
    'https://www.pexels.com/download/video/4211312/',
    'https://www.pexels.com/download/video/7431382/'
  ]
};

const UPSTREAM_HEADERS = {
  'Accept': 'video/avif,video/webm,video/apng,video/*,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Referer': 'https://www.pexels.com/',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36'
};

const SHAMA_HEADER_CRITICAL = "<style id=\"shama-header-critical-20261203\">\n/* Editorial, box-free navigation: a full-width midnight band, gold typography\n   accents, centrally balanced menu, and fixed first-paint geometry. */\nhtml body[data-page] #site-header{--shama-header-height:92px;--shama-navy:#10213b;--shama-gold:#e0c48d;--shama-header-text:#f5f5f3;min-height:var(--shama-header-height)!important;height:var(--shama-header-height)!important;box-sizing:border-box!important;background:var(--shama-navy)!important;margin:0!important;padding:0!important;position:sticky!important;top:0!important;z-index:10000!important;overflow:visible!important}\nhtml body[data-page] #site-header:empty{background:var(--shama-navy) url('/assets/shama-logo.png?v=20261203-header2') no-repeat max(24px,calc((100vw - 1480px)/2)) center/176px 80px!important}\nhtml body[data-page] #site-header .announce{display:none!important}\nhtml body[data-page] #site-header .header{box-sizing:border-box!important;position:relative!important;top:auto!important;width:100%!important;height:var(--shama-header-height)!important;min-height:var(--shama-header-height)!important;padding:0!important;margin:0!important;background:var(--shama-navy)!important;border:0!important;border-bottom:1px solid rgba(224,196,141,.34)!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nhtml body[data-page] #site-header .nav-shell{box-sizing:border-box!important;width:min(1480px,calc(100% - 72px))!important;max-width:none!important;height:calc(var(--shama-header-height) - 1px)!important;min-height:calc(var(--shama-header-height) - 1px)!important;max-height:calc(var(--shama-header-height) - 1px)!important;padding:0!important;margin:0 auto!important;gap:clamp(14px,2vw,30px)!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;display:flex!important;align-items:center!important;justify-content:space-between!important;overflow:visible!important}\nhtml body[data-page] #site-header .nav-shell>.brand-studio{width:176px!important;min-width:176px!important;max-width:176px!important;height:80px!important;flex:0 0 176px!important;overflow:visible!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}\nhtml body[data-page] #site-header .brand-studio .official-logo-frame,html body[data-page] #site-header .brand-studio .official-logo-frame img{width:100%!important;height:100%!important;object-fit:contain!important;object-position:left center!important;transform:none!important;background:none!important}\nhtml body[data-page] #site-header #shama-language-switch{display:flex!important;align-items:center!important;justify-content:center!important;position:static!important;inset:auto!important;transform:none!important;padding:0!important;gap:8px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;height:40px!important}\nhtml body[data-page] #site-header #shama-language-switch button{position:relative!important;font:700 11px/1 Arial,sans-serif!important;min-width:23px!important;width:auto!important;padding:10px 2px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:#c2cad6!important}\nhtml body[data-page] #site-header #shama-language-switch button:first-child::after{content:\"/\"!important;position:absolute;right:-6px;top:50%;transform:translateY(-50%);color:#8e9db1;font-weight:400;pointer-events:none}\nhtml body[data-page] #site-header #shama-language-switch button.active,html body[data-page] #site-header #shama-language-switch button:hover{background:transparent!important;color:var(--shama-gold)!important}\nhtml body[data-page] #site-header .shama-search-trigger{width:40px!important;min-width:40px!important;height:40px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--shama-header-text)!important;box-shadow:none!important;transform:none!important}\nhtml body[data-page] #site-header .shama-search-trigger svg{width:21px!important;height:21px!important}\nhtml body[data-page] #site-header .shama-search-trigger:hover{background:transparent!important;color:var(--shama-gold)!important}\nhtml body[data-page] #site-header a:focus-visible,html body[data-page] #site-header button:focus-visible,html body[data-page] #site-header .drop-label:focus-visible{outline:2px solid var(--shama-gold)!important;outline-offset:3px!important}\n@media(min-width:921px){\n html body[data-page] #site-header .nav-shell>.navlinks{display:flex!important;position:static!important;inset:auto!important;flex:1 1 auto!important;min-width:0!important;height:100%!important;max-height:none!important;width:auto!important;max-width:none!important;align-items:center!important;justify-content:center!important;gap:clamp(12px,1.65vw,28px)!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}\n html body[data-page] #site-header .navlinks>a,html body[data-page] #site-header .navlinks .drop-label{font:600 14px/1.2 \"DM Sans\",Arial,sans-serif!important;letter-spacing:.012em!important;color:var(--shama-header-text)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;position:relative!important;height:91px!important;white-space:nowrap!important;padding:0!important;margin:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;transition:color .15s ease!important}\n html body[data-page] #site-header .navlinks>a:first-child{margin-left:auto!important}\n html body[data-page] #site-header .navlinks .drop-label b{color:var(--shama-gold)!important;font-size:11px!important;margin-left:4px!important}\n html body[data-page] #site-header .navlinks>a:hover,html body[data-page] #site-header .navlinks .drop:hover .drop-label,html body[data-page] #site-header .navlinks>a.active,html body[data-page] #site-header .navlinks>a.active span,html body[data-page=\"product\"] #site-header .navlinks .drop-label{color:var(--shama-gold)!important}\n html body[data-page] #site-header .navlinks>a.active span:after{display:none!important}\n html body[data-page] #site-header .navlinks>a.active:after,html body[data-page=\"product\"] #site-header .navlinks .drop-label:after{content:\"\"!important;position:absolute!important;height:2px!important;width:22px!important;bottom:20px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;border-radius:0!important;background:var(--shama-gold)!important}\n html body[data-page] #site-header .navlinks:not(:has(#shama-language-switch))::after{content:\"\";display:block;flex:0 0 60px;height:40px;order:98;margin-left:auto}\n html body[data-page] #site-header .navlinks:not(:has(#shama-header-search-toggle))::before{content:\"\";display:block;flex:0 0 40px;height:40px;order:99}\n html body[data-page] #site-header .navlinks>#shama-language-switch{order:98!important;margin-left:auto!important;flex:0 0 60px!important;width:60px!important}\n html body[data-page] #site-header #shama-header-search-toggle{order:99!important;flex:0 0 40px!important}\n html body[data-page] #site-header .header-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;height:44px!important;min-height:44px!important;min-width:114px!important;flex:0 0 114px!important;padding:0!important;gap:9px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--shama-gold)!important;box-shadow:none!important;font:700 14px/1 \"DM Sans\",Arial,sans-serif!important;white-space:nowrap!important;transform:none!important;transition:color .15s ease!important}\n html body[data-page] #site-header .header-cta span{border-bottom:1px solid rgba(224,196,141,.66);padding-bottom:4px}\n html body[data-page] #site-header .header-cta:hover{background:transparent!important;color:#fff!important}\n html body[data-page] #site-header .header-cta b{width:auto!important;height:auto!important;background:none!important;border:0!important;border-radius:0!important;font-size:19px!important;color:inherit!important}\n html body[data-page] #site-header .nav-shell>.mobile-toggle,html body[data-page] #site-header .nav-shell>.shama-mobile-actions{display:none!important}\n html body[data-page] #site-header .nav-shell .drop .mega-menu{top:calc(100% - 1px)!important;border:0!important;border-top:2px solid #c2a46c!important;border-radius:0!important;background:#fffdf8!important;box-shadow:0 12px 30px rgba(16,33,59,.14)!important;backdrop-filter:none!important;max-height:min(72dvh,620px)!important;overflow-y:auto!important}\n html body[data-page] #site-header .mega-grid>a{border:0!important;border-bottom:1px solid #e8e4da!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n html body[data-page] #site-header .mega-grid>a:hover{background:#f1eee5!important;transform:none!important}\n html body[data-page] #site-header .mega-grid b,html body[data-page] #site-header .mega-grid i,html body[data-page] #site-header .mega-head a,html body[data-page] #site-header .mega-foot a{color:#85652d!important}\n html body[data-page] #site-header .mega-foot{border-radius:0!important;background:transparent!important}\n}\n@media(min-width:921px) and (max-width:1200px){\n html body[data-page] #site-header .nav-shell{width:calc(100% - 32px)!important;gap:12px!important}\n html body[data-page] #site-header .nav-shell>.brand-studio{width:122px!important;min-width:122px!important;max-width:122px!important;flex-basis:122px!important}\n html body[data-page] #site-header .nav-shell>.navlinks{gap:10px!important}\n html body[data-page] #site-header .navlinks>a,html body[data-page] #site-header .navlinks .drop-label{font-size:12px!important;padding:0!important}\n html body[data-page] #site-header .header-cta{min-width:98px!important;flex-basis:98px!important;font-size:12px!important}\n html body[data-page] #site-header .nav-shell .drop .mega-menu{width:min(640px,calc(100vw - 40px))!important}\n}\n@media(max-width:920px){\n html body[data-page] #site-header{--shama-header-height:74px;position:relative!important;z-index:2147482000!important}\n html body[data-page] #site-header:empty{background-size:122px 60px!important;background-position:14px center!important}\n html body[data-page] #site-header .nav-shell{width:calc(100% - 28px)!important;gap:8px!important}\n html body[data-page] #site-header .nav-shell>.brand-studio,html body[data-page] #site-header .nav-shell>[data-shama-mobile-brand=\"1\"]{width:122px!important;min-width:122px!important;max-width:122px!important;height:64px!important;flex:0 0 122px!important;margin-right:auto!important}\n html body[data-page] #site-header .nav-shell>.navlinks,html body[data-page] #site-header .nav-shell>.navlinks.open,html body[data-page] #site-header .nav-shell>.navlinks.mobile-nav-open,html body[data-page] #site-header .nav-shell>.header-cta,html body[data-page] #site-header .mega-menu{display:none!important;visibility:hidden!important;pointer-events:none!important}\n html body[data-page] #site-header .nav-shell>.shama-mobile-actions{display:flex!important;flex:0 0 auto!important;width:auto!important;max-width:none!important;gap:6px!important;align-items:center!important;justify-content:flex-end!important;margin-left:auto!important}\n html body[data-page] #site-header .shama-mobile-actions #shama-language-switch{height:40px!important;padding:0!important;gap:8px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n html body[data-page] #site-header .shama-mobile-actions #shama-language-switch button{min-width:20px!important;padding:7px 2px!important;font-size:10px!important}\n html body[data-page] #site-header .nav-shell .mobile-toggle{display:flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:54px!important;min-width:54px!important;height:44px!important;flex:0 0 54px!important;padding:0!important;border-radius:0!important;background:transparent!important;border:0!important;box-shadow:none!important;transform:none!important;color:var(--shama-header-text)!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-icon{color:var(--shama-gold)!important;width:20px!important;height:20px!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-label{color:var(--shama-header-text)!important;font-size:9px!important;letter-spacing:.05em!important}\n html body[data-page] #site-header .mobile-toggle i{background:#fff!important}\n html body[data-page] #site-header .shama-mobile-actions .shama-search-trigger{width:34px!important;min-width:34px!important;height:40px!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-head{background:#10213b!important;border:0!important;border-bottom:1px solid #b39759!important;box-shadow:none!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-brand img{border-radius:0!important;background:none!important;box-shadow:none!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-close{border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-scroll{background:#fffdf8!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-main{gap:0!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-link,html body[data-page] #shama-mobile-drawer-v3 .smn-products-toggle,html body[data-page] #shama-mobile-drawer-v3 .smn-range{border:0!important;border-bottom:1px solid #e5e3dc!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:#10213b!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-brands-link b,html body[data-page] #shama-mobile-drawer-v3 .smn-brands-link small{color:#10213b!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-link span:last-child,html body[data-page] #shama-mobile-drawer-v3 .smn-products-toggle span:last-child,html body[data-page] #shama-mobile-drawer-v3 .smn-range b,html body[data-page] #shama-mobile-drawer-v3 .smn-range i{color:#85652d!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-products{border:0!important;border-radius:0!important;background:transparent!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-foot{border:0!important;border-top:1px solid #b39759!important;border-radius:0!important;background:transparent!important;color:#10213b!important;box-shadow:none!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-foot p{color:#57647a!important}\n html body[data-page] #shama-mobile-drawer-v3 .smn-foot a{border-radius:0!important;background:transparent!important;color:#85652d!important;justify-content:flex-start!important;text-decoration:underline!important}\n}\n@media(max-width:360px){html body[data-page] #site-header .nav-shell{width:calc(100% - 18px)!important;gap:4px!important}html body[data-page] #site-header .nav-shell>.brand-studio,html body[data-page] #site-header .nav-shell>[data-shama-mobile-brand=\"1\"]{width:100px!important;min-width:100px!important;max-width:100px!important;flex-basis:100px!important}html body[data-page] #site-header .nav-shell>.shama-mobile-actions{gap:4px!important}}\n@media(prefers-reduced-motion:reduce){html body[data-page] #site-header *{transition:none!important;animation:none!important}}\n\n/* Maison-style masthead: independent utilities row and centered brand;\n   open, evenly spaced navigation below, with no filled controls or cards. */\nhtml body[data-page] #site-header{--shama-header-height:132px;--shama-gold:#8a692e;--shama-header-text:#20304a;--shama-paper:#fbfaf6;background:var(--shama-paper)!important}\nhtml body[data-page] #site-header .header{background:var(--shama-paper)!important;border-bottom:1px solid #e4dfd5!important}\nhtml body[data-page] #site-header:empty{background:var(--shama-paper) url('/assets/shama-logo.png?v=20261203-header2') no-repeat center 4px/194px 80px!important}\nhtml body[data-page] #site-header #shama-language-switch button{color:#69717d!important}\nhtml body[data-page] #site-header #shama-language-switch button:first-child::after{color:#aaa396!important}\nhtml body[data-page] #site-header #shama-language-switch button.active,html body[data-page] #site-header #shama-language-switch button:hover{color:#8a692e!important;background:transparent!important}\nhtml body[data-page] #site-header .shama-desktop-tools{display:none!important}\n@media(min-width:921px){\n html body[data-page] #site-header .nav-shell{width:min(1420px,calc(100% - 64px))!important;display:grid!important;grid-template-columns:minmax(0,1fr) 194px minmax(0,1fr)!important;grid-template-rows:83px 48px!important;align-items:center!important;column-gap:0!important;row-gap:0!important}\n html body[data-page] #site-header .nav-shell>.brand-studio{grid-area:1/2/2/3!important;justify-self:center!important;width:194px!important;min-width:194px!important;max-width:194px!important;height:80px!important;flex:none!important;margin:0!important}\n html body[data-page] #site-header .brand-studio .official-logo-frame img{object-position:center!important}\n html body[data-page] #site-header .shama-desktop-tools{display:flex!important;grid-area:1/1/2/2!important;justify-self:start!important;align-items:center!important;gap:13px!important;min-width:120px!important;height:44px!important}\n html body[data-page] #site-header .shama-desktop-tools #shama-language-switch{position:static!important;order:0!important;flex:0 0 60px!important;width:60px!important;margin:0!important}\n html body[data-page] #site-header .shama-desktop-tools #shama-header-search-toggle{order:1!important;flex:0 0 40px!important}\n html body[data-page] #site-header .nav-shell>.header-cta{grid-area:1/3/2/4!important;justify-self:end!important;width:auto!important;min-width:0!important;flex:none!important;color:#283752!important;font:600 14px/1.2 \"DM Sans\",Arial,sans-serif!important;letter-spacing:.02em!important;gap:12px!important}\n html body[data-page] #site-header .header-cta span{border-bottom:1px solid #aa8c52!important;padding-bottom:5px!important}\n html body[data-page] #site-header .header-cta b{color:#8a692e!important;font-size:20px!important}\n html body[data-page] #site-header .header-cta:hover{color:#8a692e!important;background:transparent!important}\n html body[data-page] #site-header .nav-shell>.navlinks{grid-area:2/1/3/4!important;display:flex!important;width:100%!important;height:48px!important;min-height:48px!important;max-height:48px!important;justify-content:center!important;gap:clamp(24px,3vw,48px)!important;border-top:1px solid #e5e0d7!important;margin:0!important;padding:0!important}\n html body[data-page] #site-header .navlinks::before,html body[data-page] #site-header .navlinks::after{display:none!important;content:none!important}\n html body[data-page] #site-header .navlinks>a:first-child{margin-left:0!important}\n html body[data-page] #site-header .navlinks>a,html body[data-page] #site-header .navlinks .drop-label{height:47px!important;font:600 14px/1.2 \"DM Sans\",Arial,sans-serif!important;letter-spacing:.035em!important;color:#20304a!important}\n html body[data-page] #site-header .navlinks>a:hover,html body[data-page] #site-header .navlinks>a.active,html body[data-page] #site-header .navlinks>a.active span,html body[data-page] #site-header .navlinks .drop:hover .drop-label,html body[data-page=\"product\"] #site-header .navlinks .drop-label{color:#8a692e!important}\n html body[data-page] #site-header .navlinks>a.active:after,html body[data-page=\"product\"] #site-header .navlinks .drop-label:after{bottom:6px!important;width:24px!important;background:#ab8d52!important}\n html body[data-page] #site-header .nav-shell .drop{height:47px!important}\n html body[data-page] #site-header .nav-shell .drop .mega-menu{top:100%!important;max-height:min(65dvh,600px)!important}\n}\n@media(min-width:921px) and (max-width:1100px){\n html body[data-page] #site-header .nav-shell{width:calc(100% - 40px)!important}\n html body[data-page] #site-header .nav-shell>.navlinks{gap:26px!important}\n}\n@media(max-width:920px){\n html body[data-page] #site-header{--shama-header-height:74px}\n html body[data-page] #site-header:empty{background:var(--shama-paper) url('/assets/shama-logo.png?v=20261203-header2') no-repeat 14px center/122px 60px!important}\n html body[data-page] #site-header .nav-shell>.shama-desktop-tools{display:none!important}\n html body[data-page] #site-header .nav-shell .mobile-toggle{color:#20304a!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-icon{color:#8a692e!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-label{color:#20304a!important}\n html body[data-page] #site-header .mobile-toggle i{background:#20304a!important}\n}\n</style>";
const SHAMA_EARLY_STYLES = [["logo.css","20260721-20"],["footer-premium-20261020.css","1"],["modern.css","20260721-14"],["fix.css","20260721-14"],["showcase.css","20260721-14"],["showcase-fix.css","20260721-14"],["flavour-map.css","20260721-14"],["about-studio.css","20260721-14"],["catalogue-studio.css","20260721-14"],["header-studio.css","20260721-14"],["contact-studio.css","20260721-14"],["cart-studio.css","20260721-14"]];
const PREPAINT_HEAD = `<style id="shama-prepaint">html{background:#fffdf8}</style><script id="shama-prepaint-script">document.documentElement.classList.add('shama-ready');</script>`;
const MOBILE_NAV_CRITICAL_HEAD = `<style id="shama-mobile-nav-critical">@media(max-width:920px){#site-header .nav-shell>.navlinks,#site-header .nav-shell>.navlinks.open,#site-header .nav-shell>.navlinks.mobile-nav-open{display:none!important;width:0!important;height:0!important;min-width:0!important;min-height:0!important;max-width:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:transparent!important;overflow:hidden!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}#site-header .mega-menu{display:none!important}#site-header,#site-header .header,#site-header .nav-shell{margin-bottom:0!important}.mobile-toggle{pointer-events:auto!important;touch-action:manipulation!important}}</style>`;
const GLOBAL_MOBILE_NAV = `<script id="shama-global-mobile-nav" src="/mobile-nav-20260912-v3.js?v=20261020-shama-order2" defer></script>`;
const GLOBAL_HEADER_CONTROLS = `<script id="shama-global-header-controls" src="/header-controls-fix-20260912.js?v=20261203-header4" defer></script>`;
const GLOBAL_MEGA_MENU_HOVER = `<script id="shama-global-mega-menu-hover" src="/mega-menu-hover-fix-20260917.js?v=20260917-1" defer></script>`;
const GLOBAL_MEGA_MENU_THUMBNAILS = `<script id="shama-global-mega-menu-thumbnails" src="/mega-menu-thumbnails-20261003.js?v=20261005-wines1" defer></script>`;
const GLOBAL_PRODUCT_SEARCH_JS = `<script id="shama-global-product-search" src="/header-product-search-20261002.js?v=20261203-header4" defer></script>`;

const HOME_RICE_HERO_IMAGE_FIX = `<style id="shama-home-rice-hero-image-fix">
body[data-page="home"] .hero-video-only [data-hero-panel][data-theme="rice"] > video{display:none!important}
body[data-page="home"] .hero-video-only [data-hero-panel][data-theme="rice"] > img[data-home-rice-banner],
body[data-page="home"] .hero-video-only [data-hero-panel][data-theme="rice"] > img{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
</style>
<script id="shama-home-rice-hero-image-script">
(()=>{const src="/assets/cloudinary-shama/category-banners/shama-category-rice-banner-20261002-955336032056.webp";
const run=()=>{if(document.body?.dataset.page!=="home")return;
document.querySelectorAll('.hero-video-only [data-hero-panel][data-theme="rice"]').forEach(panel=>{
panel.querySelectorAll("video").forEach(v=>{try{v.pause()}catch(e){}v.remove()});
let img=panel.querySelector("img[data-home-rice-banner]")||panel.querySelector("img");
if(!img){img=document.createElement("img");panel.prepend(img)}
img.dataset.homeRiceBanner="true";img.src=src;img.alt="Rice product range";img.decoding="async";img.fetchPriority="high";
});
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
setTimeout(run,0);setTimeout(run,120);setTimeout(run,600);setTimeout(run,1600);
})();
</script>`;
const HOME_STATIC_CATEGORY_FIX = `<style id="shama-home-static-categories">
body[data-page="home"] .category-reels video{display:none!important}
@media(min-width:701px){
body[data-page="home"] .category-reels .reels-shell{width:min(1600px,calc(100% - 32px))!important;max-width:none!important}
body[data-page="home"] .category-reels .reels-track{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-auto-flow:row!important;gap:18px!important;width:100%!important;justify-content:stretch!important}
body[data-page="home"] .category-reels .reel-card{width:100%!important;max-width:none!important;min-width:0!important;height:auto!important;min-height:0!important;aspect-ratio:1/1!important;justify-self:stretch!important}
}
@media(max-width:700px){
body[data-page="home"] .category-reels .reels-shell{width:calc(100% - 14px)!important;max-width:none!important}
body[data-page="home"] .category-reels .reels-track{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;width:100%!important}
body[data-page="home"] .category-reels .reel-card{display:flex!important;flex-direction:column!important;width:100%!important;max-width:none!important;min-width:0!important;height:auto!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;border-radius:16px!important;overflow:hidden!important}
body[data-page="home"] .category-reels .reel-card>img{position:relative!important;inset:auto!important;display:block!important;width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important;object-position:center!important;border-radius:15px 15px 0 0!important;transform:none!important}
body[data-page="home"] .category-reels .reel-copy{position:relative!important;inset:auto!important;width:100%!important;height:50px!important;min-height:50px!important;flex:0 0 50px!important;padding:0 8px!important;border-radius:0 0 15px 15px!important}
}
body[data-page="home"] .category-reels .reel-card>img{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:auto!important;width:100%!important;height:calc(100% - 72px)!important;object-fit:cover!important;object-position:center!important;padding:0!important;margin:0!important;background:transparent!important;z-index:1!important;border-radius:23px 23px 0 0!important}
@media(min-width:701px){
body[data-page="home"] .category-reels .reel-card{background:#172a55!important}
body[data-page="home"] .category-reels .reel-card>img{box-sizing:border-box!important;padding:0!important;object-fit:cover!important;object-position:center!important;background:transparent!important;border-radius:22px 22px 0 0!important;transform:none!important}
}
@media(max-width:700px){
body[data-page="home"] .category-reels .reel-card>img{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important;border-radius:17px 17px 0 0!important}
}
body[data-page="home"] .category-reels .reel-card:after{display:none!important;animation:none!important}
/* final no-crop square category artwork */
@media(min-width:701px){
body[data-page="home"] .category-reels .reel-card{display:flex!important;flex-direction:column!important;height:auto!important;min-height:0!important;aspect-ratio:auto!important;overflow:hidden!important;background:#172a55!important}
body[data-page="home"] .category-reels .reel-card>img{position:relative!important;inset:auto!important;display:block!important;width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:0 0 auto!important;padding:0!important;margin:0!important;object-fit:cover!important;object-position:center!important;border-radius:22px 22px 0 0!important;transform:none!important;background:transparent!important}
body[data-page="home"] .category-reels .reel-copy{position:relative!important;inset:auto!important;width:100%!important;height:54px!important;min-height:54px!important;flex:0 0 54px!important;padding:0 12px!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;background:#172a55!important}
body[data-page="home"] .category-reels .reel-copy strong{font-size:17px!important;line-height:1!important;max-width:64%!important}
}
/* 2026-10-03 TRUE no-crop media wrapper */
body[data-page="home"] .category-reels .reel-card{
  display:flex!important;
  flex-direction:column!important;
  height:auto!important;
  min-height:0!important;
  aspect-ratio:auto!important;
  overflow:hidden!important;
  background:#172a55!important;
}
body[data-page="home"] .category-reels .reel-media{
  position:relative!important;
  display:block!important;
  width:100%!important;
  aspect-ratio:1/1!important;
  flex:0 0 auto!important;
  overflow:hidden!important;
  background:#e9edf4!important;
  border-radius:22px 22px 0 0!important;
  isolation:isolate!important;
}
body[data-page="home"] .category-reels .reel-media:before{
  content:""!important;
  position:absolute!important;
  inset:-5%!important;
  background-image:var(--tile-bg)!important;
  background-size:cover!important;
  background-position:center!important;
  filter:blur(14px) saturate(.9)!important;
  transform:scale(1.08)!important;
  opacity:.38!important;
  z-index:0!important;
}
/* A consistent thin white inner frame on EVERY homepage category thumbnail. */
body[data-page="home"] .category-reels .reel-media:after{
  content:""!important;
  position:absolute!important;
  inset:3px!important;
  box-sizing:border-box!important;
  border:2px solid #fff!important;
  border-radius:18px 18px 2px 2px!important;
  background:transparent!important;
  z-index:3!important;
  pointer-events:none!important;
}

/* 2026-10-22: white side patches for #07 Frozen / Chicken Tikka Samosa */
body[data-page="home"] .category-reels .reel-card[href="frozen.html"] .reel-media:after {
  content:""!important;
  position:absolute!important;
  inset:3px!important;
  display:block!important;
  border:2px solid #fff!important;
  border-radius:18px 18px 2px 2px!important;
  box-sizing:border-box!important;
  background:linear-gradient(90deg,
    rgba(255,255,255,.98) 0px,
    rgba(255,255,255,.98) 8px,
    rgba(255,255,255,.62) 11px,
    transparent 16px,
    transparent calc(100% - 16px),
    rgba(255,255,255,.62) calc(100% - 11px),
    rgba(255,255,255,.98) calc(100% - 8px),
    rgba(255,255,255,.98) 100%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.38)!important;
  z-index:5!important;
  pointer-events:none!important;
}
body[data-page="home"] .category-reels .reel-media>img{
  position:relative!important;
  display:block!important;
  width:100%!important;
  height:100%!important;
  object-fit:contain!important;
  object-position:center!important;
  padding:0!important;
  margin:0!important;
  transform:none!important;
  z-index:2!important;
  background:transparent!important;
}
body[data-page="home"] .category-reels .reel-card>img{display:none!important}
@media(max-width:700px){
  body[data-page="home"] .category-reels .reel-media{border-radius:16px 16px 0 0!important}
  body[data-page="home"] .category-reels .reel-media:after{border-radius:12px 12px 2px 2px!important}
}

/* shama desktop compact category cards */
@media(min-width:1101px){
body[data-page="home"] .category-reels .reels-shell{width:min(1180px,calc(100% - 48px))!important}
body[data-page="home"] .category-reels .reels-track{grid-template-columns:repeat(3,minmax(0,350px))!important;justify-content:center!important;gap:18px!important}
body[data-page="home"] .category-reels .reel-card{width:100%!important;max-width:350px!important;aspect-ratio:1/1!important}
body[data-page="home"] .category-reels .reel-card>img{height:calc(100% - 54px)!important}
body[data-page="home"] .category-reels .reel-copy{height:54px!important;padding:0 10px!important}
}
</style>
<script id="shama-home-static-categories-script">
(()=>{const run=()=>{if(document.body?.dataset.page!=="home")return;
const section=document.querySelector(".category-reels");if(!section)return;
const items=[
["Rice","rice.html","/assets/cloudinary-shama/rice-images-20260910/shama-super-kernal-par-boiled-sella-rice-5kg-8e8a2c1c7e79.webp"],
["Spices","spices.html","/assets/spices/shama-garam-masala-powder.webp"],
["Sauces & Pastes","sauces-pastes.html","/assets/category-covers/sauces-pickles-pastes-ginger-garlic-original-20261021.webp"],
["Miscellaneous","miscellaneous.html","/assets/shama-misc-fried-onion-premium-20261002.svg?v=1"],
["Beverages","beverages.html","/assets/beverages/shama-basil-seed-drink-watermelon.webp?v=20261202-watermelon1"],
["Flour & Lentils","flour-lentiles.html","/assets/flour/shama-wheat-flour-t55-1kg.webp?v=20261019-flour-newzip-v2"],
["Frozen","frozen.html","/assets/cloudinary-shama/frozen/shama-chicken-tikka-samosa-20pcs-fd4740726fb5.webp"],
["Oils","oils.html","/assets/cloudinary-shama/oils/shama-sunflower-oil-5ltr-8ba69b6f8d48.webp"],
["Dry Fruits","dry-fruits.html","/assets/cloudinary-shama/dry-fruits/shama-raw-almonds-100gm-c0af9f54eee6.webp"],
["Laziza","laziza.html","/assets/cloudinary-shama/laziza/spices/laziza-biryani-masala-100g-0f3666d7ad74.webp"],
["Ahmed","ahmed.html","/assets/cloudinary-shama/ahmed/ahmed-tamarind-sauce-300g-cc9749dc5eae.webp"],
["Agarbatti","agarbatti.html","/assets/cloudinary-shama/agarbatti/metro-black-sandal-agarbatti-bf708b22a9ea.webp"],
["Dates","dates.html","/assets/cloudinary-shama/dates/shama-ajwa-dates-800g-734a417a7b85.webp"],
["Pataks","pataks.html","/assets/cloudinary-shama/pataks/patak-biryani-paste-2-3kg-71b7763e2b43.webp"],
["Cosmetics","cosmetics.html","/assets/cloudinary-shama/cosmetics/shama-rose-water-250ml-9fc6b2e6e236.webp"],
["Non Foods","non-foods.html","/assets/cloudinary-shama/non-foods/shahi-charcoal-tandoor-11c-size-1-b0fd2000467a.webp"],
["Divers","divers.html","/assets/cloudinary-shama/divers/telephone-isabgul-200g-4b4d290c8270.webp"],
["Preserves","preserves.html","/assets/preserves/shama-kesar-mango-plup-kesar.webp"],
["Sea Food","sea-food.html","/assets/cloudinary-shama/sea-food/gambas-8-12-fdb47ab466a9.webp"],
["Savoury Snacks","savoury-snacks.html","/assets/cloudinary-shama/savoury-snacks/shama-roasted-corn-salted-400g-3ce5d27e8c46.webp"],
["Bakery","bakery.html","/assets/cloudinary-shama/bakery/cake-rusk-coconut-750g-ac4d5d28489c.webp"]
];
section.classList.add("category-images-only");
const track=section.querySelector(".reels-track");if(!track)return;
if(track.dataset.shamaStaticReady==="1"&&track.childElementCount===items.length&&track.querySelectorAll(":scope > .reel-static .reel-media > img").length===items.length)return;
const head=section.querySelector(".reels-head");if(head){head.innerHTML='<div><span class="eyebrow">Catalogue categories</span><h2>Explore every<br>Shama range.</h2></div><p>Product images only. Click any category to open its full collection.</p>'}
track.innerHTML=items.map((x,i)=>'<a class="reel-card reel-static" href="'+x[1]+'" aria-label="Open '+x[0]+' catalogue"><span class="reel-media" style="--tile-bg:url(&quot;'+x[2]+'&quot;)"><img src="'+x[2]+'" alt="'+x[0]+'" loading="'+(i<6?'eager':'lazy')+'" decoding="async"></span><span class="reel-number">'+String(i+1).padStart(2,'0')+'</span><span class="reel-copy"><small>Shama range</small><strong>'+x[0]+'</strong><em>Open catalogue ↗</em></span></a>').join("");
track.dataset.shamaStaticReady="1";
section.querySelectorAll("video").forEach(v=>{try{v.pause()}catch(e){}v.remove()});
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
setTimeout(run,150);setTimeout(run,800);})();
</script>`;
const GLOBAL_MOBILE_POLISH_CSS = `<link id="shama-mobile-polish-css" rel="stylesheet" href="/mobile-polish-20261020.css?v=1">`;
const GLOBAL_MOBILE_SITE_CSS = `<link id="shama-mobile-site-css" rel="stylesheet" href="/mobile-site-adapt-20260922.css?v=20261002-menucontrast5">`;
const GLOBAL_PRODUCT_DETAILS_CSS = `<link id="shama-product-details-css" rel="stylesheet" href="/product-details-20260922.css?v=20260922-1">`;
const GLOBAL_PRODUCT_DETAILS_JS = `<script id="shama-product-details-js" src="/product-details-20260922.js?v=20260922-1" defer></script>`;

async function fetchVideo(request, sources) {
  const range = request.headers.get('Range');
  let lastStatus = 502;

  for (const source of sources) {
    const headers = new Headers(UPSTREAM_HEADERS);
    if (range) headers.set('Range', range);

    try {
      const upstream = await fetch(source, {
        method: 'GET',
        headers,
        redirect: 'follow'
      });
      lastStatus = upstream.status;
      if (!upstream.ok && upstream.status !== 206) continue;

      const responseHeaders = new Headers(upstream.headers);
      responseHeaders.set('Access-Control-Allow-Origin', '*');
      responseHeaders.set('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      responseHeaders.set('Cross-Origin-Resource-Policy', 'cross-origin');
      responseHeaders.delete('Content-Disposition');
      if (!responseHeaders.get('Content-Type')) {
        responseHeaders.set('Content-Type', 'video/mp4');
      }

      return new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers: responseHeaders
      });
    } catch (error) {
      lastStatus = 502;
    }
  }

  return new Response('Video unavailable', {
    status: lastStatus >= 400 ? lastStatus : 502,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}

async function withFreshHeaders(response, requestUrl) {
  const headers = new Headers(response.headers);
  const type = (headers.get('Content-Type') || '').toLowerCase();
  const isHtml = type.includes('text/html');
  const isStaticText =
    type.includes('text/css') ||
    type.includes('javascript') ||
    type.includes('application/json');

  if (isHtml) {
    headers.set('Cache-Control', 'no-cache, must-revalidate, max-age=0');
    headers.set('CDN-Cache-Control', 'no-cache');
    headers.set('Cloudflare-CDN-Cache-Control', 'no-cache');
    headers.set('Pragma', 'no-cache');
    headers.set('Expires', '0');
  } else if (response.ok && requestUrl.searchParams.has('v') && (isStaticText || type.startsWith('image/'))) {
    // Versioned assets are safe to reuse on normal navigation; HTML is always fresh.
    headers.set('Cache-Control', 'public, max-age=300, must-revalidate');
    headers.set('CDN-Cache-Control', 'public, max-age=300');
    headers.set('Cloudflare-CDN-Cache-Control', 'public, max-age=300');
  } else if (isStaticText) {
    headers.set('Cache-Control', 'no-cache, must-revalidate, max-age=0');
    headers.set('CDN-Cache-Control', 'public, max-age=120');
    headers.set('Cloudflare-CDN-Cache-Control', 'public, max-age=120');
  }

  headers.delete('Clear-Site-Data');
  headers.set('X-Shama-Release', '20261203-header4');

  let body = response.body;

  if (isHtml && response.body) {
    let html = await response.text();
    if (!html.includes('id="shama-prepaint"')) {
      html = html.replace(/<head([^>]*)>/i, match => `${match}${PREPAINT_HEAD}`);
    }
    if (!html.includes('id="shama-mobile-nav-critical"')) {
      html = html.replace(/<head([^>]*)>/i, match => `${match}${MOBILE_NAV_CRITICAL_HEAD}`);
    }
    if (!html.includes('id="shama-mobile-site-css"')) {
      if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, `${GLOBAL_MOBILE_SITE_CSS}</head>`);
      else html = `${GLOBAL_MOBILE_SITE_CSS}${html}`;
    }
    if (!html.includes('id="shama-mobile-polish-css"')) {
      if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, `${GLOBAL_MOBILE_POLISH_CSS}</head>`);
      else html = `${GLOBAL_MOBILE_POLISH_CSS}${html}`;
    }
    if (/<meta[^>]+name=["']viewport["'][^>]*>/i.test(html)) {
      html = html.replace(/<meta[^>]+name=["']viewport["'][^>]*>/i, '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
    }

    // Give legacy styles and the new header their final geometry before first paint.
    // Only apply to pages that actually run the shared catalogue script.
    if (/<script\b[^>]*\bsrc=["'](?:\/)?script\.js(?:\?[^"']*)?["']/i.test(html)) {
      const existing = new Set([...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(match => match[1].split('?')[0].replace(/^\//,'')));
      const early = SHAMA_EARLY_STYLES.filter(([name]) => !existing.has(name)).map(([name,version]) => '<link rel="stylesheet" href="/'+name+'?v='+version+'">').join('');
      const simple = /<script\b[^>]*\bsrc=["'](?:\/)?product-simple\.js(?:\?[^"']*)?["']/i.test(html);
      const ready = simple ? '<script>document.documentElement.dataset.shamaSimpleCatalogue="1";</script>' : '';
      if (!html.includes('id="shama-header-critical-20261203"')) html = html.replace(/<\/head>/i, '<link rel="preload" as="image" href="/assets/shama-logo.png?v=20261203-header2">'+early+SHAMA_HEADER_CRITICAL+ready+'</head>');
      html = html.replace(/(<script\b[^>]*\bsrc=["'](?:\/)?script\.js)(?:\?[^"']*)?(["'])/gi, '$1?v=20261203-header4$2');
    }

    // Force the latest product detail/lightbox build on every catalogue page.
    html = html.replace(/product-simple\.js(?:\?v=[^"'<>\s]+)?/gi, 'product-simple.js?v=20261003-nocrop1');
    const scripts = [];
    if (!html.includes('id="shama-global-mobile-nav"')) scripts.push(GLOBAL_MOBILE_NAV);
    if (!html.includes('id="shama-global-header-controls"')) scripts.push(GLOBAL_HEADER_CONTROLS);
    if (!html.includes('id="shama-global-mega-menu-hover"')) scripts.push(GLOBAL_MEGA_MENU_HOVER);
    if (!html.includes('id="shama-global-mega-menu-thumbnails"')) scripts.push(GLOBAL_MEGA_MENU_THUMBNAILS);
    if (!html.includes('id="shama-global-product-search"')) scripts.push(GLOBAL_PRODUCT_SEARCH_JS);
    if (!html.includes('id="shama-product-details-js"')) scripts.push(GLOBAL_PRODUCT_DETAILS_JS);
    if ((new URL(response.url || 'https://shamaonline.com/')).pathname === '/' || (new URL(response.url || 'https://shamaonline.com/')).pathname === '/index.html') {
      if (!html.includes('id="shama-home-static-categories-script"')) scripts.push(HOME_STATIC_CATEGORY_FIX);
      if (!html.includes('id="shama-home-rice-hero-image-script"')) scripts.push(HOME_RICE_HERO_IMAGE_FIX);
    }
    if (scripts.length) {
      const bundle = scripts.join('');
      if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, `${bundle}</body>`);
      else html += bundle;
    }
    body = html;
    headers.delete('Content-Length');
  }

  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve crawler-critical SEO files directly from the Worker so Googlebot
    // does not depend on the static asset router for sitemap discovery.
    if (url.pathname === '/sitemap.xml') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method not allowed', { status: 405, headers: { 'Allow': 'GET, HEAD' } });
      }
      const body = request.method === 'HEAD' ? null : "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://shamaonline.com/</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/catalogue</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/rice</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/spices</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/frozen</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/flour-lentiles</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/beverages</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/tea</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/oils</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/dry-fruits</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/sauces-pastes</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/miscellaneous</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/sugar</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/dates</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/bakery</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/preserves</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/savoury-snacks</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/sea-food</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/agarbatti</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/cosmetics</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/non-foods</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/divers</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/ahmed</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/pataks</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/wines</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/about</loc><lastmod>2026-10-07</lastmod></url>\n  <url><loc>https://shamaonline.com/contact</loc><lastmod>2026-10-22</lastmod></url>\n  <url><loc>https://shamaonline.com/guide-riz-basmati-jasmin-gros</loc><lastmod>2026-10-22</lastmod></url>\n  <url><loc>https://shamaonline.com/guide-grossiste-alimentaire-france</loc><lastmod>2026-10-22</lastmod></url>\n</urlset>\n";
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300, must-revalidate',
          // Do not send a noindex directive on the XML sitemap.
          'Access-Control-Allow-Origin': '*'
        }
      });
    }

    if (url.pathname === '/robots.txt') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method not allowed', { status: 405, headers: { 'Allow': 'GET, HEAD' } });
      }
      const body = request.method === 'HEAD' ? null : "User-agent: *\nAllow: /\n\nSitemap: https://shamaonline.com/sitemap.xml\n";
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=300, must-revalidate',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }

    // Legacy links: preserve relevance with permanent redirects.
    const legacy = {'/home-1':'/','/home':'/','/index.html':'/','/products':'/catalogue','/products.html':'/catalogue','/catalog':'/catalogue','/shama-catalogue':'/catalogue'};
    const legacyPath = url.pathname.replace(/\/$/,'') || '/';
    if (legacy[legacyPath]) return Response.redirect(new URL(legacy[legacyPath], 'https://shamaonline.com').toString(), 301);

    if (url.pathname === '/teas' || url.pathname === '/teas/') {
      const target = new URL('https://shamaonline.com/tea');
      return Response.redirect(target.toString(), 301);
    }

    if (url.pathname === '/sugars' || url.pathname === '/sugars/') {
      const target = new URL('https://shamaonline.com/sugar');
      return Response.redirect(target.toString(), 301);
    }

    if (url.hostname === 'www.shamaonline.com') {
      const target = new URL(request.url);
      target.hostname = 'shamaonline.com';
      target.protocol = 'https:';
      return Response.redirect(target.toString(), 308);
    }

    const sources = VIDEO_SOURCES[url.pathname];

    if (sources) {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
            'Access-Control-Allow-Headers': 'Range'
          }
        });
      }
      if (request.method === 'GET' || request.method === 'HEAD') {
        return fetchVideo(request, sources);
      }
      return new Response('Method not allowed', { status: 405 });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    return withFreshHeaders(assetResponse, url);
  }
};
