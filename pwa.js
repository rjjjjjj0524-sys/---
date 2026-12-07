(()=>{
 const status=document.getElementById('offlineStatus'),install=document.getElementById('installApp'),help=document.getElementById('installHelp'),update=document.getElementById('updateApp');let registration,deferredInstall,offlineReady=false,reloading=false;
 function displayStatus(){status.textContent=offlineReady?(navigator.onLine?'離線內容已備妥，可在無網路時閱讀。':'目前離線，正在使用已下載的內容。'):(navigator.onLine?'正在下載離線內容，請保持連線…':'離線內容尚未備妥，請連網後重新開啟。');}
 async function checkReady(){const worker=navigator.serviceWorker.controller||registration?.active;if(!worker)return;const channel=new MessageChannel();const timer=setTimeout(()=>{channel.port1.close();status.textContent='尚無法確認離線內容，請連網後重新開啟。'},10000);channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();offlineReady=e.data.ready;displayStatus()};worker.postMessage({type:'CHECK_OFFLINE'},[channel.port2]);}
 window.addEventListener('online',()=>{displayStatus();registration?.update().catch(()=>{});checkReady()});window.addEventListener('offline',displayStatus);
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstall=event;install.hidden=false});
 window.addEventListener('appinstalled',()=>{deferredInstall=null;install.hidden=true;help.hidden=false;help.textContent='已加入手機，可從主畫面開啟。'});
 if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone)install.hidden=true;
 install.onclick=async()=>{if(deferredInstall){const prompt=deferredInstall;deferredInstall=null;await prompt.prompt();await prompt.userChoice;}else{help.hidden=false;help.textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)?'iPhone／iPad：請用 Safari 開啟，點「分享」，再選「加入主畫面」。':'請用 Chrome 或 Edge 開啟瀏覽器選單，選「安裝應用程式」或「新增至主畫面」。若沒有此選項，可先以瀏覽器使用。';}};
 if(!('serviceWorker' in navigator)||!window.isSecureContext){status.textContent='此瀏覽器無法準備離線內容，請使用 HTTPS 網址及新版 Safari 或 Chrome。';return;}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading){location.reload();return;}checkReady()});
 update.onclick=()=>{if(registration?.waiting){if(!confirm('內容已更新。現在重新開啟口袋書嗎？'))return;window.stopGuideReading?.();reloading=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'})}};
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(async reg=>{registration=reg;const showUpdate=()=>{if(reg.waiting&&navigator.serviceWorker.controller)update.hidden=false};showUpdate();reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'){showUpdate();navigator.serviceWorker.ready.then(checkReady)}if(worker.state==='redundant'&&!offlineReady)status.textContent='離線下載未完成，請保持連線並重新開啟。'})});await navigator.serviceWorker.ready;await checkReady();}).catch(()=>{status.textContent='離線下載未完成，請連網後重新開啟；目前仍可在線閱讀。'});
 displayStatus();
})();
