// ディープ藤沢 2Dマップ用スポットデータ
// 座標は公式情報・住所・Wikipedia等の出典で所在を確認できたものだけを登録する。推測の座標は入れない。
// 記事を追加したら、所在を確認のうえここへ1件足す（anchor は index.html の記事 id="spot-記事番号"）。
var SPOTS = [
  {"name": "Yugyoji Temple (Shojokoji)", "area": "Fujisawa-juku / Nishitomi", "lat": 35.34851, "lng": 139.48864, "desc": "Head temple of the Ji-shu school. Its 1418 tower mourns friend and foe alike.", "anchor": "#spot-2"},
  {"name": "Shirahata Shrine", "area": "Honcho / Shirahata", "lat": 35.35053, "lng": 139.47867, "desc": "Old post-town shrine enshrining Yoshitsune. The Head-Washing Well and head mound are nearby.", "anchor": "#spot-3"},
  {"name": "Chogo Station", "area": "Chogo", "lat": 35.4125, "lng": 139.46556, "desc": "Fujisawa's northernmost station, gateway to the old highway-crossing town of Chogo.", "anchor": "#spot-4", "note": "Pin is at Chogo Station, the entrance to the Chogo area"},
  {"name": "Ryukoji Temple", "area": "Katase", "lat": 35.31171, "lng": 139.48936, "desc": "Temple on the execution ground where Nichiren's execution was halted in 1271.", "anchor": "#spot-5"},
  {"name": "Joritsuji Temple", "area": "Katase", "lat": 35.31279, "lng": 139.48839, "desc": "Temple honoring the Yuan envoys executed in 1275, known for their five-ring stupa.", "anchor": "#spot-6"},
  {"name": "Manpukuji Temple", "area": "Koshigoe (Kamakura)", "lat": 35.30764, "lng": 139.49503, "desc": "Old temple in Koshigoe where Yoshitsune is said to have written his unanswered letter, the Koshigoe-jo.", "anchor": "#spot-7"},
  {"name": "Oba Castle Ruins Park", "area": "Oba", "lat": 35.36111, "lng": 139.45139, "desc": "A Sengoku earthen castle with great dry moats and ramparts. Designated a city historic site in 2021.", "anchor": "#spot-8"},
  {"name": "Katase Fishing Port", "area": "Katase Coast", "lat": 35.30611, "lng": 139.48056, "desc": "A working fishing port at the Sakai River mouth, known for its big set nets and shirasu.", "anchor": "#spot-9"},
  {"name": "Shonan-Enoshima Station", "area": "Katase", "lat": 35.31178, "lng": 139.48772, "desc": "Terminus of the suspended Shonan Monorail. Closest station for Ryukoji and Joritsuji.", "anchor": "#spot-11"},
  {"name": "Legendary Head-Washing Well of Yoshitsune", "area": "Honcho / Shirahata", "lat": 35.34814, "lng": 139.47889, "desc": "Well where Yoshitsune's head was said to be washed. Folklore only — please be respectful and do not enter private land.", "anchor": "#spot-12"},
];

// 座標未確認の記事（所在が確認できたら SPOTS へ移す）
var SPOTS_UNCONFIRMED = [
  {"no": 1, "area": "Fujisawa-juku", "title": "Fujisawa-juku — Sixth Post Town on the Tokaido", "memo": "Fujisawa-shuku Exchange Hall is at Nishitomi 1-3-3 (address confirmed). Register once coordinates are source-verified."},
  {"no": 10, "area": "Kugenuma", "title": "Kugenuma — Villa District of Writers and the Azumaya Inn", "memo": "The Azumaya memorial is at Kugenuma-Kaigan 2-8-26 (address confirmed). Register once coordinates are source-verified."},
  {"no": 13, "area": "Katase / Enoshima", "title": "The Five-Headed Dragon and the Heavenly Maiden", "memo": "The legend spans the whole island, so no pin for now."},
];
