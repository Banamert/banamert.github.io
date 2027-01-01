/* Public links only: page allowlist and supported language, never form state. */
(function(root,factory){const c=factory();if(typeof module==='object'&&module.exports)module.exports=c;else {root.DailyShare=c;c.init(root.document,root.navigator)}})(typeof globalThis==='undefined'?this:globalThis,function(){
'use strict';
const base='https://banamert.github.io/daily-dashboard/';
const paths={overview:'',market:'market.html',news:'news.html',game:'game.html'};
const languages=['tr','en','de'];
const copy={
  tr:{group:'Bu sayfayı paylaş',copy:'Bağlantıyı kopyala',urlLabel:'Herkese açık bağlantı',native:'Paylaş',copied:'Bağlantı kopyalandı.',manual:'Bağlantıyı seçip elle kopyalayabilirsin.',failed:'Paylaşım menüsü açılamadı.',titles:{overview:'Daily Dashboard | Günlük ekran',market:'Daily Dashboard | Borsa takipçisi',news:'Daily Dashboard | Haber akışı',game:'Daily Dashboard | Kare Hafıza'}},
  en:{group:'Share this page',copy:'Copy link',urlLabel:'Public page URL',native:'Share',copied:'Link copied.',manual:'Select and copy the link manually.',failed:'Could not open the share menu.',titles:{overview:'Daily Dashboard | Overview',market:'Daily Dashboard | Stock watchlist',news:'Daily Dashboard | News feed',game:'Daily Dashboard | Memory game'}},
  de:{group:'Diese Seite teilen',copy:'Link kopieren',urlLabel:'Öffentliche Seitenadresse',native:'Teilen',copied:'Link kopiert.',manual:'Wähle den Link aus und kopiere ihn manuell.',failed:'Das Teilen-Menü konnte nicht geöffnet werden.',titles:{overview:'Daily Dashboard | Tagesübersicht',market:'Daily Dashboard | Aktien-Watchlist',news:'Daily Dashboard | Nachrichten',game:'Daily Dashboard | Memory-Spiel'}}
};
function safePage(value){return Object.prototype.hasOwnProperty.call(paths,value)?value:'overview'}
function safeLanguage(value){return languages.includes(value)?value:'tr'}
function canonicalURL(page,language){return base+paths[safePage(page)]+'?lang='+safeLanguage(language)}
function links(page,language){const lang=safeLanguage(language),id=safePage(page),url=canonicalURL(id,lang),title=copy[lang].titles[id],esc=encodeURIComponent;return{url,title,whatsapp:'https://wa.me/?text='+esc(title+'\n'+url),linkedin:'https://www.linkedin.com/sharing/share-offsite/?url='+esc(url),x:'https://twitter.com/intent/tweet?text='+esc(title)+'&url='+esc(url)}}
function init(doc,nav){if(!doc)return;for(const panel of doc.querySelectorAll('[data-share-page]')){
 const id=safePage(panel.dataset.sharePage);
 const get=key=>panel.querySelector('[data-share="'+key+'"]');
 const status=get('status'),urlField=get('url'),copyButton=get('copy'),nativeButton=get('native');
 if(!status||!urlField||!copyButton||!nativeButton)continue;
 const nativeAvailable=typeof nav?.share==='function';
 nativeButton.hidden=!nativeAvailable;
 function refresh(){const lang=safeLanguage(doc.documentElement.lang),ui=copy[lang],item=links(id,lang);
   panel.setAttribute('aria-label',ui.group);urlField.setAttribute('aria-label',ui.urlLabel);get('label').textContent=ui.group;copyButton.textContent=ui.copy;nativeButton.textContent=ui.native;
   for(const name of ['whatsapp','linkedin','x'])get(name).href=item[name];
   status.textContent='';urlField.hidden=true;return{ui,item};}
 function manual(ui,url){urlField.hidden=false;urlField.value=url;urlField.focus();urlField.select();status.textContent=ui.manual;}
 refresh();
 copyButton.addEventListener('click',async()=>{const {ui,item}=refresh();try{if(!nav?.clipboard?.writeText)throw Error('Clipboard unavailable');await nav.clipboard.writeText(item.url);status.textContent=ui.copied}catch{manual(ui,item.url)}});
 if(nativeAvailable)nativeButton.addEventListener('click',async()=>{const {ui,item}=refresh();try{await nav.share({title:item.title,url:item.url})}catch(err){if(err?.name!=='AbortError')status.textContent=ui.failed}});
 if(typeof MutationObserver!=='undefined')new MutationObserver(refresh).observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});
 for(const select of doc.querySelectorAll('#lang,#language,#uiLanguage'))select.addEventListener('change',refresh);
 }}
return{safePage,safeLanguage,canonicalURL,links,init};
});
