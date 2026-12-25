# Değişiklik günlüğü

En yeni kayıt üstte. Her iş için bir başlık aç: ne değişti, neden, hangi dosyada, nasıl denendi, ne eksik kaldı.

## 2026-12-25: Bigo, Remi, üç yeni harita, hikâye baştan yazıldı

**İstek:** Dayı'nın adı Bigo olsun, cümle sonunda "cürüm" desin, zaza uzatsın; Bigo ve metalci Remi hikâye dışında oynanabilsin; Getz Omar'ın olsun ve hikâye onun üzerinden ilerlemesin; Anıl kel başlayıp saçına kavuşsun; rakip çeşidi artsın; Üsküdar, Yenidoğan, Havacılar eklensin; diyaloglar gerçekçi olsun. Sezer'in ilk sahnesi ve Bigo'nun final sahnesi korunsun.

**Yeni dosyalar:** `js/chars_ek.js` (Bigo, Remi), `js/stage_uskudar.js`, `js/stage_yenidogan.js`, `js/stage_havacilar.js`.

**Hikâye (8 bölüm):** Omurga artık Sezer'in çalınan telefonu. 1 Sezer (kazanılamaz), 2 Omar + İlker, 3 Uğur - Sarp, 4 Mete - Şevko, 5 Anıl (kel) - Cemo, 6 Anıl + Bora - Cemo + Sarp, 7 İlker - Baron (kazanılamaz), 8 İlker (kızarmış göz) - Baron. Remi yalnızca 6. bölümün başında, kısa bir sahnede.

**Var olan dosyalarda**

- `hikaye_karakter.js`: Dayı çıktı; Sarp, Şevko, Cemo geldi. Eşofman çizimi `chars_ek.js` içindeki `KUMAS`'a taşındı.
- `scenes.js`: 7 dövüşçüye ve 4 haritaya göre yazılmış yerler `IDS.length` ve `MAPS.length` kullanıyor. Turnuva 8 rakip; zorluk artışı aynı aralığa yayıldı (tam aynı değil, son maç hâlâ en zoru).
- `chars.js`, `heads.js`: Anıl'ın üçüncü paleti `kel: 1`. Seçim ekranı yalnızca ilk iki paleti kullanır.
- `hikaye_sahne.js`: `kadro` içinde `cal: 1` gitar çaldırır; `gitar` ve `telefon` duruşları.
- `ui.js`: Mete'nin turnuva haritası Yenidoğan, Uğur'un Üsküdar, Anıl'ın Havacılar oldu. Yoksa yeni haritalar turnuvada hiç çıkmazdı.
- `fighter.js`: İlker `def` 1.14 -> 1.10, Anıl .98 -> 1.02.
- `audio.js`: `uskudar`, `yenidogan`, `havacilar`, `remi` şarkıları.

**Denge (yapay zekâ kendisiyle, zorluk başına dövüşçü başı 472 maç, hata payı yaklaşık ±4,5 puan)**

| | Mete | Omar | Anıl | Bora | İlker | Uğur | Sezer | Bigo | Remi |
|---|---|---|---|---|---|---|---|---|---|
| Normal | 46 | 46 | 44 | 50 | 62 | 49 | 49 | 53 | 50 |
| Gani | 56 | 44 | 50 | 55 | 42 | 52 | 49 | 49 | 53 |

**Denendi:** 13 ara sahnenin hepsi sona kadar; bütün hikâye maçları (1 ve 7 hiç kazanılamıyor, diğerleri Normal ayarında %63-83); klavyeyle seçim, harita ve dövüş; dokunmayla seçim; 9 dövüşçünün turnuva sonu.

**Eksik:** Gerçek telefonda ve oyun kolunda denenmedi. İlker Normal'de hâlâ biraz güçlü, Gani'de biraz zayıf. Yenidoğan ve Havacılar fotoğraf görülmeden çizildi. Eski sürümde hikâyeyi bitirmiş oyuncuda 8. bölüm açık gelir.

## 2026-12-25: Hikâye modu ve Çamsan Park AVM

**İstek:** Çamsan Park AVM haritası; diyaloglu, ara sahneli bir hikâye. Sezer iki kekoya kaçınılmaz biçimde yenilir, İlker Abi ile Omar Getz'le gelir ve aralarında geçiş yaparak dövüşür, bütün karakterler oynanır, sonda İlker Abi boss'a yenilip sigarayla geri döner.

**Yeni dosyalar**

| Dosya | İçerik |
|---|---|
| `js/stage_camsan.js` | `camsan` haritası (seçilebilir) ve `camsan_gece` (yalnızca hikâye) |
| `js/hikaye_karakter.js` | Berko, Tayfo, Baron (dövüşür); Ece, Dayı (yalnızca ara sahne); hareketleri, kafaları, sayıları |
| `js/hikaye_sahne.js` | Ara sahne motoru: `Sahne`, `Oyuncu`, konuşma kutusu, Getz çizimi |
| `js/hikaye.js` | 7 bölümün diyalogları ve maç ayarları, bölüm menüsü, `HikayeDovus` |
| `araclar/denge.html` | Yapay zekâyı kendisiyle dövüştürüp kazanma oranı ölçer (`?sn=40&lv=1,3`) |

**Var olan dosyalarda**

- `match.js`: takım maçı (`o.takim`, `degis`, `takimTick`) ve kaybetmesi yazılmış maç (`o.yenilmez`, `yazgi`). Bu ayarlar verilmezse maç eskisi gibi işler.
- `fighter.js`: `hpMin`. Can bunun altına inmez, varsayılan 0.
- `core.js`: DEĞİŞTİR tuşu (`tg`; E / Num 7 ya da U / oyun kolunda select) ve `Settings.hikaye` ilerleme kaydı.
- `heads.js`: `konus`, `uzgun`, `saskin` ifadeleri; `pal.kizil` ile kırmızı göz.
- `chars.js`: İlker'in son paleti kırmızı gözlü hali. Seçim ekranında çıkmaz.
- `figure.js`: `ch.el` ile el rengi değişir (Dayı'nın tahta elleri).
- `ui.js`: bekleyen dövüşçünün can çubuğu, `MAPS` içinde Çamsan. Sezer'in turnuva haritası Kadıköy yerine Çamsan oldu.
- `scenes.js`: menüde HİKÂYE; harita seçimi artık `MAPS` uzunluğuna göre çiziliyor; `Fight` içine `o.mac` ek ayarları.
- `audio.js`: `camsan` şarkısı ve yeni sesler.
- `index.html`: yeni dosyalar, `?v=8`, takım maçında görünen DEĞİŞ düğmesi.
- Düzeltme: turnuva haritasında tam ekran düğmesi skorun son hanesini kapatıyordu.

**Denendi**

- 12 ara sahnenin tamamı baştan sona yürütüldü.
- Hikâye maçları yapay zekâya oynatıldı. Kaybedilmesi gereken 1. ve 6. maç: 48 denemede 0 galibiyet. Diğer beş maçta aynı seviyedeki (Normal) oyuncu %67-96 kazanıyor.
- Klavyeyle menü, sahne atlama, dövüş, geçiş; dokunmatikte geçiş; turnuvada kazanma ekranı.

**Bilinenler**

- Hikâye maçları zorluk ayarından bağımsız, hep Normal.
- Eski denge ölçümü: Normal'de İlker güçlü (%63), Anıl zayıf (%41). Dokunulmadı.
- Gerçek telefonda ve oyun koluyla denenmedi.
