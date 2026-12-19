// Standalone mode: the complete database is inside this app (localdata.js) - no internet or server needed.
// To use the online Google Sheet instead, put the Apps Script address here and delete localdata.js:
window.MORTEX_API='';
if(window.AndroidPrint){window.print=function(){AndroidPrint.print()}}
if(window.AndroidSave){(function(){
 function saveBlob(url,name){fetch(url).then(function(r){return r.blob()}).then(function(b){var f=new FileReader();f.onloadend=function(){AndroidSave.saveFile(name||'mortex-file',b.type||'application/octet-stream',String(f.result).split(',')[1])};f.readAsDataURL(b)})}
 var oc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download&&/^(blob:|data:)/.test(this.href)){saveBlob(this.href,this.download);return}oc.call(this)};
 var od=EventTarget.prototype.dispatchEvent;EventTarget.prototype.dispatchEvent=function(e){if(this instanceof HTMLAnchorElement&&e&&e.type=='click'&&this.download&&/^(blob:|data:)/.test(this.href)){saveBlob(this.href,this.download);return true}return od.call(this,e)};
})()}
