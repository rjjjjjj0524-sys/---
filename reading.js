// 使用裝置的語音合成；不會錄音或上傳個案資料。
let readingGeneration=0, readingActive=false;
function guideReadingControls(){return '<div class="read-controls" aria-label="語音朗讀"><button type="button" id="readGuide" onclick="readCurrentGuide()">🔊 朗讀內容</button><button type="button" id="stopReading" onclick="stopGuideReading()" disabled>停止朗讀</button><p class="read-status" id="readingStatus" role="status"></p></div>'}
function readingStatus(message){const el=document.getElementById('readingStatus');if(el)el.textContent=message;const stop=document.getElementById('stopReading');if(stop)stop.disabled=!readingActive;const read=document.getElementById('readGuide');if(read)read.disabled=readingActive;}
function stopGuideReading(){readingGeneration++;readingActive=false;if('speechSynthesis' in window)window.speechSynthesis.cancel();readingStatus('');}
function guideReadText(item){const levels={r:'緊急情況',y:'需要注意的情況',g:'較輕微的情況'};return [item[0],item[1],item[2]?'重要提醒。'+item[2]:'',...(item[4]||[]).map((x,i)=>`步驟${i+1}。${x}`),...item[3].map(([level,situation,action])=>`${levels[level]||''}。${situation}。處理方式。${action}`)].filter(Boolean).join('。').replace(/119/g,'一一九').replace(/110/g,'一一零').replace(/CPR/g,'心肺復甦術').replace(/AED/g,'自動體外心臟電擊去顫器');}
function readCurrentGuide(){
 stopGuideReading();
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){readingStatus('此瀏覽器不支援朗讀，請直接閱讀文字。');return;}
 const parts=location.hash.slice(1).split('/');const item=window.GUIDE?.[Number(parts[1])]?.[2]?.[Number(parts[2])];if(parts[0]!=='event'||!item)return;
 const synth=window.speechSynthesis;const voices=synth.getVoices();const chinese=voices.filter(v=>/^zh|^cmn/i.test(v.lang));
 const local=chinese.filter(v=>v.localService);const eligible=navigator.onLine?chinese:local;
 if(!navigator.onLine&&!eligible.length){readingStatus('目前沒有可離線使用的中文語音。請連網後再試，或先在手機設定下載中文語音；文字仍可閱讀。');return;}
 const voice=eligible.find(v=>/TW|Hant/i.test(v.lang)&&v.localService)||eligible.find(v=>v.localService)||eligible.find(v=>/TW|Hant/i.test(v.lang))||eligible[0];
 const chunks=guideReadText(item).match(/[^。！？；]+[。！？；]?/g)||[];const generation=readingGeneration;
 readingActive=true;readingStatus('正在朗讀；可隨時停止。');
 function next(){if(generation!==readingGeneration)return;const text=chunks.shift();if(!text){readingActive=false;readingStatus('朗讀完畢。');return;}const utterance=new SpeechSynthesisUtterance(text);utterance.lang='zh-TW';utterance.rate=.9;if(voice)utterance.voice=voice;utterance.onend=next;utterance.onerror=e=>{if(generation!==readingGeneration)return;readingActive=false;readingStatus(e.error==='not-allowed'?'請再次點選朗讀，並確認手機允許播放聲音。':'無法朗讀，請確認手機已安裝中文語音；文字仍可閱讀。');};try{synth.speak(utterance)}catch{readingActive=false;readingStatus('無法啟動朗讀，請直接閱讀文字。');}}
 next();
}
window.addEventListener('pagehide',stopGuideReading);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGuideReading()});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="tel:"]'))stopGuideReading()});
