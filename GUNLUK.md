# Değişiklik günlüğü

En yeni kayıt üstte. Her iş için bir başlık aç: ne değişti, neden, hangi dosyada, nasıl denendi, ne eksik kaldı.

## 2026-12-25: Ritimli süperde tuşlar ve hasar

**İstek:** Ritim ekranında 1. oyuncu yalnızca WASD, 2. oyuncu yalnızca ok tuşlarını kullansın; zamanlamayı kaçıran, ne kadar kaçırdığına göre az hasar versin ya da hiç vermesin. Bütün modlarda geçerli.

- `core.js`: `Input.yon`. Tek oyunculuda `Input.press` iki tuş takımını birleştirdiği için ayrı tutuldu. Fatality de bunu kullanır.
- `ritim.js`: her okun puanı sapmayla azalır (3 kareye kadar 1, pencere ucunda .25, kaçan 0). Çarpan 0-1.35 (eskiden en az .75'ti). Toplam %10'un altındaysa süper çıkmaz, çubuk yine de boşalır.
- Bilgisayarın süperi değişmedi (çarpan 1): oyuncu yaklaşık %74 isabette ona eşitlenir.

**Denendi:** gerçek tuş olaylarıyla tek ve iki oyuncu, hikâye, yanlış tuş takımı, geç basma, hiç basmama; fatality. **Eksik:** gerçek telefon ve oyun kolu.

## 2026-12-25: Yeni adlar, Can'ın olta ve kasası, bloklanamayan süper, death metal finali

**İstek:** Kasket'in adı Zibo, Neydi'nin adı Kaan, final boss Belgin'in adı Zeynep, Sezer'in sevgilisi Zeynep'in adı Gülnaz olsun; Can'ın güçleri balıkçılık, süperi sanal kumar (kasa açılımı, hep kazansın) olsun; süper güç bloklanamasın; Omar'ın saçı taper fade olsun; hikâyenin son sahnesinde Remi Giresun'da death metal çalsın.

**Dikkat, adlar yer değiştirdi:** `zeynep` kimliği artık final boss, sevgili `gulnaz`. Aşağıdaki eski kayıtlarda Zeynep sevgiliyi, Belgin boss'u, Kasket ve Neydi de Zibo ile Kaan'ı anlatır. Kimlikler de değişti (`zibo`, `kaan`); `hat: 'kasket'` ise seyircilerin şapkasıdır, ona dokunma. Ödemedeki gizemli harf "B." yerine "Z." oldu.

**Var olan dosyalarda**

- `chars_can.js`: OLTA rakibi kendine çeker (`kb` eksi değer), TORİK TOKADI, KASA AÇILIMI (`kasaAc` yalnızca görüntü, vuran `odul`). `kasa` adı Levan'ın mermisinde kullanılıyor, `PROJ` adları ortak olduğu için çakışır.
- `fighter.js`, `match.js`: süper bloklanamaz (`sup`), "BLOK İŞLEMEZ!" yazısı; yapay zekâ süpere karşı blok yerine zıplar. Kural hikâyedeki rakiplerin süperleri için de geçerli.
- `heads.js`: Omar'ın saçı. `audio.js`: `death` şarkısı, `para` sesi. `hikaye_sahne.js`: `cal: 2`.
- Denge: süper bloklanamayınca Kaan zayıfladı, İlker, Omar ve Sezer güçlendi; `def` ile düzeltildi.

**Denge (yapay zekâ kendisiyle, dövüşçü başı yaklaşık 450 maç, hata payı ±5 puan)**

| | Mete | Omar | Anıl | Bora | İlker | Uğur | Sezer | Bigo | Remi | Deniz | Can | Zibo | Kaan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Normal | 48 | 46 | 47 | 47 | 59 | 43 | 46 | 52 | 56 | 45 | 48 | 51 | 60 |
| Gani | 47 | 52 | 50 | 52 | 48 | 52 | 50 | 46 | 50 | 59 | 45 | 49 | 47 |

**Denendi:** 13 dövüşçünün ve 11 hikâye rakibinin süperi blok tuşu basılıyken; bütün ara sahneler; hikâye maçları (1, 9 ve 13 yine kazanılamıyor); ritim ekranı ve fatality; menüler.

**Eksik:** Şarkı kulakla dinlenmedi, yalnızca notaların ölçüsü sayıldı. Gerçek telefonda ve oyun kolunda denenmedi. Zibo ve Kaan'ın boyu ve kilosu tahmin.

## 2026-12-25: Ritimli süper, fatality, Kasket ve Neydi, oynanan Remi

**İstek:** Oyunun adından "Kadıköy sokak dövüşü" kalksın; süper atılınca GTA San Andreas'taki zıplayan araba gibi, hareket tuşlarıyla oynanan ayrı bir ekran açılsın; Bora'nın final maçında yön tuşlarıyla fatality olsun; Remi'nin sahnesi oynansın; İlker boss maçında daha enerjik olsun; Uğur Havacılar'da, Mete Pendik'te Macrocenter'ın yakınında otursun; rapçi bir karakter bir sahneye girip "beni yaktın söndürdün" desin; isimleri unutan motorcu bir karakter alakasız bir sahneye girsin, ikisi de diğer modlarda oynansın.

**Yeni dosyalar:** `js/ritim.js` (`Ritim`, `Bitiris`), `js/chars_sokak.js` (Kasket, Neydi).

**Nasıl çalışıyor**

- Ritim ekranı hasar vermez, yalnızca süperin gücünü belirler (`Fighter.ritimK`, .75-1.35). Neden: her dövüşçünün kendi süperi ve dengesi bozulmasın. %80 ve üstünde rakip sersemler ve menzile çekilir, iyi oynayan boşa süper atmasın diye.
- Ekran `Fight.ara` içinde yaşar, `Game.stack` kullanılmadı: yığın dokunmatik tuşları gizliyor.
- Fatality `Fighter.ko` başında araya girer. Belgin ölmez, çünkü sonraki sahnede konuşuyor.
- Deniz ritim ekranında da kimseye dokunmaz, konuşur.

**Hikâye (`hikaye.js`):** 3, 4, 5 ve 14'te Mete ile Uğur'un evleri geçiyor, Uğur 5. bölümde arka sokağı tutuyor. Neydi 7'nin, Kasket 9'un başında bir kez giriyor. 12. bölüm ikiye bölündü: kavga artık Remi - Vehbi Bey maçı (`hikaye_tasra.js` içinde Vehbi'nin güçleri). 10. bölümde İlker daha hızlı yürüyor, çabuk toparlanıyor, enerjisi çabuk doluyor.

**Diğer:** seçim ızgarası 7 x 2 oldu ve doldu; Ayarlar'a RİTİMLİ SÜPER eklendi; `f.yanlis` göstergede yanlış isim yazar.

**Denge (yapay zekâ kendisiyle, dövüşçü başı yaklaşık 290 maç, hata payı ±6 puan, ritim ekranı olmadan)**

| | Mete | Omar | Anıl | Bora | İlker | Uğur | Sezer | Bigo | Remi | Deniz | Can | Kasket | Neydi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Normal | 44 | 54 | 48 | 51 | 65 | 42 | 47 | 49 | 51 | 46 | 54 | 45 | 53 |
| Gani | 51 | 47 | 56 | 59 | 48 | 46 | 43 | 49 | 53 | 64 | 43 | 45 | 45 |

**Denendi:** bütün ara sahneler sona kadar; 1, 9 ve 13. maç kazanılamıyor, diğerleri kazanılıyor; ritim ekranı 13 dövüşçüyle, WASD ve yön tuşlarıyla, mola sırasında; fatality başarılı ve başarısız; menüler ve telefon görünümü.

**Eksik:** Gerçek telefonda ve oyun kolunda denenmedi. Kasket ve Neydi'nin adları, boyları ve kiloları tahmin. İlker Normal'de, Deniz Gani'de güçlü kaldı. Ritim ekranı insan oyuncunun süperini güçlendirebilir, bilgisayarınki hep %100.

## 2026-12-25: Can, Ankara, Batum, yeni görünüşler, hikâye 14 bölüm

**İstek:** Deniz hikâyede bir bölüm oynansın, Ankara haritası gelsin, "kanser" rakibin görünüşünü değiştirsin; Anıl futboldan hoşlanmasın ve her modda kot giysin; Can eklensin, Gürcistan'da laptop çalıp uzaktan bilgi versin, kimseyle yüz yüze gelmesin, süperinde havaya ateş etsin; Omar ve İlker Abi fotoğraflarına benzesin, Omar'ın süperi arabası olsun; Ece'nin adı Zeynep olsun; Remi parasını alamadığı patronla kavga edip Giresun'a dönsün, ötekiler karışmasın; İlker, Remi ve Bigo eski arkadaş olsun; Bigo'nun pastayla ilgisi kalmasın, gücü zaza (cigcig) olsun; Uğur "BEN HAKLIYIM" diye kafa atsın; İlker'in zazalı dövüşü Bora'nın öfkesi gibi özel olsun.

**Yeni dosyalar:** `chars_can.js` (Can), `hikaye_tasra.js` (Levan, Nihat Bey, Vehbi Bey), `stage_ankara.js`, `stage_batum.js`, `stage_giresun.js` (yalnızca son sahne).

**Hikâye:** 1-7 aynı sırada (Ece artık Zeynep). 8 Can - Levan (Batum), 9 İlker - Baron (kazanılamaz), 10 İlker zazalı - Baron, 11 Deniz - Nihat Bey (Ankara), 12 Remi ile patron (yalnızca ara sahne), 13 Bora - Belgin (kazanılamaz), 14 Bora metal öfkesi - Belgin. Bölümün `mac` alanı olmayabilir: o zaman yalnızca ara sahnedir.

**Var olan dosyalarda**

- `chars.js`, `heads.js`: Omar ve İlker'in görünüşü baştan çizildi, Anıl kot giydi. `chars_ek.js`: Bigo'nun güçleri duman oldu, pasta kalktı.
- `moves.js`, `fx.js`: Omar'ın süperi Getz, Uğur'un özeli kafa. Uğur'un kare dalgası silindi.
- `fighter.js`, `figure.js`: `kanser` artık getter/setter, değer atanınca hasta paleti takar, silinince eskisini geri verir. `pal.key` hasta kolların önbellekte sağlamlarla karışmasını önler.
- `match.js`: hücum gücü `sp1` olan dövüşçü (İlker, Uğur) için yapay zekâ genelleşti.
- `hikaye.js`: `dumanli` ekran dalgalanması, `vur` ara sahne isabeti. `audio.js`: `ankara`, `batum`, `cigcig` şarkıları.

**Denge (yapay zekâ kendisiyle, dövüşçü başı yaklaşık 440 maç, hata payı ±5 puan)**

| | Mete | Omar | Anıl | Bora | İlker | Uğur | Sezer | Bigo | Remi | Deniz | Can |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Normal | 49 | 53 | 46 | 47 | 62 | 43 | 52 | 55 | 48 | 45 | 50 |
| Gani | 47 | 47 | 46 | 56 | 51 | 44 | 46 | 50 | 50 | 60 | 50 |

**Denendi:** bütün ara sahneler sona kadar; 1, 9 ve 13. maç hiç kazanılamıyor, diğerleri Normal ayarında %50-96 kazanılıyor; menüler, seçim, dokunmatik ve 11 dövüşçünün turnuvası.

**Eksik:** Gerçek telefonda ve oyun kolunda denenmedi. Can'ın boyu ve kilosu tahmin. İlker Normal'de, Deniz Gani'de güçlü; Uğur biraz zayıf. Yeni haritalar fotoğraf görülmeden çizildi. Eski kaydı olan oyuncuda bazı yeni bölümler açık gelir.

## 2026-12-25: Kaçırılan Ece, Deniz, Kız Kulesi, metal öfkesi

**İstek:** İlk kavgada Sezer'in deri ceketi yırtılsın, Ece'yi eski sevgilisi kaçırsın ve telefon yerine o aransın; Bigo ile Remi'nin rolü aynı kalsın; final boss mor saçlı feminist bir kadın olsun, Bora önce yenilsin, herkes moral versin, metal öfkesiyle dönsün ve dövüş epik yeni bir haritaya taşınsın; Bora 360 TL'ye rezalet soslu döner satan dönerciyle dövüşsün; dil yetişkin ve ağzı bozuk olsun; Deniz sahnelere alakasız laflarla girsin, diğer modlarda oynansın ve yalnızca konuşarak hasar versin.

**Yeni dosyalar:** `js/chars_deniz.js` (Deniz), `js/hikaye_rakip.js` (Hıdır Usta, Belgin), `js/stage_kule.js` (Kız Kulesi haritası).

**Hikâye (11 bölüm):** 1 Sezer (kazanılamaz, ceket yırtılır), 2 Omar + İlker, ardından Ece kaçırılır, 3 Uğur - Sarp, 4 Mete - Şevko, 5 Anıl (kel) - Cemo, 6 Bora - Hıdır Usta, 7 Anıl + Bora - Cemo + Sarp, 8 İlker - Baron (kazanılamaz), 9 İlker (zazadan sonra) - Baron, 10 Bora - Belgin (kazanılamaz), 11 Bora (metal öfkesi) - Belgin, Kız Kulesi.

**Var olan dosyalarda**

- `fighter.js`: `laf` vuruşları, `lafaTut`, metal vuruş efektleri. `match.js`: `kanserTick` (zamanla işleyen hasar).
- `hikaye.js`: bölümler baştan yazıldı; ceket yırtılması, ekran bozulması (`bozul`, `dalgaCiz`); bölüm listesi 11 satıra sığacak kadar sıkıştı.
- `chars.js`, `figure.js`, `heads.js`: Sezer'in deri ceketli ve yırtık ceketli paletleri, Bora'nın metal paleti. Seçim ekranı yalnızca ilk iki paleti kullanır.
- `scenes.js`: seçim ızgarası 6 x 2, kapakta 10 kişi, turnuva 9 rakip. `ui.js`: Bora'nın turnuva haritası Kız Kulesi oldu.
- `hikaye_sahne.js`: `getz` çizimi `renk` alır; kaçıran siyah araba da bununla çizilir.
- `audio.js`: `kule` şarkısı, distortion ve gök gürültüsü sesleri, konuşma sesi.

**Denge (yapay zekâ kendisiyle, zorluk başına dövüşçü başı yaklaşık 530 maç, hata payı ±4 puan)**

| | Mete | Omar | Anıl | Bora | İlker | Uğur | Sezer | Bigo | Remi | Deniz |
|---|---|---|---|---|---|---|---|---|---|---|
| Normal | 48 | 50 | 47 | 48 | 61 | 49 | 44 | 53 | 53 | 45 |
| Gani | 49 | 50 | 51 | 58 | 38 | 50 | 48 | 45 | 51 | 55 |

Deniz'in `def` değeri bu tablodan sonra .98'den .94'e indi; Deniz sütunu yeni değerle ayrıca ölçüldü.

**Denendi:** bütün ara sahneler sona kadar; 1, 8 ve 10. maç hiç kazanılamıyor, diğerleri Normal ayarında %54-79 kazanılıyor; klavyeyle seçim, harita ve dövüş; dokunmayla seçim; 10 dövüşçünün turnuva sonu.

**Eksik:** Gerçek telefonda ve oyun kolunda denenmedi. İlker Normal'de güçlü, Gani'de zayıf. Deniz'in boyu ve kilosu tahmin. Eski kaydı olan oyuncuda yeni bölümlerin bir kısmı açık gelir.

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
