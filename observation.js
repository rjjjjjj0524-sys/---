window.OBSERVATION_DOCS = {
  "environment": {
    "title": "居家環境安全小提醒",
    "sections": [
      {
        "title": "① 電器和電線",
        "paragraphs": [
          "留意電線是否破損，插座有沒有鬆動或焦黑。",
          "發現插座異常發熱或聞到焦味，應停止使用並通知家屬及督導。",
          "吹風機使用後記得拔除插頭，避免靠近水源。"
        ]
      },
      {
        "title": "② 走道和樓梯",
        "paragraphs": [
          "留意鞋子、雜物及電線是否影響行走。",
          "地毯容易滑動時，應提醒家屬固定或移除。",
          "留意樓梯扶手是否穩固，夜間照明是否足夠。"
        ]
      },
      {
        "title": "③ 浴室和廁所",
        "paragraphs": [
          "使用前留意地面是否積水、濕滑。",
          "留意止滑墊是否固定，沒有移位。",
          "扶手是否穩固，不可將毛巾架或肥皂架當作扶手使用。"
        ]
      },
      {
        "title": "④ 瓦斯安全",
        "paragraphs": [
          "留意外露瓦斯管線是否有破損或異常。",
          "若聞到瓦斯味，不要開關電器或使用火源，先離開現場並通知家屬及督導，必要時撥打119。"
        ]
      },
      {
        "title": "⑤ 防火和逃生",
        "paragraphs": [
          "留意逃生出口是否暢通，不堆放雜物。",
          "長輩行動不便時，應事先與家屬及督導討論緊急疏散方式。"
        ]
      },
      {
        "title": "⑥ 地震防護",
        "paragraphs": [
          "留意高櫃、書架是否固定，重物盡量放低。",
          "長輩常休息或活動的位置，上方避免放置重物或易碎物品。"
        ]
      }
    ]
  },
  "aids": {
    "title": "輔具使用提醒",
    "sections": [
      {
        "title": "① 輪椅",
        "paragraphs": [
          "協助長輩坐上輪椅前，先確認兩側煞車已鎖好，輪椅不會滑動。",
          "使用時留意腳踏板是否正常、坐墊是否平整，扶手有沒有鬆動。",
          "推行時留意輪胎是否破損、磨損或明顯沒氣。"
        ]
      },
      {
        "title": "② 助行器和拐杖",
        "paragraphs": [
          "陪長輩使用時，留意輔具是否穩固，有沒有搖晃。",
          "留意橡膠腳墊是否磨損、裂開或脫落。",
          "有輪子或煞車的款式，使用前確認輪子及煞車是否正常。"
        ]
      },
      {
        "title": "③ 便盆椅和洗澡椅",
        "paragraphs": [
          "使用前確認椅子放置平穩，不會搖晃。",
          "留意止滑腳墊是否完整，有輪子的椅子要先鎖好煞車。",
          "協助長輩坐下後，留意雙腳是否能穩定踩地。"
        ]
      },
      {
        "title": "④ 居家照顧床",
        "paragraphs": [
          "拉起床欄時，確認是否固定，避免鬆脫。",
          "協助移位前，確認床輪煞車已鎖好。",
          "調整電動床時，留意升降是否正常，電線有沒有被拉扯或夾住。"
        ]
      },
      {
        "title": "發現異常怎麼辦？",
        "paragraphs": [
          "發現輔具鬆動、破損或煞車無法正常使用時，先停止使用有問題的輔具或功能，告知家屬並回報督導，不要自行拆修。"
        ]
      }
    ]
  }
};

function observationPage(key){
 const doc=Object.hasOwn(window.OBSERVATION_DOCS,key)?window.OBSERVATION_DOCS[key]:null;
 if(!doc)return back()+'<h1 class="event-title" tabindex="-1">順道觀察</h1><div class="observe-choices"><a href="#observe/environment"><span aria-hidden="true">🏠</span><b>環境安全預防</b><span aria-hidden="true">›</span></a><a href="#observe/aids"><span aria-hidden="true">🦽</span><b>輔具使用提醒</b><span aria-hidden="true">›</span></a></div>';
 return back()+'<h1 class="event-title" tabindex="-1">'+escapeHTML(doc.title)+'</h1><div class="observe-document">'+doc.sections.map(section=>'<section><h2>'+escapeHTML(section.title)+'</h2><ul>'+section.paragraphs.map(text=>'<li>'+escapeHTML(text)+'</li>').join('')+'</ul></section>').join('')+'</div>';
}
function closeMainMenu(){if($('#mainMenu').open)$('#mainMenu').close();$('#settings').setAttribute('aria-expanded','false')}
function openMainMenu(){const menu=$('#mainMenu');if(!menu.open){menu.showModal();$('#settings').setAttribute('aria-expanded','true')}}
