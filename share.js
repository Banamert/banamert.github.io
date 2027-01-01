/* Share only hard-coded public Pages routes. Never use the current URL. */
(function(root){
  "use strict";
  const origin="https://banamert.github.io";
  const paths=new Set(["/","/en/","/cases.html","/case-business.html","/case-healthcare.html","/case-logistics.html","/case-sales.html","/dashboard.html","/en/cases.html","/en/case-business.html","/en/case-healthcare.html","/en/case-logistics.html","/en/case-sales.html","/en/dashboard.html"]);
  function allowedUrl(value){
    try{
      const url=new URL(value);
      return url.origin===origin&&!url.username&&!url.password&&!url.search&&!url.hash&&paths.has(url.pathname)&&url.href===value?value:null;
    }catch{return null}
  }
  function initShare(block,nav){
    const url=allowedUrl(block.dataset.shareUrl);
    if(!url)return false;
    const title=block.dataset.shareTitle;
    const copy=block.querySelector("[data-share-copy]");
    const native=block.querySelector("[data-share-native]");
    const status=block.querySelector("[data-share-status]");
    const input=block.querySelector("[data-share-input]");
    if(!copy||!native||!status||!input)return false;
    function manualCopy(message){
      input.value=url;input.hidden=false;input.focus();input.select();
      status.textContent=message||block.dataset.shareFallback;
    }
    copy.hidden=false;
    copy.addEventListener("click",async()=>{
      try{
        if(!nav.clipboard||typeof nav.clipboard.writeText!=="function")throw Error("Clipboard unavailable");
        await nav.clipboard.writeText(url);
        input.hidden=true;status.textContent=block.dataset.shareCopied;
      }catch{manualCopy()}
    });
    let canShare=typeof nav.share==="function";
    if(canShare&&typeof nav.canShare==="function"){
      try{canShare=nav.canShare({title,url})}catch{canShare=false}
    }
    if(canShare){
      native.hidden=false;
      native.addEventListener("click",async()=>{
        try{await nav.share({title,url})}
        catch(error){if(!error||error.name!=="AbortError")manualCopy(block.dataset.shareFailed+" "+block.dataset.shareFallback)}
      });
    }
    return true;
  }
  if(typeof module!=="undefined"&&module.exports)module.exports={allowedUrl,initShare};
  if(typeof document!=="undefined"&&typeof navigator!=="undefined"){
    document.querySelectorAll(".project-share").forEach(block=>initShare(block,navigator));
  }
})(typeof globalThis==="undefined"?this:globalThis);
