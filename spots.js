// ディープ藤沢 2Dマップ用スポットデータ
// 座標は公式情報・住所・Wikipedia等の出典で所在を確認できたものだけを登録する。推測の座標は入れない。
// 記事を追加したら、所在を確認のうえここへ1件足す（anchor は index.html の記事 id="spot-記事番号"）。
var SPOTS = [
  {"name": "Fujisawa-shuku Exchange Hall", "area": "Fujisawa-juku", "lat": 35.346564, "lng": 139.487297, "desc": "Visitor base for the old post town of Fujisawa-juku, at Nishitomi 1-3-3.", "anchor": "#spot-1", "note": "Pin is at the Fujisawa-shuku Exchange Hall"},
  {"name": "Yugyoji Temple (Shojokoji)", "area": "Fujisawa-juku / Nishitomi", "lat": 35.34851, "lng": 139.48864, "desc": "Head temple of the Ji-shu school. Its 1418 tower mourns friend and foe alike.", "anchor": "#spot-2"},
  {"name": "Shirahata Shrine", "area": "Honcho / Shirahata", "lat": 35.35053, "lng": 139.47867, "desc": "Old post-town shrine enshrining Yoshitsune. The Head-Washing Well and head mound are nearby.", "anchor": "#spot-3"},
  {"name": "Chogo Station", "area": "Chogo", "lat": 35.4125, "lng": 139.46556, "desc": "Fujisawa's northernmost station, gateway to the old highway-crossing town of Chogo.", "anchor": "#spot-4", "note": "Pin is at Chogo Station, the entrance to the Chogo area"},
  {"name": "Ryukoji Temple", "area": "Katase", "lat": 35.31171, "lng": 139.48936, "desc": "Temple on the execution ground where Nichiren's execution was halted in 1271.", "anchor": "#spot-5"},
  {"name": "Joritsuji Temple", "area": "Katase", "lat": 35.31279, "lng": 139.48839, "desc": "Temple honoring the Yuan envoys executed in 1275, known for their five-ring stupa.", "anchor": "#spot-6"},
  {"name": "Manpukuji Temple", "area": "Koshigoe (Kamakura)", "lat": 35.30764, "lng": 139.49503, "desc": "Old temple in Koshigoe where Yoshitsune is said to have written his unanswered letter, the Koshigoe-jo.", "anchor": "#spot-7"},
  {"name": "Oba Castle Ruins Park", "area": "Oba", "lat": 35.36111, "lng": 139.45139, "desc": "A Sengoku earthen castle with great dry moats and ramparts. Designated a city historic site in 2021.", "anchor": "#spot-8"},
  {"name": "Katase Fishing Port", "area": "Katase Coast", "lat": 35.30611, "lng": 139.48056, "desc": "A working fishing port at the Sakai River mouth, known for its big set nets and shirasu.", "anchor": "#spot-9"},
  {"name": "Azumaya Inn Memorial", "area": "Kugenuma", "lat": 35.318749, "lng": 139.471065, "desc": "Memorial stone for the writers' inn Azumaya in Kugenuma-Kaigan 2-chome, where the Shirakaba magazine was planned.", "anchor": "#spot-10", "note": "Pin is at the Azumaya memorial stone"},
  {"name": "Shonan-Enoshima Station", "area": "Katase", "lat": 35.31178, "lng": 139.48772, "desc": "Terminus of the suspended Shonan Monorail. Closest station for Ryukoji and Joritsuji.", "anchor": "#spot-11"},
  {"name": "Legendary Head-Washing Well of Yoshitsune", "area": "Honcho / Shirahata", "lat": 35.34814, "lng": 139.47889, "desc": "Well where Yoshitsune's head was said to be washed. Folklore only — please be respectful and do not enter private land.", "anchor": "#spot-12"},
  {"name": "Koyo-juku Site", "area": "Hatori", "lat": 35.34425, "lng": 139.459528, "desc": "Site of the Meiji-era village academy where the young Yoshida Shigeru studied. A city-designated historic site.", "anchor": "#spot-14"},
  {"name": "Old Morgan House Garden", "area": "Daigiri", "lat": 35.35657, "lng": 139.495239, "desc": "Garden of architect J.H. Morgan's own 1931 house at Daigiri 1122, damaged by fires in 2007 and 2008; rebuilding is planned.", "anchor": "#spot-15"},
  {"name": "Nie Er Memorial Square", "area": "Kugenuma Coast", "lat": 35.317192, "lng": 139.468046, "desc": "Seaside memorial to Nie Er, composer of China's national anthem, who drowned at Kugenuma Coast in 1935. At Kugenuma-Kaigan 2-18-18.", "anchor": "#spot-16"},
  {"name": "Katase Suwa Shrine", "area": "Katase", "lat": 35.317111, "lng": 139.486115, "desc": "Shrine founded in 723 in Katase, said to be the oldest branch of Suwa Taisha in Japan.", "anchor": "#spot-17"},
  {"name": "Katase-Enoshima Station", "area": "Katase Coast", "lat": 35.30889, "lng": 139.48333, "desc": "Odakyu terminus opened in 1929 at Katase-Kaigan 2-15-3, built like Ryugujo, the Dragon Palace.", "anchor": "#spot-18"},
  {"name": "Old Kondo House", "area": "Kugenuma-Higashi", "lat": 35.332902, "lng": 139.489044, "desc": "1925 villa by Arata Endo, a Frank Lloyd Wright apprentice, at Kugenuma-Higashi 8-1. Saved by citizens and relocated in 1981.", "anchor": "#spot-19"},
  {"name": "Tsujido Seaside Park (former firing range)", "area": "Tsujido West Coast", "lat": 35.32083, "lng": 139.45, "desc": "Park opened in 1971 at Tsujido Nishi-Kaigan 3-2, on the former shogunate, navy and US firing range returned in 1959.", "anchor": "#spot-20"},
  {"name": "Oguri-zuka Mound", "area": "Nishimatano", "lat": 35.379514, "lng": 139.486212, "desc": "Mound at Nishimatano 410, told in folklore as Oguri Hangan's grave and the entrance to the underworld. Legend only — please be respectful and do not enter private land.", "anchor": "#spot-21"},
  {"name": "Enoden Fujisawa Station", "area": "Minami-Fujisawa", "lat": 35.33722, "lng": 139.48722, "desc": "Terminus of the Enoden at Minami-Fujisawa 21-1. The line opened from here in 1902 and survived a near-closure in the 1960s.", "anchor": "#spot-22"},
  {"name": "Gotenbe Park (Fujisawa Goten site)", "area": "Fujisawa Goten", "lat": 35.35028, "lng": 139.48, "desc": "Park in Fujisawa 2-chome named after Tokugawa Ieyasu's Fujisawa Goten palace, used by three shoguns and demolished after 1657.", "anchor": "#spot-23", "note": "Pin is at Gotenbe Park, beside the former palace grounds"},
  {"name": "Kugenuma Beach (birthplace of Japanese surfing)", "area": "Kugenuma Coast", "lat": 35.3198083, "lng": 139.4707936, "desc": "Beach in Kugenuma-Kaigan where US servicemen surfed from 1951 and local students learned longboarding in 1961, founding Japan's first surfers' club in 1962.", "anchor": "#spot-24", "note": "Pin is at Kugenuma Coast, the beach district"},
  {"name": "Kugenuma Fushimi Inari Shrine", "area": "Kugenuma Coast", "lat": 35.320791, "lng": 139.463425, "desc": "Inari shrine at Kugenuma-Kaigan 5-11-17, founded in 1943 with a divided spirit from Kyoto Fushimi Inari Taisha.", "anchor": "#spot-26"},
  {"name": "Boat Jizo of Oba (Fune Jizo)", "area": "Oba", "lat": 35.358138, "lng": 139.452758, "desc": "Boat-shaped Jizo at Oba-Joshita 5202-7, site of the folklore of the old woman and the fall of Oba Castle. Legend only — please be respectful and do not enter private land.", "anchor": "#spot-27"},
];

// 座標未確認の記事（所在が確認できたら SPOTS へ移す）
var SPOTS_UNCONFIRMED = [
  {"no": 13, "area": "Katase / Enoshima", "title": "The Five-Headed Dragon and the Heavenly Maiden", "memo": "The legend spans the whole island, so no pin for now."},
  {"no": 25, "area": "Katase Coast", "title": "Nishihama Lifeguards — Japan's First Lifeguard Club", "memo": "座標未確認: the patrolled beach stretches about 1 km from the Sakai River to the Hikiji River and no single verified point was obtained, so no pin for now."},
];
