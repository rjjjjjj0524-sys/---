// 修改任何內容或圖片後，請更換 VERSION，才會完整更新離線版本。
const VERSION='20261118-navigation-repair-3';
const PREFIX='homecare-pocket-';
const CACHE=PREFIX+VERSION;
const ASSETS=['./','index.html','data.js','icons.js','observation.js','app.js','reading.js','pwa.js','logo.svg','care-background.png','category-background.png','care-scenes.png','manifest.webmanifest','app-icon-192.png','app-icon-512.png'];
const urlFor=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // 全部下載成功才啟用；中途失敗保留舊版，不宣稱已備妥。
 await cache.addAll(ASSETS.map(path=>new Request(urlFor(path),{cache:'reload'})));
 // 此修復版需立即接手舊版，讓已被錯誤快取擋住的使用者恢復開啟。
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();
 if(event.data?.type==='CHECK_OFFLINE')event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);const ready=(await Promise.all(ASSETS.map(path=>cache.match(urlFor(path))))).every(Boolean);
  event.ports[0]?.postMessage({ready,version:VERSION});
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);const scope=new URL(self.registration.scope);
 if(request.method!=='GET'||url.origin!==scope.origin||!url.href.startsWith(scope.href))return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const cache=await caches.open(CACHE),cached=await cache.match(urlFor('index.html'));
    if(cached){
     // 主機可能將 index.html 轉址到 /。直接回傳含轉址紀錄的快取，
     // Chrome 的 navigate/manual 請求會拒收並顯示 ERR_FAILED。
     // 重建乾淨的回應，保留文字與安全標頭，移除網路壓縮的長度標記。
     const headers=new Headers(cached.headers);headers.delete('content-encoding');headers.delete('content-length');
     return new Response(cached.body,{status:cached.status,statusText:cached.statusText,headers});
    }
   }catch{} // 快取無法讀取時，連網仍可正常開啟。
   return fetch(request);
  })());return;
 }
 const asset=ASSETS.find(path=>urlFor(path)===url.origin+url.pathname);
 if(asset)event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(urlFor(asset))||fetch(request)})());
});
