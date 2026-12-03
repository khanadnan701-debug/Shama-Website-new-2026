'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const GTM_ID = 'GTM-5T87JG9';
const GA4_ID = 'G-0LHPF61EE7';
const ORIGIN = 'https://shamaonline.com';

function headBlock(){
 return '<!-- SHAMA GOOGLE TAGS START -->\n<script>('+ "function consentHead(ga,gtm){\n  var key='shama_cookie_consent', dateKey=key+'_date', lifetime=183*86400000, saved=null, stamp=0, loaded=false;\n  try { saved=localStorage.getItem(key); stamp=Number(localStorage.getItem(dateKey)); } catch(e){}\n  if(!['granted','denied'].includes(saved)||!stamp||Date.now()-stamp>=lifetime||stamp>Date.now()) saved=null;\n  window.dataLayer=window.dataLayer||[];\n  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};\n  function settings(granted){return {analytics_storage:granted?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted'};}\n  window.gtag('consent','default',settings(saved==='granted'));\n  function load(){\n    if(loaded)return;\n    loaded=true;\n    window['ga-disable-'+ga]=false;\n    window.gtag('js',new Date());\n    window.gtag('config',ga,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:33696000,cookie_update:false,page_location:location.origin+location.pathname});\n    var a=document.createElement('script');a.async=true;a.src='https://www.googletagmanager.com/gtag/js?id='+ga;document.head.appendChild(a);\n    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});\n    var b=document.createElement('script');b.async=true;b.src='https://www.googletagmanager.com/gtm.js?id='+gtm;document.head.appendChild(b);\n  }\n  function removeAnalyticsCookies(){\n    document.cookie.split(';').forEach(function(part){\n      var name=part.trim().split('=')[0];if(!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name))return;\n      var expires=name+'=; Max-Age=0; Path=/; SameSite=Lax';\n      document.cookie=expires;\n      document.cookie=expires+'; Domain='+location.hostname;\n      document.cookie=expires+'; Domain=.shamaonline.com';\n    });\n  }\n  window.shamaConsent={\n    get:function(){return saved;},\n    apply:function(value){\n      if(value!=='granted'&&value!=='denied')return;\n      var wasLoaded=loaded;\n      saved=value;\n      try{localStorage.setItem(key,value);localStorage.setItem(dateKey,String(Date.now()));}catch(e){}\n      if(value==='granted'){\n        window.gtag('consent','update',settings(true));load();\n        window.dataLayer.push({event:'shama_consent_update',analytics_consent:'granted'});\n      }else{\n        window['ga-disable-'+ga]=true;\n        if(wasLoaded)window.gtag('consent','update',settings(false));\n        removeAnalyticsCookies();\n        if(wasLoaded){\n          // A fresh page removes the third-party scripts already running in memory.\n          location.reload();\n        }\n      }\n    }\n  };\n  if(saved==='granted')load();\n  else removeAnalyticsCookies();\n}" +')('+JSON.stringify(GA4_ID)+','+JSON.stringify(GTM_ID)+');</script>\n<!-- SHAMA GOOGLE TAGS END -->';
}

function bodyBlock(){
 return '<!-- SHAMA GOOGLE TAGS BODY START -->\n'+"<style>[hidden]{display:none!important}#shama-cookie-consent .shama-cookie-fr{display:none}html[lang=\"fr\"] #shama-cookie-consent .shama-cookie-fr{display:inline}html[lang=\"fr\"] #shama-cookie-consent .shama-cookie-en{display:none}#shama-cookie-consent .shama-cookie-choice{font:700 14px/1.3 Arial,sans-serif;background:#fff;color:#17233f;border:1px solid #17233f;border-radius:8px;padding:10px 16px;cursor:pointer}#shama-cookie-consent .shama-cookie-choice:focus-visible{outline:2px solid #8a692e;outline-offset:2px}</style>\n<div id=\"shama-cookie-consent\" role=\"region\" aria-label=\"Cookie preferences\" data-legal-copy hidden style=\"position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:760px;margin:auto;background:#fff;border:1px solid rgba(20,35,65,.16);border-radius:12px;box-shadow:0 18px 60px rgba(20,35,65,.18);padding:18px 20px;font-family:Arial,sans-serif;color:#17233f\">\n<div style=\"font-weight:800;margin-bottom:6px\"><span class=\"shama-cookie-en\">Cookies &amp; audience measurement</span><span class=\"shama-cookie-fr\" lang=\"fr\">Cookies et mesure d’audience</span></div>\n<div style=\"font-size:14px;line-height:1.5;color:#536079\"><span class=\"shama-cookie-en\">Optional Google Analytics measures website use only with your agreement. Accept or reject optional measurement; you can change your choice at any time.</span><span class=\"shama-cookie-fr\" lang=\"fr\">Google Analytics mesure l’audience du site uniquement avec votre accord. Acceptez ou refusez la mesure facultative ; vous pouvez modifier votre choix à tout moment.</span> <a href=\"/privacy-policy\" style=\"color:#17233f;text-decoration:underline\"><span class=\"shama-cookie-en\">Privacy Policy</span><span class=\"shama-cookie-fr\" lang=\"fr\">Politique de confidentialité</span></a></div>\n<div style=\"display:flex;gap:10px;flex-wrap:wrap;margin-top:14px\"><button type=\"button\" class=\"shama-cookie-choice\" data-shama-consent=\"accept\"><span class=\"shama-cookie-en\">Accept analytics</span><span class=\"shama-cookie-fr\" lang=\"fr\">Accepter</span></button><button type=\"button\" class=\"shama-cookie-choice\" data-shama-consent=\"reject\"><span class=\"shama-cookie-en\">Reject analytics</span><span class=\"shama-cookie-fr\" lang=\"fr\">Refuser</span></button></div></div>"+'\n<script>('+ "function consentBody(){\n  var banner=document.getElementById('shama-cookie-consent'),api=window.shamaConsent;\n  if(!banner||!api)return;\n  banner.hidden=!!api.get();\n  document.addEventListener('click',function(e){\n    var preferences=e.target.closest('[data-shama-cookie-settings]');\n    if(preferences){e.preventDefault();banner.hidden=false;banner.querySelector('button').focus();return;}\n    var el=e.target.closest('[data-shama-consent]');\n    if(el){api.apply(el.getAttribute('data-shama-consent')==='accept'?'granted':'denied');banner.hidden=true;return;}\n    if(api.get()!=='granted'||!window.gtag)return;\n    var link=e.target.closest('a[href]');if(!link)return;\n    var href=link.getAttribute('href')||'';\n    // Never send recipient addresses, message contents, phone numbers or query strings.\n    if(/^tel:/i.test(href))window.gtag('event','phone_click');\n    else if(/^mailto:/i.test(href))window.gtag('event','email_click');\n    else if(/wa\\.me|whatsapp/i.test(href))window.gtag('event','whatsapp_click');\n    else if(/^\\/?contact(?:\\.html)?(?:[?#]|$)/i.test(href))window.gtag('event','contact_click');\n  });\n  document.addEventListener('submit',function(e){\n    if(api.get()==='granted'&&window.gtag)window.gtag('event','generate_lead',{form_id:e.target&&e.target.id?e.target.id:'contact_form'});\n  },true);\n}" +')();</script>\n<!-- SHAMA GOOGLE TAGS BODY END -->';
}

function stripManaged(html){
  return html
    .replace(/<!-- SHAMA GOOGLE TAGS START -->[\s\S]*?<!-- SHAMA GOOGLE TAGS END -->\s*/g,'')
    .replace(/<!-- SHAMA GOOGLE TAGS BODY START -->[\s\S]*?<!-- SHAMA GOOGLE TAGS BODY END -->\s*/g,'');
}

function walk(dir){
  const files=[];
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,entry.name);
    if(entry.isDirectory()) files.push(...walk(full));
    else if(entry.isFile() && /\.html$/i.test(entry.name)) files.push(full);
  }
  return files;
}

function build(rootDir){
  const root=path.resolve(rootDir);
  const files=walk(root);
  assert(files.length>0,'No HTML files found');
  let changed=0;
  for(const file of files){
    let html=stripManaged(fs.readFileSync(file,'utf8'));
    assert(/<head\b[^>]*>/i.test(html),'Missing <head> in '+file);
    assert(/<body\b[^>]*>/i.test(html),'Missing <body> in '+file);
    html=html.replace(/<head\b[^>]*>/i,m=>m+'\n'+headBlock());
    html=html.replace(/<body\b[^>]*>/i,m=>m+'\n'+bodyBlock());
    assert(html.includes(GTM_ID),'GTM ID missing in '+file);
    assert(html.includes(GA4_ID),'GA4 ID missing in '+file);
    assert(html.includes('shama-cookie-consent'),'Consent banner missing in '+file);
    fs.writeFileSync(file,html);
    changed++;
  }
  console.log('GOOGLE_TAGS_BUILD '+JSON.stringify({gtmId:GTM_ID,ga4Id:GA4_ID,htmlFiles:changed,consentMode:true}));
}

async function verifyLive(){
  const urls=[ORIGIN+'/',ORIGIN+'/catalogue',ORIGIN+'/spices',ORIGIN+'/contact'];
  for(const url of urls){
    const r=await fetch(url+'?gtm_verify='+Date.now(),{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(20000)});
    assert(r.ok,url+' HTTP '+r.status);
    const html=await r.text();
    assert(html.includes('www.googletagmanager.com/gtm.js'),url+' missing GTM loader');
    assert(html.includes(GTM_ID),url+' missing GTM ID');
    assert(html.includes(GA4_ID),url+' missing GA4 measurement ID');
    assert(html.includes('shama-cookie-consent'),url+' missing consent UI');
  }
  console.log('GOOGLE_TAGS_LIVE_VERIFIED '+JSON.stringify({gtmId:GTM_ID,ga4Id:GA4_ID,checked:urls.length}));
}

if(require.main===module){
  if(process.argv[2]==='--verify-live') verifyLive().catch(e=>{console.error('Tag verification failed: '+e.message);process.exitCode=1;});
  else build(process.argv[2]||'dist');
}

module.exports={build};
