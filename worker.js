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

const SHAMA_HEADER_CRITICAL = "<style id=\"shama-header-critical-20261203\">\n/* Stable first-paint header. Shama navy, ivory and muted gold. */\nhtml body[data-page] #site-header{--shama-header-height:88px;--shama-navy:#142743;--shama-gold:#b39759;min-height:var(--shama-header-height)!important;height:var(--shama-header-height)!important;box-sizing:border-box!important;background:#fff!important;margin:0!important;padding:0!important;position:sticky!important;top:0!important;z-index:10000!important;overflow:visible!important}\nhtml body[data-page] #site-header:empty{min-height:var(--shama-header-height)!important;background:#fff url('/assets/shama-logo.png?v=20261203-header2') no-repeat max(24px,calc((100vw - 1480px)/2)) center/142px 65px!important;border-bottom:1px solid #e6e9ed}\nhtml body[data-page] #site-header .announce{display:none!important}\nhtml body[data-page] #site-header .header{box-sizing:border-box!important;position:relative!important;top:auto!important;width:100%!important;height:var(--shama-header-height)!important;min-height:var(--shama-header-height)!important;padding:0!important;margin:0!important;background:#fff!important;border:0!important;border-top:3px solid var(--shama-gold)!important;border-bottom:1px solid #e6e9ed!important;box-shadow:0 2px 9px rgba(20,39,67,.045)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nhtml body[data-page] #site-header .nav-shell{box-sizing:border-box!important;width:min(1480px,calc(100% - 56px))!important;max-width:none!important;height:84px!important;min-height:84px!important;max-height:84px!important;padding:0!important;margin:0 auto!important;gap:clamp(12px,2.1vw,32px)!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;display:flex!important;align-items:center!important;justify-content:space-between!important;overflow:visible!important}\nhtml body[data-page] #site-header .nav-shell>.brand-studio{width:142px!important;min-width:142px!important;max-width:142px!important;height:68px!important;flex:0 0 142px!important;overflow:visible!important;padding:0!important;margin:0!important;background:none!important;box-shadow:none!important}\nhtml body[data-page] #site-header .brand-studio .official-logo-frame,html body[data-page] #site-header .brand-studio .official-logo-frame img{width:100%!important;height:100%!important;object-fit:contain!important;object-position:left center!important;transform:none!important}\n@media(min-width:921px){\n html body[data-page] #site-header .nav-shell>.navlinks{display:flex!important;position:static!important;inset:auto!important;flex:1 1 auto!important;min-width:0!important;height:84px!important;max-height:84px!important;width:auto!important;max-width:none!important;align-items:center!important;justify-content:flex-end!important;gap:clamp(10px,1.4vw,23px)!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}\n html body[data-page] #site-header .navlinks>a,html body[data-page] #site-header .navlinks .drop-label{font:700 14px/1.2 Arial,\"DM Sans\",sans-serif!important;letter-spacing:0!important;color:var(--shama-navy)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;position:relative!important;height:84px!important;white-space:nowrap!important;padding:0 2px!important;margin:0!important;background:transparent!important;border-radius:0!important;transition:color .15s ease!important}\n html body[data-page] #site-header .navlinks>a:hover,html body[data-page] #site-header .navlinks .drop:hover .drop-label,html body[data-page] #site-header .navlinks>a.active,html body[data-page] #site-header .navlinks>a.active span,html body[data-page=\"product\"] #site-header .navlinks .drop-label{color:#8c6f35!important}\n html body[data-page] #site-header .navlinks>a.active span:after{display:none!important}\n html body[data-page] #site-header .navlinks>a.active:after,html body[data-page=\"product\"] #site-header .navlinks .drop-label:after{content:\"\"!important;position:absolute!important;height:2px!important;bottom:0!important;left:0!important;right:0!important;border-radius:0!important;background:var(--shama-gold)!important}\n html body[data-page] #site-header .navlinks:not(:has(#shama-language-switch))::after{content:\"\";display:block;flex:0 0 72px;height:34px}\n html body[data-page] #site-header .navlinks:not(:has(#shama-header-search-toggle))::before{content:\"\";display:block;flex:0 0 40px;height:40px;order:99}\n html body[data-page] #site-header .navlinks>#shama-language-switch{order:98!important;margin:0!important;flex:0 0 72px!important;width:72px!important}\n html body[data-page] #site-header #shama-header-search-toggle{order:99!important;flex:0 0 40px!important}\n html body[data-page] #site-header .header-cta{height:44px!important;min-height:44px!important;min-width:128px!important;flex:0 0 128px!important;padding:0 14px!important;gap:10px!important;border-radius:7px!important;background:var(--shama-navy)!important;color:#fff!important;box-shadow:none!important;border:1px solid var(--shama-navy)!important;font:700 13px/1 Arial,\"DM Sans\",sans-serif!important;white-space:nowrap!important;transition:background .15s ease!important;transform:none!important}\n html body[data-page] #site-header .header-cta:hover{background:#203c62!important}\n html body[data-page] #site-header .header-cta b{width:auto!important;height:auto!important;background:none!important;border-radius:0!important;font-size:16px!important;color:#e5c986!important}\n html body[data-page] #site-header .nav-shell>.mobile-toggle,html body[data-page] #site-header .nav-shell>.shama-mobile-actions{display:none!important}\n html body[data-page] #site-header .nav-shell .drop .mega-menu{top:calc(100% - 1px)!important;border:1px solid #e4e8ec!important;border-radius:12px!important;background:#fff!important;box-shadow:0 12px 36px rgba(20,39,67,.13)!important}\n html body[data-page] #site-header .mega-grid>a{border-radius:6px!important;background:#f7f8fa!important}\n html body[data-page] #site-header .mega-grid>a:hover{background:#f5f1e7!important}\n html body[data-page] #site-header .mega-grid b,html body[data-page] #site-header .mega-grid i,html body[data-page] #site-header .mega-head a,html body[data-page] #site-header .mega-foot a{color:#8c6f35!important}\n}\nhtml body[data-page] #site-header #shama-language-switch{display:flex!important;align-items:center!important;justify-content:center!important;position:static!important;inset:auto!important;transform:none!important;padding:3px!important;gap:1px!important;border:1px solid #dfe4e8!important;border-radius:7px!important;background:#fff!important;box-shadow:none!important;backdrop-filter:none!important;height:34px!important}\nhtml body[data-page] #site-header #shama-language-switch button{font:700 11px/1 Arial,sans-serif!important;min-width:30px!important;padding:7px 5px!important;border-radius:4px!important;color:var(--shama-navy)!important}\nhtml body[data-page] #site-header #shama-language-switch button.active{background:var(--shama-navy)!important;color:#fff!important}\nhtml body[data-page] #site-header .shama-search-trigger{width:40px!important;min-width:40px!important;height:40px!important;border:1px solid #e1e5e9!important;border-radius:7px!important;background:#fff!important;color:var(--shama-navy)!important;box-shadow:none!important;transform:none!important}\nhtml body[data-page] #site-header .shama-search-trigger:hover{background:#f5f6f8!important}\nhtml body[data-page] #site-header a:focus-visible,html body[data-page] #site-header button:focus-visible{outline:2px solid var(--shama-gold)!important;outline-offset:3px!important}\n@media(min-width:921px) and (max-width:1200px){\n html body[data-page] #site-header .nav-shell{width:calc(100% - 32px)!important;gap:12px!important}\n html body[data-page] #site-header .nav-shell>.brand-studio{width:108px!important;min-width:108px!important;max-width:108px!important;flex-basis:108px!important}\n html body[data-page] #site-header .nav-shell>.navlinks{gap:10px!important}\n html body[data-page] #site-header .navlinks>a,html body[data-page] #site-header .navlinks .drop-label{font-size:12px!important;padding:0!important}\n html body[data-page] #site-header .header-cta{min-width:106px!important;flex-basis:106px!important;padding:0 9px!important}\n}\n@media(max-width:920px){\n html body[data-page] #site-header{--shama-header-height:74px;position:relative!important;z-index:2147482000!important}\n html body[data-page] #site-header:empty{background-size:108px 54px!important;background-position:16px center!important}\n html body[data-page] #site-header .nav-shell{width:calc(100% - 28px)!important;height:70px!important;min-height:70px!important;max-height:70px!important;gap:8px!important}\n html body[data-page] #site-header .nav-shell>.brand-studio,html body[data-page] #site-header .nav-shell>[data-shama-mobile-brand=\"1\"]{width:108px!important;min-width:108px!important;max-width:108px!important;height:56px!important;flex:0 0 108px!important;margin-right:auto!important}\n html body[data-page] #site-header .nav-shell>.navlinks,html body[data-page] #site-header .nav-shell>.navlinks.open,html body[data-page] #site-header .nav-shell>.navlinks.mobile-nav-open,html body[data-page] #site-header .nav-shell>.header-cta,html body[data-page] #site-header .mega-menu{display:none!important;visibility:hidden!important;pointer-events:none!important}\n html body[data-page] #site-header .nav-shell>.shama-mobile-actions{display:flex!important;flex:0 0 auto!important;width:auto!important;max-width:none!important;gap:6px!important;align-items:center!important;justify-content:flex-end!important;margin-left:auto!important}\n html body[data-page] #site-header .shama-mobile-actions #shama-language-switch{height:34px!important;padding:2px!important;gap:0!important;border-radius:7px!important}\n html body[data-page] #site-header .shama-mobile-actions #shama-language-switch button{min-width:26px!important;padding:6px 5px!important;font-size:10px!important}\n html body[data-page] #site-header .nav-shell .mobile-toggle{display:flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:60px!important;min-width:60px!important;height:40px!important;flex:0 0 60px!important;padding:0 6px!important;border-radius:7px!important;background:var(--shama-navy)!important;border:1px solid var(--shama-navy)!important;box-shadow:none!important;transform:none!important;color:#fff!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-icon{color:#fff!important;width:17px!important;height:17px!important}\n html body[data-page] #site-header .mobile-toggle .smn-toggle-label{font-size:9px!important;letter-spacing:0!important}\n html body[data-page] #site-header .shama-mobile-actions .shama-search-trigger{width:34px!important;min-width:34px!important;height:38px!important}\n}\n@media(max-width:360px){html body[data-page] #site-header .nav-shell{width:calc(100% - 18px)!important;gap:4px!important}html body[data-page] #site-header .nav-shell>.brand-studio,html body[data-page] #site-header .nav-shell>[data-shama-mobile-brand=\"1\"]{width:90px!important;min-width:90px!important;max-width:90px!important;flex-basis:90px!important}html body[data-page] #site-header .nav-shell>.shama-mobile-actions{gap:4px!important}}\n@media(prefers-reduced-motion:reduce){html body[data-page] #site-header *{transition:none!important;animation:none!important}}\n\n\n/* Larger full-bleed menu thumbnails with a viewport-safe, scrollable panel. */\n@media(min-width:921px){\n html body[data-page] #site-header .nav-shell .drop .mega-menu{\n  position:fixed!important;top:var(--shama-header-height,88px)!important;\n  left:50%!important;right:auto!important;bottom:auto!important;\n  width:min(1080px,calc(100vw - 40px))!important;max-width:calc(100vw - 40px)!important;\n  max-height:calc(100vh - var(--shama-header-height,88px) - 16px)!important;\n  max-height:calc(100dvh - var(--shama-header-height,88px) - 16px)!important;\n  box-sizing:border-box!important;padding:16px!important;overflow-x:hidden!important;\n  overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin;\n  margin:0!important;backdrop-filter:none!important;\n }\n html body[data-page] #site-header .nav-shell .mega-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important;align-items:stretch!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a{\n  display:grid!important;grid-template-columns:76px 18px minmax(0,1fr) 13px!important;\n  grid-template-rows:minmax(76px,auto)!important;grid-auto-flow:row!important;\n  column-gap:9px!important;row-gap:0!important;align-content:center!important;\n  align-items:start!important;justify-items:start!important;box-sizing:border-box!important;\n  min-width:0!important;min-height:96px!important;padding:10px!important;transform:none!important;\n }\n html body[data-page] #site-header .nav-shell .mega-grid>a>.mega-product-thumb{\n  grid-column:1!important;grid-row:1!important;display:block!important;position:relative!important;\n  width:76px!important;height:76px!important;min-width:76px!important;max-width:76px!important;\n  aspect-ratio:1!important;padding:0!important;margin:0!important;overflow:hidden!important;\n  border:0!important;border-radius:6px!important;align-self:center!important;\n  background:#f0eee8!important;box-shadow:none!important;\n }\n html body[data-page] #site-header .nav-shell .mega-grid>a>.mega-product-thumb img{\n  display:block!important;position:absolute!important;inset:0!important;\n  width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;\n  object-fit:cover!important;object-position:center!important;box-sizing:border-box!important;\n  border:0!important;border-radius:0!important;padding:0!important;margin:0!important;transform:none!important;\n }\n html body[data-page] #site-header .nav-shell .mega-grid>a>b{grid-column:2!important;grid-row:1!important;align-self:start!important;justify-self:start!important;min-width:18px!important;width:18px!important;margin:2px 0 0!important;padding:0!important;font:800 11px/1.3 Manrope,Arial,sans-serif!important;text-align:left!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a>span:not(.mega-product-thumb){grid-column:3!important;grid-row:1!important;display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:0!important;align-self:start!important;text-align:left!important;overflow:hidden!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a>span:not(.mega-product-thumb)>strong{margin:0!important;line-height:1.25!important;text-align:left!important;white-space:normal!important;overflow-wrap:anywhere!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a>span:not(.mega-product-thumb)>small{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal!important;line-height:1.3!important;max-height:2.6em;overflow:hidden!important;text-overflow:ellipsis!important;width:100%!important;margin:5px 0 0!important;text-align:left!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a>i{grid-column:4!important;grid-row:1!important;align-self:end!important;justify-self:end!important;margin:0!important;padding:0!important;line-height:14px!important}\n}\n@media(min-width:921px) and (max-width:1080px){\n html body[data-page] #site-header .nav-shell .mega-grid>a{grid-template-columns:66px 17px minmax(0,1fr) 11px!important;grid-template-rows:minmax(66px,auto)!important;min-height:86px!important;padding:9px!important;column-gap:6px!important}\n html body[data-page] #site-header .nav-shell .mega-grid>a>.mega-product-thumb{width:66px!important;height:66px!important;min-width:66px!important;max-width:66px!important}\n}\n</style>";
const SHAMA_EARLY_STYLES = [["logo.css","20260721-20"],["footer-premium-20261020.css","20261204-legal1"],["modern.css","20260721-14"],["fix.css","20260721-14"],["showcase.css","20260721-14"],["showcase-fix.css","20260721-14"],["flavour-map.css","20260721-14"],["about-studio.css","20260721-14"],["catalogue-studio.css","20260721-14"],["header-studio.css","20260721-14"],["contact-studio.css","20260721-14"],["cart-studio.css","20260721-14"]];
const PREPAINT_HEAD = `<style id="shama-prepaint">html{background:#fffdf8}</style><script id="shama-prepaint-script">document.documentElement.classList.add('shama-ready');</script>`;
const MOBILE_NAV_CRITICAL_HEAD = `<style id="shama-mobile-nav-critical">@media(max-width:920px){#site-header .nav-shell>.navlinks,#site-header .nav-shell>.navlinks.open,#site-header .nav-shell>.navlinks.mobile-nav-open{display:none!important;width:0!important;height:0!important;min-width:0!important;min-height:0!important;max-width:0!important;max-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:transparent!important;overflow:hidden!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}#site-header .mega-menu{display:none!important}#site-header,#site-header .header,#site-header .nav-shell{margin-bottom:0!important}.mobile-toggle{pointer-events:auto!important;touch-action:manipulation!important}}</style>`;
const GLOBAL_MOBILE_NAV = `<script id="shama-global-mobile-nav" src="/mobile-nav-20260912-v3.js?v=20261020-shama-order2" defer></script>`;
const GLOBAL_HEADER_CONTROLS = `<script id="shama-global-header-controls" src="/header-controls-fix-20260912.js?v=20261203-header5-white" defer></script>`;
const GLOBAL_MEGA_MENU_HOVER = `<script id="shama-global-mega-menu-hover" src="/mega-menu-hover-fix-20260917.js?v=20260917-1" defer></script>`;
const GLOBAL_MEGA_MENU_THUMBNAILS = `<script id="shama-global-mega-menu-thumbnails" src="/mega-menu-thumbnails-20261003.js?v=20261005-wines1" defer></script>`;
const GLOBAL_PRODUCT_SEARCH_JS = `<script id="shama-global-product-search" src="/header-product-search-20261002.js?v=20261203-header5-white" defer></script>`;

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

/* Restore category names beneath the full square artwork at every viewport. */
body[data-page="home"] .category-reels.category-images-only .reels-track{align-items:start!important}
body[data-page="home"] .category-reels.category-images-only .reel-card{display:flex!important;flex-direction:column!important;aspect-ratio:auto!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:hidden!important}
body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-media{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:0 0 auto!important}
body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy{position:relative!important;inset:auto!important;display:flex!important;visibility:visible!important;opacity:1!important;transform:none!important;flex:0 0 auto!important;width:100%!important;height:auto!important;min-height:56px!important;max-height:none!important;box-sizing:border-box!important;padding:10px 12px!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;background:#172a55!important;color:white!important;z-index:6!important;border-radius:0!important}
body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy>strong{display:block!important;visibility:visible!important;opacity:1!important;transform:none!important;flex:1 1 auto!important;min-width:0!important;max-width:none!important;color:#fff!important;font:800 clamp(13px,1.3vw,17px)/1.25 Manrope,Arial,sans-serif!important;white-space:normal!important;text-shadow:none!important}
body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy>em{display:inline-flex!important;visibility:visible!important;opacity:1!important;transform:none!important;flex:0 0 auto!important;max-width:none!important;font:700 9px/1.2 Manrope,Arial,sans-serif!important;background:#fff!important;color:#172a55!important;padding:8px!important;white-space:nowrap!important}
@media(max-width:700px){body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy{min-height:56px!important;padding:8px!important;flex-wrap:wrap!important}body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy>strong{font-size:13px!important;flex-basis:100%!important}body[data-page="home"] .category-reels.category-images-only .reel-card>.reel-copy>em{font-size:8px!important;padding:5px 7px!important}}

/* Full-bleed homepage catalogue artwork: no letterboxing, grey side strips,
   fake white inner frames or category-specific side patches. Keep the label row. */
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static{
  box-sizing:border-box!important;
  display:flex!important;flex-direction:column!important;align-items:stretch!important;
  height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;
  margin:0!important;padding:0!important;gap:0!important;
  border:0!important;outline:0!important;border-radius:18px!important;overflow:hidden!important;
  background:#172a55!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static::before,body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static::after{
  content:none!important;display:none!important;animation:none!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-media{
  box-sizing:border-box!important;position:relative!important;inset:auto!important;
  display:block!important;width:100%!important;min-width:0!important;max-width:none!important;
  height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1/1!important;
  flex:0 0 auto!important;align-self:stretch!important;
  padding:0!important;margin:0!important;border:0!important;outline:0!important;border-radius:0!important;
  background:#172a55!important;overflow:hidden!important;isolation:isolate!important;box-shadow:none!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-media::before,
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-media::after,
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static[href="frozen.html"]>.reel-media::after{
  content:none!important;display:none!important;background:none!important;border:0!important;box-shadow:none!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-media>img{
  box-sizing:border-box!important;position:absolute!important;inset:0!important;
  display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;
  padding:0!important;margin:0!important;border:0!important;border-radius:0!important;
  object-fit:cover!important;object-position:center center!important;transform:none!important;
  background:none!important;box-shadow:none!important;z-index:1!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-number{z-index:7!important}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy{
  flex:0 0 auto!important;box-sizing:border-box!important;width:100%!important;min-height:56px!important;
  position:relative!important;inset:auto!important;display:flex!important;visibility:visible!important;
  opacity:1!important;transform:none!important;margin:0!important;border:0!important;border-radius:0!important;
}
@media(max-width:700px){
  body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static{border-radius:14px!important}
}

/* Warm ivory category captions: keep the approved edge-to-edge artwork. */
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static{background:#fffdf8!important}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy{
  background:#fffdf8!important;color:#142743!important;
  border-top:1px solid rgba(139,109,53,.13)!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy>strong{
  color:#142743!important;text-shadow:none!important;
  font-weight:800!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy>em{
  color:#80632e!important;background:transparent!important;
  border:0!important;border-radius:0!important;box-shadow:none!important;
  padding:4px 0!important;font-size:10px!important;
  font-weight:700!important;letter-spacing:0!important;
}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy>em::after{content:none!important;display:none!important}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static:hover>.reel-copy{background:#f5f0e5!important}
body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static:hover>.reel-copy>em{color:#60471c!important;text-decoration:underline!important;text-underline-offset:3px!important}
@media(max-width:700px){
 body[data-page="home"] .category-reels.category-images-only .reel-card.reel-static>.reel-copy>em{width:auto!important;height:auto!important;max-width:none!important;flex:0 0 auto!important;font-size:9px!important;padding:0!important}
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
  headers.set('X-Shama-Release', '20261204-storefront3');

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
      if (simple && !html.includes('id="product-simple-style"') && !html.includes("id='product-simple-style'")) {
        html = html.replace(/<\/head>/i, '<link id="product-simple-style" rel="stylesheet" href="/product-simple.css?v=20261204-menu-large1"></head>');
      }
      if (simple) html = html.replace(/(product-simple\.css)(?:\?v=[^"'<>\s]+)?/gi, '$1?v=20261204-menu-large1');

      if (!html.includes('id="shama-header-critical-20261203"')) html = html.replace(/<\/head>/i, '<link rel="preload" as="image" href="/assets/shama-logo.png?v=20261203-header2">'+early+SHAMA_HEADER_CRITICAL+ready+'</head>');
      html = html.replace(/(<script\b[^>]*\bsrc=["'](?:\/)?script\.js)(?:\?[^"']*)?(["'])/gi, '$1?v=20261204-storefront3$2');
      html = html.replace(/(<script\b[^>]*\bsrc=["'](?:\/)?translation\.js)(?:\?[^"']*)?(["'])/gi, '$1?v=20261204-compact-card1$2');
      html = html.replace(/(footer-premium-20261020\.css)(?:\?v=[^"'<>\s]+)?/gi, '$1?v=20261204-legal1');
    }

    // Force the latest product detail/lightbox build on every catalogue page.
    html = html.replace(/product-simple\.js(?:\?v=[^"'<>\s]+)?/gi, 'product-simple.js?v=20261204-menu-large1');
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
    if (response.ok && !requestUrl.searchParams.has('menu-source') && /<body\b/i.test(html)) {
      html = html.replace(/<\/head>/i, () => "<style>#site-header,.range-nav{display:none!important}#shama-market-header{position:relative;z-index:80;background:#142743;border-bottom:3px solid #b69b60;color:white;font:700 15px/1.35 Manrope,Arial,sans-serif}#shama-market-header [hidden],#shama-market-header [lang=fr],html[lang^=fr] #shama-market-header [lang=en]{display:none!important}html[lang^=fr] #shama-market-header [lang=fr]{display:inline!important}#shama-market-header a,#shama-market-header button{color:inherit;font:inherit;text-decoration:none;background:transparent;border:0;cursor:pointer}#shama-market-header :focus-visible{outline:3px solid #c5a767;outline-offset:2px}.market-row{width:min(1500px,96%);margin:auto;display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:82px}.market-logo{display:flex;align-items:center;width:176px;height:78px;overflow:visible}.market-logo img{width:100%;height:100%;min-height:0;object-fit:contain;transform:scale(1.15)}.market-row nav,.market-actions{display:flex;align-items:center;gap:clamp(10px,1.5vw,25px)}.market-row nav>*{padding:10px 0}.market-actions>a{border:1px solid #ac9568!important;padding:9px;border-radius:6px}#market-panel{position:absolute;top:100%;width:100%;background:#fcfaf5;color:#142743;box-shadow:0 14px 32px #14274335;display:grid;grid-template-columns:minmax(170px,23%) 1fr;gap:22px;padding:18px max(3vw,12px);box-sizing:border-box}#market-panel aside,.market-results{max-height:62vh;overflow:auto;overscroll-behavior:contain}#market-panel aside button{display:block;width:100%;text-align:left;padding:10px;border-bottom:1px solid #dedbd3}#market-panel aside [aria-pressed=true]{background:#ede7d7}.market-overview,.market-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px}.market-list{grid-template-columns:repeat(3,minmax(0,1fr))!important}.market-results a{display:block}.market-results img{width:100%;aspect-ratio:1;object-fit:contain;background:white;border-radius:7px;margin-bottom:5px}.market-results iframe{display:none}@media(max-width:900px){.market-row{flex-wrap:wrap;gap:4px;padding:4px 0}.market-logo{width:115px;height:61px}.market-row nav{order:3;width:100%;overflow:auto;justify-content:space-between;font-size:13px;gap:16px;white-space:nowrap}.market-actions{margin-left:auto;font-size:13px}#market-panel{grid-template-columns:minmax(105px,33%) 1fr;gap:8px}.market-overview,.market-list{grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:8px}}</style></head>");
      html = html.replace(/<body\b[^>]*>/i, tag => tag + "<header id=\"shama-market-header\"><div class=\"market-row\"><a class=\"market-logo\" href=\"/\"><img src=\"/assets/shama-logo.png\" alt=\"Shama International\"></a><nav aria-label=\"Navigation\"><a href=\"/\"><span lang=\"en\">Home</span><span lang=\"fr\">Accueil</span></a><a href=\"/about\"><span lang=\"en\">About us</span><span lang=\"fr\">À propos</span></a><a href=\"/catalogue\"><span lang=\"en\">Catalogue</span><span lang=\"fr\">Catalogue</span></a><a href=\"/brands\"><span lang=\"en\">Brands</span><span lang=\"fr\">Marques</span></a><button type=\"button\" id=\"market-products\" aria-controls=\"market-panel\" aria-expanded=\"false\"><span lang=\"en\">Products</span><span lang=\"fr\">Produits</span> ▾</button><a href=\"/contact\"><span lang=\"en\">Contact</span><span lang=\"fr\">Contact</span></a></nav><div class=\"market-actions\"><form id=\"market-search-form\" role=\"search\"><input id=\"market-search-input\" type=\"search\" autocomplete=\"off\" placeholder=\"Search products...\" aria-label=\"Search products\"><button type=\"submit\" id=\"market-search\" aria-label=\"Search products\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" aria-hidden=\"true\"><circle cx=\"10.8\" cy=\"10.8\" r=\"6.7\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M16 16l4.4 4.4\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg></button></form><button type=\"button\" id=\"market-language\"><span lang=\"en\">FR</span><span lang=\"fr\">EN</span></button><a href=\"/contact\"><span lang=\"en\">Bulk order</span><span lang=\"fr\">Commande pro</span></a></div></div><section id=\"market-panel\" hidden><aside><button data-all type=\"button\"><span lang=\"en\">All categories</span><span lang=\"fr\">Toutes les catégories</span></button><button type=\"button\" data-category-url=\"/rice\"><span lang=\"en\">Rice</span><span lang=\"fr\">Riz</span></button><button type=\"button\" data-category-url=\"/spices\"><span lang=\"en\">Spices</span><span lang=\"fr\">Épices</span></button><button type=\"button\" data-category-url=\"/flour-lentiles\"><span lang=\"en\">Flour &amp; Lentiles</span><span lang=\"fr\">Farines &amp; lentilles</span></button><button type=\"button\" data-category-url=\"/frozen\"><span lang=\"en\">Frozen</span><span lang=\"fr\">Surgelés</span></button><button type=\"button\" data-category-url=\"/beverages\"><span lang=\"en\">Beverages</span><span lang=\"fr\">Boissons</span></button><button type=\"button\" data-category-url=\"/oils\"><span lang=\"en\">Oils</span><span lang=\"fr\">Huiles</span></button><button type=\"button\" data-category-url=\"/dates\"><span lang=\"en\">Dates</span><span lang=\"fr\">Dattes</span></button><button type=\"button\" data-category-url=\"/sauces-pastes\"><span lang=\"en\">Sauces, Pickles &amp; Pastes</span><span lang=\"fr\">Sauces, pickles &amp; pâtes</span></button><button type=\"button\" data-category-url=\"/miscellaneous\"><span lang=\"en\">Miscellaneous</span><span lang=\"fr\">Divers</span></button><button type=\"button\" data-category-url=\"/tea\"><span lang=\"en\">Tea</span><span lang=\"fr\">Thé</span></button><button type=\"button\" data-category-url=\"/sugar\"><span lang=\"en\">Sugar</span><span lang=\"fr\">Sucre</span></button><button type=\"button\" data-category-url=\"/dry-fruits\"><span lang=\"en\">Dry Fruits</span><span lang=\"fr\">Fruits secs</span></button><button type=\"button\" data-category-url=\"/laziza\"><span lang=\"en\">Laziza</span><span lang=\"fr\">Laziza</span></button><button type=\"button\" data-category-url=\"/ahmed\"><span lang=\"en\">Ahmed</span><span lang=\"fr\">Ahmed</span></button><button type=\"button\" data-category-url=\"/agarbatti\"><span lang=\"en\">Agarbatti</span><span lang=\"fr\">Encens</span></button><button type=\"button\" data-category-url=\"/pataks\"><span lang=\"en\">Pataks</span><span lang=\"fr\">Pataks</span></button><button type=\"button\" data-category-url=\"/cosmetics\"><span lang=\"en\">Cosmetics</span><span lang=\"fr\">Cosmétiques</span></button><button type=\"button\" data-category-url=\"/non-foods\"><span lang=\"en\">Non Foods</span><span lang=\"fr\">Non alimentaire</span></button><button type=\"button\" data-category-url=\"/divers\"><span lang=\"en\">Divers</span><span lang=\"fr\">Divers</span></button><button type=\"button\" data-category-url=\"/preserves\"><span lang=\"en\">Preserves</span><span lang=\"fr\">Conserves</span></button><button type=\"button\" data-category-url=\"/sea-food\"><span lang=\"en\">Sea Food</span><span lang=\"fr\">Produits de la mer</span></button><button type=\"button\" data-category-url=\"/savoury-snacks\"><span lang=\"en\">Savoury Snacks</span><span lang=\"fr\">Snacks salés</span></button><button type=\"button\" data-category-url=\"/bakery\"><span lang=\"en\">Bakery</span><span lang=\"fr\">Biscuiterie</span></button><button type=\"button\" data-category-url=\"/wines\"><span lang=\"en\">Wines</span><span lang=\"fr\">Vins</span></button></aside><div class=\"market-results\"><div class=\"market-overview\"><a href=\"/rice.html\"><img src=\"/assets/rice/shama-super-kernal-par-boiled-sella-rice-5kg.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Rice</span><span lang=\"fr\">Riz</span></a><a href=\"/spices.html\"><img src=\"/assets/spices/shama-garam-masala-powder.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Spices</span><span lang=\"fr\">Épices</span></a><a href=\"/flour-lentiles.html\"><img src=\"/assets/flour/shama-wheat-flour-t55-1kg.webp?v=20261019-flour-newzip-v2\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Flour &amp; Lentiles</span><span lang=\"fr\">Farines &amp; lentilles</span></a><a href=\"/frozen.html\"><img src=\"/assets/cloudinary-shama/frozen/mazedar-potato-samosa-20pcs-64cf364138f4.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Frozen</span><span lang=\"fr\">Surgelés</span></a><a href=\"/beverages.html\"><img src=\"/assets/beverages/shama-basil-seed-drink-watermelon.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Beverages</span><span lang=\"fr\">Boissons</span></a><a href=\"/oils.html\"><img src=\"/assets/cloudinary-shama/oils/shama-sunflower-oil-5ltr-8ba69b6f8d48.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Oils</span><span lang=\"fr\">Huiles</span></a><a href=\"/dates.html\"><img src=\"/assets/cloudinary-shama/dates/shama-ajwa-dates-800g-734a417a7b85.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Dates</span><span lang=\"fr\">Dattes</span></a><a href=\"/sauces-pastes.html\"><img src=\"/assets/category-covers/sauces-pickles-pastes-ginger-garlic-original-20261021.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Sauces, Pickles &amp; Pastes</span><span lang=\"fr\">Sauces, pickles &amp; pâtes</span></a><a href=\"/miscellaneous.html\"><img src=\"/assets/cloudinary-shama/miscellaneous/shama-hing-jeera-roasted-chana-400g-559221bf1fd9.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Miscellaneous</span><span lang=\"fr\">Divers</span></a><a href=\"/tea.html\"><img src=\"/assets/cloudinary-shama/tea/shama-premium-gold-tea-500g-ebda47ccc9c3.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Tea</span><span lang=\"fr\">Thé</span></a><a href=\"/sugar.html\"><img src=\"/assets/cloudinary-shama/sugar/shama-desi-shakkar-500g-53dad935a769.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Sugar</span><span lang=\"fr\">Sucre</span></a><a href=\"/dry-fruits.html\"><img src=\"/assets/cloudinary-shama/dry-fruits/shama-raw-almonds-100gm-c0af9f54eee6.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Dry Fruits</span><span lang=\"fr\">Fruits secs</span></a><a href=\"/laziza.html\"><img src=\"/assets/cloudinary-shama/laziza/spices/laziza-biryani-masala-100g-0f3666d7ad74.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Laziza</span><span lang=\"fr\">Laziza</span></a><a href=\"/ahmed.html\"><img src=\"/assets/cloudinary-shama/ahmed/ahmed-tamarind-sauce-300g-cc9749dc5eae.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Ahmed</span><span lang=\"fr\">Ahmed</span></a><a href=\"/agarbatti.html\"><img src=\"/assets/cloudinary-shama/agarbatti/metro-3-in-1-d280559e490a.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Agarbatti</span><span lang=\"fr\">Encens</span></a><a href=\"/pataks.html\"><img src=\"/assets/cloudinary-shama/pataks/patak-biryani-paste-2-3kg-71b7763e2b43.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Pataks</span><span lang=\"fr\">Pataks</span></a><a href=\"/cosmetics.html\"><img src=\"/assets/cloudinary-shama/cosmetics/johnson-s-baby-oil-200ml-96548335b7a7.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Cosmetics</span><span lang=\"fr\">Cosmétiques</span></a><a href=\"/non-foods.html\"><img src=\"/assets/cloudinary-shama/non-foods/shahi-charcoal-tandoor-11c-size-1-b0fd2000467a.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Non Foods</span><span lang=\"fr\">Non alimentaire</span></a><a href=\"/divers.html\"><img src=\"/assets/cloudinary-shama/divers/telephone-isabgul-200g-4b4d290c8270.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Divers</span><span lang=\"fr\">Divers</span></a><a href=\"/preserves.html\"><img src=\"/assets/preserves/shama-kesar-mango-plup-kesar.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Preserves</span><span lang=\"fr\">Conserves</span></a><a href=\"/sea-food.html\"><img src=\"/assets/cloudinary-shama/sea-food/gambas-8-12-fdb47ab466a9.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Sea Food</span><span lang=\"fr\">Produits de la mer</span></a><a href=\"/savoury-snacks.html\"><img src=\"/assets/cloudinary-shama/savoury-snacks/shama-roasted-corn-salted-400g-3ce5d27e8c46.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Savoury Snacks</span><span lang=\"fr\">Snacks salés</span></a><a href=\"/bakery.html\"><img src=\"/assets/cloudinary-shama/bakery/cake-rusk-coconut-750g-ac4d5d28489c.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Bakery</span><span lang=\"fr\">Biscuiterie</span></a><a href=\"/wines.html\"><img src=\"/assets/cloudinary-shama/wines/grover-wine-red-alc-13-5-vol-75cl-cee439b127e9.webp\" loading=\"lazy\" alt=\"\"><span lang=\"en\">Wines</span><span lang=\"fr\">Vins</span></a></div><div class=\"market-list\" hidden></div></div></section></header>");
      html = html.replace(/<\/body>/i, () => "<script>(function marketMenu(){\nconst root=document.getElementById('shama-market-header'), panel=root.querySelector('#market-panel'), trigger=root.querySelector('#market-products'),overview=root.querySelector('.market-overview'),list=root.querySelector('.market-list'),all=root.querySelector('[data-all]');\nlet frame,observer,selected,timer;\nfunction closeFrame(){clearTimeout(timer);observer?.disconnect();frame?.remove();frame=null}\nfunction select(button){if(selected===button)return;selected=button;closeFrame();for(const b of panel.querySelectorAll('aside button'))b.setAttribute('aria-pressed',String(button===b));overview.hidden=button!==all;list.hidden=button===all;list.replaceChildren();root.querySelector('.market-results').scrollTop=0;if(button===all)return;\n const url=button.dataset.categoryUrl;const link=document.createElement('a');link.href=url;link.innerHTML=button.innerHTML;list.append(link);\n timer=setTimeout(()=>{const source=document.createElement('iframe');frame=source;source.title=button.innerText;source.hidden=true;source.onload=()=>{if(frame!==source)return;const doc=source.contentDocument;if(!doc)return;\n function update(){const items=Array.from(doc.querySelectorAll('#page-content .simple-product-card,#page-content .product-card,#page-content .runway-row'));const fragment=document.createDocumentFragment(),seen=new Set();for(const item of items){const title=item.querySelector('h3,h2,[data-product]')?.textContent.trim(),photo=item.querySelector('img');if(!title||seen.has(title))continue;seen.add(title);const a=document.createElement('a');a.href=url+'?product='+encodeURIComponent(title);if(photo){const img=document.createElement('img');img.src=photo.getAttribute('data-src')||photo.currentSrc||photo.src;img.loading='lazy';img.alt='';a.append(img)}a.append(title);fragment.append(a);if(seen.size===3)break}if(fragment.childElementCount)list.replaceChildren(fragment)}\n update();observer=new MutationObserver(update);const main=doc.querySelector('#page-content');if(main)observer.observe(main,{childList:true,subtree:true});};source.src=url+'?menu-source=1';root.querySelector('.market-results').append(source)},140)}\nfunction open(on){panel.hidden=!on;trigger.setAttribute('aria-expanded',String(on));if(on)select(all);else{closeFrame();selected=null}}\ntrigger.onclick=()=>open(panel.hidden);for(const b of panel.querySelectorAll('aside button')){b.onclick=()=>select(b);b.onpointerenter=e=>{if(e.pointerType==='mouse')select(b)}}\ndocument.addEventListener('click',e=>{if(!root.contains(e.target))open(false)});root.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);trigger.focus()}});root.addEventListener('focusout',e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))open(false)});\nconst searchForm=root.querySelector('#market-search-form'),searchField=root.querySelector('#market-search-input');function localizeSearch(){const french=document.documentElement.lang.startsWith('fr');const label=french?'Rechercher des produits':'Search products';searchField.placeholder=label+'...';searchField.setAttribute('aria-label',label);root.querySelector('#market-search').setAttribute('aria-label',label)}localizeSearch();new MutationObserver(localizeSearch).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});searchForm.addEventListener('submit',e=>{e.preventDefault();const value=searchField.value.trim();const b=document.getElementById('shama-header-search-toggle')||document.getElementById('shama-mobile-search-toggle');if(b)b.click();else document.dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true,cancelable:true}));const input=document.getElementById('shama-product-search-input');if(input&&document.getElementById('shama-product-search')?.classList.contains('open')){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));requestAnimationFrame(()=>{input.focus();input.setSelectionRange?.(value.length,value.length)})}else location.href='/catalogue#catalogue-search-input'});\nroot.querySelector('#market-language').onclick=()=>{const next=document.documentElement.lang.startsWith('fr')?'en':'fr';const b=[...document.querySelectorAll('#shama-language-switch button')].find(x=>x.textContent.trim().toLowerCase()===next);if(b)b.click();else{localStorage.setItem('shama-language',next);document.documentElement.lang=next}};\n})();</script></body>");
    }
    html=html.replace('brands-globe-v3-20261020.js?v=icon-controls-20261020','brands-globe-v3-20261020.js?v=compact-globe-2');
    // Keep product category headings, but remove large promotional banners sitewide.
    // Scoped to data-page="product" so homepage, catalogue, brands and other heroes are unaffected.
    if (/<body\b[^>]*\bdata-page=["']product["']/i.test(html) && !html.includes('id="shama-category-no-banner-20261215"')) {
      html = html.replace(/<\/head>/i, () => "<style id=\"shama-category-no-banner-20261215\">\n/* All product categories: no promotional hero, just a compact accessible heading. */\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero{display:block!important;position:relative!important;isolation:auto!important;min-height:0!important;height:auto!important;max-height:none!important;padding:0!important;margin:0!important;background:none!important;background-image:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;overflow:visible!important;color:#142743!important;text-align:left!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero::before,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero::after,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero video,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero .category-product-hero-video,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero .category-product-hero-shade,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero .eyebrow,html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero p{display:none!important;content:none!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero>.wrap{display:block!important;position:relative!important;box-sizing:border-box!important;width:min(1180px,calc(100% - 40px))!important;max-width:1180px!important;min-height:0!important;height:auto!important;margin:0 auto!important;padding:22px 0 6px!important;transform:none!important;text-align:left!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero .crumbs{display:block!important;position:static!important;margin:0 0 8px!important;padding:0!important;font-size:12px!important;line-height:1.5!important;color:#566579!important;text-shadow:none!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero .crumbs a{color:#566579!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero h1{display:block!important;position:static!important;max-width:none!important;margin:0!important;padding:0!important;font-size:clamp(24px,3vw,36px)!important;line-height:1.2!important;letter-spacing:-.025em!important;color:#142743!important;text-shadow:none!important;transform:none!important;animation:none!important}\nhtml body[data-page=\"product\"][data-category] #page-content#page-content .page-hero + .simple-catalogue{padding-top:18px!important}\n@media(max-width:600px){html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero>.wrap{width:calc(100% - 32px)!important;padding:16px 0 4px!important}html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero + .simple-catalogue{padding-top:12px!important}}\n</style>" + '</head>');
    }
    // Sidebar filters for product pages, not for embedded mega-menu previews.
    if (/<body\b[^>]*\bdata-page=["']product["']/i.test(html) && !requestUrl.searchParams.has('menu-source') && !html.includes('id="shama-sidebar-filters-20261215"')) {
      html = html.replace(/<\/head>/i, () => "<style id=\"shama-sidebar-filters-20261215\">\nhtml body[data-page=\"product\"] #page-content#page-content .page-hero>.wrap{width:min(1440px,calc(100% - 64px))!important;max-width:1440px!important}\nhtml body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{display:grid!important;grid-template-columns:244px minmax(0,1fr)!important;gap:0 32px!important;align-items:start!important;width:min(1440px,calc(100% - 64px))!important;max-width:1440px!important;margin:0 auto!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>*{grid-column:2;min-width:0}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{grid-column:1;grid-row:1/span 100;background:#fff;border:1px solid #dce2e9;border-radius:8px;padding:18px 17px 20px;box-sizing:border-box;position:sticky;top:92px;max-height:calc(100vh - 110px);overflow:auto;color:#142743;font:400 14px/1.45 Arial,sans-serif}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-old-filter-controls,html body[data-page=\"product\"] #page-content [data-shama-filter-hidden=\"true\"]{display:none!important}\n.shama-filter-panel .shama-filter-header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:14px;border-bottom:1px solid #e5e7eb}\n.shama-filter-panel .shama-filter-title{font-size:18px;font-weight:700;line-height:1.3}\n.shama-filter-panel button{font:inherit;color:inherit;background:none;border:none;padding:0;cursor:pointer;text-align:left}\n.shama-filter-panel button:focus-visible,.shama-filter-panel input:focus-visible{outline:2px solid #142743;outline-offset:3px}\n.shama-filter-panel .shama-filter-toggle{display:none;align-items:center;gap:7px}\n.shama-filter-panel .shama-filter-active{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:14px 0}\n.shama-filter-panel .shama-filter-chip{background:#eef1f5;border-radius:20px;padding:5px 9px;font-size:12px}\n.shama-filter-panel .shama-filter-clear,.shama-filter-panel .shama-filter-reset{font-size:12px;text-decoration:underline;text-underline-offset:3px}\n.shama-filter-panel .shama-filter-clear:disabled,.shama-filter-panel .shama-filter-reset:disabled{opacity:.45;cursor:default}\n.shama-filter-panel .shama-filter-count{font-size:12px;color:#5d6b7d;margin:13px 0}\n.shama-filter-panel details{border-top:1px solid #e5e7eb;padding:15px 0 4px}\n.shama-filter-panel summary{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-weight:700;list-style:none}\n.shama-filter-panel summary::-webkit-details-marker{display:none}\n.shama-filter-panel summary::after{content:\"+\";font-size:17px;font-weight:400}\n.shama-filter-panel details[open] summary::after{content:\"-\"}\n.shama-filter-panel .shama-filter-options{display:flex;flex-direction:column;gap:11px;margin:14px 0}\n.shama-filter-panel .shama-filter-option{display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:13px;line-height:1.4}\n.shama-filter-panel .shama-filter-option input{appearance:auto!important;flex:0 0 15px;width:15px;height:15px;margin:2px 0 0;accent-color:#142743;cursor:pointer}\n.shama-filter-panel .shama-filter-option span{min-width:0;overflow-wrap:anywhere}\n.shama-filter-panel .shama-filter-option small{color:#6b7280;font-size:12px;white-space:nowrap}\n.shama-filter-panel .shama-filter-search{display:block;font-weight:700;font-size:13px;margin:14px 0 5px}\n.shama-filter-panel .shama-filter-search-input{width:100%;padding:9px 8px;box-sizing:border-box;border:1px solid #dce2e9;border-radius:4px;background:#fff;color:#142743;font:400 13px Arial,sans-serif}\n.shama-filter-empty{padding:25px 0;color:#657184;font-size:15px}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout .simple-product-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout .rice-category-head h2{font-size:clamp(22px,2.2vw,34px)!important}\n@media(max-width:1100px){html body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{grid-template-columns:210px minmax(0,1fr)!important;gap:0 20px!important;width:calc(100% - 40px)!important}html body[data-page=\"product\"] #page-content .shama-filter-layout .simple-product-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}\n@media(max-width:760px){html body[data-page=\"product\"] #page-content#page-content .page-hero>.wrap{width:calc(100% - 32px)!important}html body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{display:block!important;width:calc(100% - 24px)!important}html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{position:relative;top:auto;max-height:none;margin-bottom:18px;padding:12px 14px;overflow:visible}.shama-filter-panel .shama-filter-header{padding-bottom:0;border:none}.shama-filter-panel .shama-filter-toggle{display:flex}.shama-filter-panel:not([data-open=\"true\"]) .shama-filter-body{display:none}.shama-filter-panel[data-open=\"true\"] .shama-filter-body{border-top:1px solid #e5e7eb;margin-top:12px}html body[data-page=\"product\"] #page-content .shama-filter-layout .simple-product-grid{grid-template-columns:minmax(0,1fr)!important}}\n</style>" + '</head>');
      html = html.replace(/<\/body>/i, () => "<script id=\"shama-sidebar-filters-script-20261215\">\n(function(){\n'use strict';\nif(document.body.dataset.page!=='product'||new URLSearchParams(location.search).has('menu-source'))return;\nconst main=document.getElementById('page-content');if(!main)return;\nconst oldSelector='.rice-category-controls,.spice-subnav,.sauce-type-nav,.dry-fruit-nav,.bakery-category-nav,.cosmetics-brand-nav,.sugar-subnav,.wine-subnav';\nconst groupSelector='.rice-category-section,.spice-group,.sauce-type-section,.dry-fruit-group,.bakery-category-section,.cosmetics-brand-section,.sugar-group,.wine-group';\nlet state=null,queued=false;\nconst fr=()=>document.documentElement.lang.toLowerCase().startsWith('fr');\nconst tr=(en,frText)=>fr()?frText:en;\nconst node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};\nfunction scan(){\n const wrap=main.querySelector('.simple-catalogue>.wrap');if(!wrap)return;\n const cards=Array.from(wrap.querySelectorAll('.simple-product-card'));if(!cards.length)return;\n const groups=Array.from(wrap.querySelectorAll(groupSelector)).filter(s=>s.querySelector('.simple-product-card'));\n const navs=Array.from(wrap.querySelectorAll(oldSelector));const options=[];\n for(const section of groups){\n  const attr=Array.from(section.attributes).find(a=>/^data-.+-section$/.test(a.name));\n  const tab=attr?navs.flatMap(n=>Array.from(n.querySelectorAll('button'))).find(b=>b.getAttribute(attr.name.replace(/-section$/,'-filter'))===attr.value):navs.flatMap(n=>Array.from(n.querySelectorAll('a'))).find(a=>section.id&&a.getAttribute('href')==='#'+section.id);\n  const label=(tab?.querySelector('span')?.textContent||tab?.querySelector('b')?.textContent||section.querySelector('h2')?.textContent||'').trim();\n  if(label)options.push({key:attr?attr.value:section.id||label,label,section,cards:Array.from(section.querySelectorAll('.simple-product-card'))});\n }\n if(!options.length){\n  const buckets=new Map();\n  cards.forEach(card=>{const label=card.querySelector('.simple-product-meta')?.textContent.trim();if(!label)return;if(!buckets.has(label))buckets.set(label,[]);buckets.get(label).push(card)});\n  if(buckets.size>1)for(const [label,list] of buckets)options.push({key:label,label,cards:list});\n }\n const signature=JSON.stringify([fr(),options.map(o=>[o.key,o.label,o.cards.length]),cards.length]);\n if(state&&state.wrap===wrap&&state.signature===signature&&state.cards.every((c,i)=>c===cards[i])&&wrap.contains(state.panel))return;\n const previous=state&&state.category===document.body.dataset.category?state:null;\n const selected=new Set(previous?[...previous.selected].filter(key=>options.some(o=>o.key===key)):[]);\n const term=previous?.term||'',open=previous?.panel.dataset.open==='true',sectionOpen=previous?.details?.open!==false;\n if(state&&state.panel.isConnected)state.panel.remove();\n wrap.querySelectorAll(':scope > .shama-filter-panel,:scope > .shama-filter-empty').forEach(n=>n.remove());\n navs.forEach(n=>n.classList.add('shama-old-filter-controls'));groups.forEach(n=>n.hidden=false);\n wrap.classList.add('shama-filter-layout');\n const panel=node('aside','shama-filter-panel');panel.setAttribute('aria-label',tr('Product filters','Filtres produits'));panel.dataset.open=String(open);\n const header=node('div','shama-filter-header');header.append(node('strong','shama-filter-title',tr('Filters','Filtres')));\n const toggle=node('button','shama-filter-toggle',open?tr('Close −','Fermer −'):tr('Show +','Afficher +'));toggle.type='button';toggle.setAttribute('aria-expanded',String(open));header.append(toggle);panel.append(header);\n const body=node('div','shama-filter-body');body.id='shama-product-filter-body';toggle.setAttribute('aria-controls',body.id);panel.append(body);\n const active=node('div','shama-filter-active');body.append(active);\n const searchLabel=node('label','shama-filter-search',tr('Search products','Rechercher un produit'));searchLabel.htmlFor='shama-product-filter-search';body.append(searchLabel);\n const search=node('input','shama-filter-search-input');search.id='shama-product-filter-search';search.type='search';search.placeholder=tr('Product name','Nom du produit');search.value=term;body.append(search);\n const count=node('p','shama-filter-count');count.setAttribute('aria-live','polite');body.append(count);\n let details=null,reset=null;const inputs=new Map();\n if(options.length){\n  details=node('details');details.open=sectionOpen;\n  const title=document.body.dataset.category==='cosmetics'||!groups.length?tr('Brand','Marque'):tr('Product type','Type de produit');\n  details.append(node('summary','',title));\n  const list=node('div','shama-filter-options');\n  options.forEach(o=>{const label=node('label','shama-filter-option');const input=node('input');input.type='checkbox';input.checked=selected.has(o.key);inputs.set(o.key,input);const name=node('span','',o.label+' ');name.append(node('small','','('+o.cards.length+')'));label.append(input,name);list.append(label);input.addEventListener('change',()=>{input.checked?selected.add(o.key):selected.delete(o.key);apply()})});\n  details.append(list);reset=node('button','shama-filter-reset',tr('Reset','Réinitialiser'));reset.type='button';reset.onclick=()=>{selected.clear();apply()};details.append(reset);body.append(details);\n }\n const empty=node('div','shama-filter-empty',tr('No matching products.','Aucun produit correspondant.'));empty.hidden=true;\n wrap.prepend(panel);wrap.append(empty);\n state={wrap,panel,details,cards,signature,selected,term,category:document.body.dataset.category};\n function apply(){\n  const query=search.value.trim().toLowerCase();state.term=search.value;\n  const allowed=new Set(options.filter(o=>selected.has(o.key)).flatMap(o=>o.cards));\n  let visible=0;\n  cards.forEach(card=>{const title=card.querySelector('h3')?.textContent||'';const pack=card.querySelector('.simple-product-content p')?.textContent||'';const meta=card.querySelector('.simple-product-meta')?.textContent||'';const show=(!selected.size||allowed.has(card))&&(!query||(title+' '+pack+' '+meta).toLowerCase().includes(query));if(show){card.removeAttribute('data-shama-filter-hidden');visible++}else card.dataset.shamaFilterHidden='true'});\n  groups.forEach(g=>{if(g.querySelector('.simple-product-card:not([data-shama-filter-hidden=\"true\"])'))g.removeAttribute('data-shama-filter-hidden');else g.dataset.shamaFilterHidden='true'});\n  count.textContent=visible+' / '+cards.length+' '+tr('products','produits');empty.hidden=visible!==0;\n  inputs.forEach((input,key)=>input.checked=selected.has(key));if(reset)reset.disabled=!selected.size;\n  active.replaceChildren();\n  options.filter(o=>selected.has(o.key)).forEach(o=>{const chip=node('button','shama-filter-chip',o.label+' ×');chip.type='button';chip.setAttribute('aria-label',tr('Remove ','Retirer ')+o.label);chip.onclick=()=>{selected.delete(o.key);apply()};active.append(chip)});\n  const clear=node('button','shama-filter-clear',tr('Clear all','Tout effacer'));clear.type='button';clear.disabled=!selected.size&&!query;clear.onclick=()=>{selected.clear();search.value='';apply()};active.append(clear);\n }\n search.addEventListener('input',apply);\n toggle.onclick=()=>{const next=panel.dataset.open!=='true';panel.dataset.open=String(next);toggle.setAttribute('aria-expanded',String(next));toggle.textContent=next?tr('Close −','Fermer −'):tr('Show +','Afficher +')};\n apply();\n}\nfunction schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan()})}\nnew MutationObserver(records=>{if(records.some(r=>!(r.target.nodeType===1?r.target:r.target.parentElement)?.closest('.shama-filter-panel')))schedule()}).observe(main,{childList:true,subtree:true,characterData:true});\nnew MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});\ndocument.addEventListener('shama:product-simple-rendered',schedule);\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});schedule();\n})();\n</script>" + '</body>');
    }
    // Shared header and product-filter readability and functional search field.
    if (!requestUrl.searchParams.has('menu-source') && /<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, () => "<style id=\"shama-search-filter-polish-20261215\">\n#shama-market-header .market-row{gap:clamp(12px,1.6vw,25px)!important}\n#shama-market-header .market-row nav{font-size:17px!important;gap:clamp(14px,1.4vw,23px)!important}\n#shama-market-header .market-actions{font-size:15px!important;gap:14px!important}\n#shama-market-header #market-search-form{display:flex;align-items:center;flex:0 1 220px;width:220px;min-width:150px;height:44px;margin:0;padding:0 5px 0 13px;border:1px solid #9cb9ce;border-radius:8px;background:#fff;color:#142743;box-sizing:border-box;transition:border-color .18s,box-shadow .18s}\n#shama-market-header #market-search-form:focus-within{border-color:#416d91;box-shadow:0 0 0 3px #416d9120}\n#shama-market-header #market-search-input{width:100%;min-width:0;flex:1;border:0!important;outline:none!important;background:transparent!important;box-shadow:none!important;padding:0!important;margin:0;font:400 15px/1.4 Arial,sans-serif!important;color:#142743!important}\n#shama-market-header #market-search-input::placeholder{color:#687a8d;opacity:1}\n#shama-market-header #market-search{display:grid!important;place-items:center;width:32px;height:36px;flex:0 0 32px;color:#142743!important;border-radius:5px}\n#shama-market-header #market-search:hover{background:#eaf3fa}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{padding:23px 20px 24px!important;border:1px solid #d6e0ea!important;border-radius:12px!important;box-shadow:0 5px 20px #14274308;background:#fff!important;font:400 16px/1.5 Arial,sans-serif!important}\nhtml body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{grid-template-columns:278px minmax(0,1fr)!important}\n.shama-filter-panel .shama-filter-title{font-size:22px!important;font-weight:700!important}\n.shama-filter-panel .shama-filter-header{padding-bottom:18px!important}\n.shama-filter-panel .shama-filter-active{margin:16px 0!important;gap:8px!important}\n.shama-filter-panel .shama-filter-chip{font-size:14px!important;padding:6px 10px!important}\n.shama-filter-panel .shama-filter-clear,.shama-filter-panel .shama-filter-reset{font-size:14px!important;line-height:1.5!important}\n.shama-filter-panel .shama-filter-search{font-size:16px!important;margin:16px 0 9px!important}\n.shama-filter-panel .shama-filter-search-input{font:400 15px/1.4 Arial,sans-serif!important;height:44px;padding:10px 12px 10px 38px!important;border:1px solid #c9d5e1!important;border-radius:7px!important;background:#f9fbfd url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235b7188' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='10.8' cy='10.8' r='6.7'/%3E%3Cpath d='M16 16l4.4 4.4'/%3E%3C/svg%3E\") no-repeat 12px center/18px 18px!important}\n.shama-filter-panel .shama-filter-search-input:focus{outline:2px solid #94b8d3!important;outline-offset:1px}\n.shama-filter-panel .shama-filter-count{font-size:14px!important;margin:15px 0 18px!important}\n.shama-filter-panel details{padding-top:18px!important}\n.shama-filter-panel summary{font-size:17px!important}\n.shama-filter-panel .shama-filter-options{gap:4px!important;margin:12px 0 16px!important}\n.shama-filter-panel .shama-filter-option{font-size:15px!important;line-height:1.5!important;gap:10px!important;padding:8px 5px!important;border-radius:5px}\n.shama-filter-panel .shama-filter-option:hover{background:#f0f6fa}\n.shama-filter-panel .shama-filter-option:has(input:checked){background:#eaf3fa;font-weight:600}\n.shama-filter-panel .shama-filter-option input{width:18px!important;height:18px!important;flex-basis:18px!important;margin-top:2px!important}\n.shama-filter-panel .shama-filter-option small{font-size:13px!important}\n@media(max-width:1250px) and (min-width:901px){#shama-market-header .market-row nav{font-size:15px!important;gap:13px!important}#shama-market-header .market-logo{width:140px!important;flex-shrink:0}#shama-market-header #market-search-form{width:180px;flex-basis:180px;min-width:130px}}\n@media(max-width:1100px) and (min-width:761px){html body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{grid-template-columns:240px minmax(0,1fr)!important;gap:0 20px!important}html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{padding:20px 16px!important}}\n@media(max-width:900px){#shama-market-header .market-row nav{font-size:15px!important;gap:16px!important}#shama-market-header .market-actions{gap:10px!important;font-size:14px!important}#shama-market-header #market-search-form{width:180px;flex-basis:180px;height:40px;min-width:115px}#shama-market-header #market-search-input{font-size:14px!important}}\n@media(max-width:520px){#shama-market-header .market-logo{width:100px!important}#shama-market-header .market-actions{gap:8px!important}#shama-market-header #market-search-form{width:124px;min-width:105px;flex-basis:124px;padding-left:8px}#shama-market-header #market-search-input{font-size:13px!important}#shama-market-header #market-search{width:26px;flex-basis:26px}}\n@media(max-width:760px){html body[data-page=\"product\"] #page-content .simple-catalogue>.wrap.shama-filter-layout{display:block!important;grid-template-columns:none!important}html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{padding:16px!important}.shama-filter-panel .shama-filter-header{padding-bottom:0!important}}\n</style>" + '</head>');
    }
    // Remove the compact category heading and breadcrumbs on product pages only.
    if (/<body\b[^>]*\bdata-page=["']product["']/i.test(html)) {
      html = html.replace(/<\/head>/i, () => "<style id=\"shama-hide-product-category-heading-20261215\">html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero{display:none!important;margin:0!important;padding:0!important;min-height:0!important;height:0!important}html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero + .simple-catalogue{padding-top:24px!important}@media(max-width:760px){html body[data-page=\"product\"][data-category] #page-content#page-content .page-hero + .simple-catalogue{padding-top:14px!important}}</style>" + '</head>');
    }
    // Premium shared product sidebar: presentation only, preserve existing filter state and product data.
    if (/<body\b[^>]*\bdata-page=["']product["']/i.test(html) && !requestUrl.searchParams.has('menu-source')) {
      html = html.replace(/<\/head>/i, () => "<style id=\"shama-filter-studio-20261215\">\n/* Shama trade catalogue: a compact, distinctive filter studio. */\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{--filter-ink:#142743;--filter-gold:#c2a66d;--filter-line:#e2e8ef;--filter-soft:#f3f7fa;--filter-accent:#e9f3fa;position:sticky;top:92px;padding:0!important;border:1px solid #dbe4ed!important;border-radius:16px!important;background:#fff!important;box-shadow:0 10px 30px rgba(20,39,67,.07)!important;overflow:auto;color:var(--filter-ink)!important;scrollbar-width:thin;scrollbar-color:#cbd5e1 transparent;font:400 15px/1.45 Manrope,Arial,sans-serif!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-header{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:20px 18px!important;background:linear-gradient(112deg,#142743 0%,#254a68 100%);color:#fff;border:0;border-bottom:3px solid var(--filter-gold);border-radius:15px 15px 0 0;min-height:68px;box-sizing:border-box}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-title{display:flex;align-items:center;gap:10px;font:700 21px/1.25 Manrope,Arial,sans-serif!important;color:#fff!important;letter-spacing:-.35px}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-title::before{content:\"\";width:22px;height:22px;flex:none;background:center/contain no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e5c88c' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M4 6h16M4 12h16M4 18h16'/%3E%3Ccircle cx='9' cy='6' r='2' fill='%231c3651'/%3E%3Ccircle cx='15' cy='12' r='2' fill='%231c3651'/%3E%3Ccircle cx='8' cy='18' r='2' fill='%231c3651'/%3E%3C/svg%3E\")}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-body{padding:17px 16px 18px;box-sizing:border-box}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-active{margin:0 0 14px!important;gap:6px!important;min-width:0}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-active:has(>.shama-filter-clear:disabled):not(:has(>.shama-filter-chip)){display:none!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-chip{display:inline-flex;align-items:center;max-width:100%;padding:6px 10px!important;border:1px solid #cbdce9;border-radius:6px;background:#eaf3fa;color:#203d5a;font-size:12px!important;font-weight:650;overflow-wrap:anywhere}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-clear{font-size:13px!important;color:#315e83!important;font-weight:650;text-decoration:underline;text-underline-offset:3px}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-search{display:block;color:#344963;font-size:13px!important;font-weight:750;letter-spacing:.035em;margin:0 0 8px!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-search-input{height:46px!important;border:1px solid #d1dce6!important;border-radius:9px!important;background-color:#f7f9fb!important;box-shadow:0 1px 2px #14274305;font:500 14px/1.4 Manrope,Arial,sans-serif!important;transition:border-color .16s,box-shadow .16s}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-search-input:focus{outline:none!important;border-color:#739fbe!important;box-shadow:0 0 0 3px #dcecf7!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-count{display:flex;align-items:center;gap:7px;margin:13px 0 18px!important;padding:8px 10px;border-radius:7px;background:#f0f5f9;color:#415a70;font:650 13px/1.4 Manrope,Arial,sans-serif!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-count::before{content:\"\";height:7px;width:7px;flex:none;border-radius:50%;background:#5082a3}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel details{border-top:1px solid var(--filter-line);padding:16px 0 0!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel summary{font:750 16px/1.4 Manrope,Arial,sans-serif!important;color:var(--filter-ink);gap:8px}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel summary::after{content:\"\";height:8px;width:8px;flex:none;border:0;border-right:1.6px solid #57708a;border-bottom:1.6px solid #57708a;transform:rotate(45deg);margin:0 3px 4px 0}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel details[open] summary::after{content:\"\";transform:rotate(225deg);margin:5px 3px 0 0}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-options{gap:5px!important;margin:14px 0 16px!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option{box-sizing:border-box;display:flex;align-items:center;gap:10px!important;min-height:44px;padding:9px 9px!important;border:1px solid transparent;border-radius:9px!important;background:#f8fafc;color:#24374e;font:550 14px/1.45 Manrope,Arial,sans-serif!important;transition:background .15s,border-color .15s}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option:hover{border-color:#ccdce9;background:#eff5fa}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option:has(input:checked){background:#e9f3fa;border-color:#a6c3d9;color:#142743;font-weight:750!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option>span{display:flex;align-items:center;justify-content:space-between;gap:7px;flex:1;min-width:0;overflow-wrap:anywhere}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option small{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:27px;height:24px;padding:0 5px;box-sizing:border-box;border-radius:6px;background:#e8eef3;color:#486176;font:700 11px/1 Manrope,Arial,sans-serif!important;font-variant-numeric:tabular-nums}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option:has(input:checked) small{background:#d4e7f4;color:#274f70}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option input{appearance:none!important;-webkit-appearance:none!important;display:grid!important;place-items:center;flex:0 0 18px!important;width:18px!important;height:18px!important;margin:0!important;padding:0!important;border:1.5px solid #9cabbc!important;border-radius:5px!important;background:#fff!important;cursor:pointer}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option input:checked{background:#203c5c!important;border-color:#203c5c!important}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option input:checked::after{content:\"\";display:block;width:8px;height:4px;margin-top:-2px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg)}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-reset{width:100%;display:flex;align-items:center;justify-content:center;gap:7px;min-height:39px;padding:8px 10px;border:1px solid #d3dfe9;border-radius:8px;color:#294d70;font:650 13px/1.4 Manrope,Arial,sans-serif!important;text-decoration:none;background:#fff}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-reset::before{content:\"\";width:15px;height:15px;background:center/contain no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23385e7e' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 11a8 8 0 1 1 2 6M4 5v6h6'/%3E%3C/svg%3E\")}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-reset:not(:disabled):hover{background:#f0f6fa;border-color:#9bb8ce}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-reset:disabled{opacity:.55}\nhtml body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel button:focus-visible,html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel input:focus-visible,html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel summary:focus-visible{outline:2px solid #628bad;outline-offset:3px}\n@media(max-width:1100px) and (min-width:761px){html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-body{padding:15px 12px} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-option{padding:8px 6px!important;gap:7px!important}}\n@media(max-width:760px){html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel{position:relative;top:auto;overflow:hidden;border-radius:12px!important} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-header{min-height:56px;padding:14px 16px!important;border-radius:11px 11px 0 0} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel:not([data-open=\"true\"]) .shama-filter-header{border-radius:11px} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-title{font-size:18px!important} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel .shama-filter-toggle{color:#fff!important;font-weight:650;font-size:13px;padding:5px 7px;border:1px solid #ffffff60;border-radius:6px} html body[data-page=\"product\"] #page-content .shama-filter-layout>.shama-filter-panel[data-open=\"true\"] .shama-filter-body{margin:0;border:0;padding:15px}}\n</style>" + '</head>');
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
