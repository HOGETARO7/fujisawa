// ディープ藤沢 2Dマップ用スポットデータ
// 座標は公式情報・住所・Wikipedia等の出典で所在を確認できたものだけを登録する。推測の座標は入れない。
// 記事を追加したら、所在を確認のうえここへ1件足す（anchor は index.html の記事 id="spot-記事番号"）。
var SPOTS = [
  {"name": "Yugyoji Temple (Shojokoji)", "area": "Fujisawa-juku / Nishitomi", "lat": 35.34851, "lng": 139.48864, "desc": "Head temple of the Ji-shu school. Its 1418 tower mourns friend and foe alike.", "anchor": "#spot-2"},
  {"name": "Shirahata Shrine", "area": "Honcho / Shirahata", "lat": 35.35053, "lng": 139.47867, "desc": "Old post-town shrine enshrining Yoshitsune. The Head-Washing Well and head mound are nearby.", "anchor": "#spot-3"},
  {"name": "Chogo Station", "area": "Chogo", "lat": 35.4125, "lng": 139.46556, "desc": "Fujisawa's northernmost station, gateway to the old highway-crossing town of Chogo.", "anchor": "#spot-4", "note": "Pin is at Chogo Station, the entrance to the Chogo area"},
  {"name": "Ryukoji Temple", "area": "Katase", "lat": 35.31171, "lng": 139.48936, "desc": "Temple on the execution ground where Nichiren's execution was halted in 1271.", "anchor": "#spot-5"},
  {"name": "Joritsuji Temple", "area": "Katase", "lat": 35.31279, "lng": 139.48839, "desc": "Temple honoring the Yuan envoys executed in 1275, known for their five-ring stupa.", "anchor": "#spot-6"},
  {"name": "満福寺", "area": "腰越（鎌倉市）", "lat": 35.30764, "lng": 139.49503, "desc": "義経が「腰越状」をしたためたと伝わる、お隣・腰越の古寺。", "anchor": "#spot-7"},
  {"name": "大庭城址公園", "area": "大庭", "lat": 35.36111, "lng": 139.45139, "desc": "空堀と土塁が残る戦国の「土の城」。2021年に市指定史跡となった。", "anchor": "#spot-8"},
  {"name": "片瀬漁港", "area": "片瀬海岸", "lat": 35.30611, "lng": 139.48056, "desc": "境川河口の働く漁港。大型定置網としらすの港。", "anchor": "#spot-9"},
  {"name": "Shonan-Enoshima Station", "area": "Katase", "lat": 35.31178, "lng": 139.48772, "desc": "Terminus of the suspended Shonan Monorail. Closest station for Ryukoji and Joritsuji.", "anchor": "#spot-11"},
  {"name": "Legendary Head-Washing Well of Yoshitsune", "area": "Honcho / Shirahata", "lat": 35.34814, "lng": 139.47889, "desc": "Well where Yoshitsune's head was said to be washed. Folklore only — please be respectful and do not enter private land.", "anchor": "#spot-12"},
];

// 座標未確認の記事（所在が確認できたら SPOTS へ移す）
var SPOTS_UNCONFIRMED = [
  {"no": 1, "area": "藤沢宿", "title": "藤沢宿 ― 東海道五十三次・六番目の宿場", "memo": "ふじさわ宿交流館は藤沢市西富1-3-3（住所は確認済み）。座標の出典確認が取れたら登録する"},
  {"no": 10, "area": "鵠沼", "title": "鵠沼 ― 文士が集った別荘地と「東屋」", "memo": "東屋記念碑は藤沢市鵠沼海岸2-8-26（住所は確認済み）。座標の出典確認が取れたら登録する"},
  {"no": 13, "area": "片瀬・江の島", "title": "五頭龍と天女 ― 江の島誕生の縁起", "memo": "伝説の舞台が島全体に広がるため、当面ピンは置かない"},
];
