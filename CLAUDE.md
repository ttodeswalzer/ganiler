# Ganiler: geliştirme notları

Tarayıcıda çalışan, Street Fighter tarzı 2D dövüş oyunu. Oyuncuya yönelik bilgiler README.md dosyasında.
Kullanıcıyla ve oyun içindeki metinlerde Türkçe kullan.

## Çalıştırma ve yayın

- Kütüphane, paket ya da derleme yok. `index.html` dosyasını tarayıcıda açmak yeterli.
- `main` dalına gönderilen her şey birkaç dakika içinde herkesin oynadığı adrese yansır: https://ttodeswalzer.github.io/ganiler/
- **Günlük:** işe başlarken `GUNLUK.md` dosyasının en üst kaydını oku, bitince ne yaptığını ve nedenini oraya ekle. Kod yorumlarında neden öyle yapıldığını yaz.
- Birden fazla kişi çalışıyor. İşe başlamadan önce `git pull` yap, göndermeden önce tekrar kontrol et. `git push --force` kullanma.
- **Her yayında `index.html` içindeki bütün `?v=N` sayılarını bir artır.** Yoksa oyuncuların tarayıcısı eski dosyaları kullanır.
- Depo herkese açık. Commit'lerde GitHub'ın `noreply` adresini kullan, dosyalara kişisel bilgi yazma.

## Dosyalar

Betikler ortak kapsamda, `index.html` içindeki sırayla yüklenir (modül yok).

| Dosya | İçerik |
|---|---|
| `js/core.js` | Sabitler, ayarlar, klavye / oyun kolu / dokunmatik girdisi |
| `js/figure.js`, `js/sprite.js` | İskelet ve beden çizimi, hız için önbellek |
| `js/chars.js`, `js/heads.js` | Görünüş, boy, kilo, renkler, laflar; kafalar |
| `js/poses.js` | Pozlar ve ortak vuruşlar (`NORMALS`) |
| `js/moves.js` | Özel güçler, süperler, galibiyet hareketleri |
| `js/fighter.js` | Dövüşçü durumları, `STATS`, güç, enerji, blok |
| `js/match.js` | Raund, çarpışma, kamera, yapay zekâ (`AI`, `AIP`) |
| `js/chars_ek.js` | Bigo ve Remi: bütün parçaları tek dosyada; ortak eşofman çizimi (`KUMAS`), zaza |
| `js/chars_deniz.js` | Deniz: bütün parçaları tek dosyada; konuşarak vurma |
| `js/chars_can.js` | Can: bütün parçaları tek dosyada; olta, torik, kasa açılımı, `laptopEl` |
| `js/chars_sokak.js` | Zibo (rapçi) ve Kaan (unutkan motorcu): bütün parçaları tek dosyada; motor çizimi |
| `js/ritim.js` | Dövüşün yerine geçen ekranlar: ritimli süper (`Ritim`) ve fatality (`Bitiris`) |
| `js/fx.js`, `js/audio.js` | Efekt ve mermiler; kodla üretilen ses ve müzik |
| `js/stages.js`, `js/stage_*.js` | Harita altyapısı; Kadıköy, Grange Bar, Modsan, Çamsan Park AVM (gündüz ve gece), Üsküdar, Yenidoğan, Havacılar, Kız Kulesi (fırtına), Ankara, Batum. `stage_giresun.js` yalnızca hikâyenin sonunda görünür, `MAPS`'te yok. `apartman` ve `dukkan` ortak çizimler |
| `js/ui.js`, `js/scenes.js`, `js/main.js` | Göstergeler, menüler ve ekranlar, ana döngü |
| `js/hikaye.js` | Hikâye modu: bölümler, diyaloglar, maç ayarları (`BOLUMLER`) |
| `js/hikaye_sahne.js` | Ara sahne motoru: `Sahne`, `Oyuncu`, konuşma kutusu, Getz |
| `js/hikaye_karakter.js` | Yalnızca hikâyedekiler: Berko, Tayfo, Sarp, Şevko, Cemo, Baron, Gülnaz |
| `js/hikaye_rakip.js` | Yalnızca hikâyedekiler: Hıdır Usta (dönerci), Zeynep (final boss) |
| `js/hikaye_tasra.js` | Yalnızca hikâyedekiler: Levan (Batum), Nihat Bey (Ankara), Vehbi Bey (Grange'ın patronu, Remi'nin rakibi) |
| `araclar/denge.html` | Yapay zekâyı kendisiyle dövüştürüp kazanma oranı ölçer (`?sn=40&lv=1,3`) |

## Karakterler

Tarifler oyunun sahibinden geldi. Görünüşü değiştirirken bunlara sadık kal.

| id | Tarif | Boy / kilo |
|---|---|---|
| `mete` | Kaslı, hafif uzun saçlı, keçi sakal ve bıyık, dövmeli | 185 / 88 |
| `omar` | İri yapılı, kısa siyah saç (taper fade: yanlar tene karışır, tepe dokulu), ince bıyık ve çene sakalı, mavi-lacivert kareli kazak, makara biri; süperi Getz'ini çağırıp ezmek | 187 / 92 |
| `anil` | Turuncu saçlı, tipik Trabzonlu, Trabzonspor formalı, her modda kot pantolonlu, hafif göbekli ama güçlü; futboldan hoşlanmaz | 178 / 78 |
| `bora` | Tel gibi, uzun saçlı metalci, yuvarlak gözlüklü mühendis, Opeth tişörtlü, bol paça kot | 192 / 74 |
| `ilker` | Buzdolabı gibi, krem bereli, güneş gözlüklü, uzun açık saçlı ve sakallı metalci, Warcraft tişörtlü | 180 / 118 |
| `ugur` | Kare kafalı, sade biri, biraz yapılı; kafa atarken "BEN HAKLIYIM" diye bağırır | 178 / 84 |
| `sezer` | Uzun saçlı, sakalsız, hafif göbekli, siyah giyinir; özel gücü kolunu çıkarıp fırlatmak | 181 / 79 |
| `bigo` | Kel, kalın enseli, sarı camlı damla gözlük, bordo eşofman, tahta eller; cümle sonunda "cürüm" der; bütün gücü zaza (cigcig), pastayla ilgisi yok | 187 / 100 |
| `remi` | Sıska metalci, uzun kumral saç, ters lacivert şapka, bıyık ve keçi sakal; kimsenin tarafını tutmaz, Giresunlu | 181 / 62 |
| `deniz` | Uzun düz koyu kahve saç, yeşil göz, kırmızı V yaka tişört, kolunda ince çizgi dövme; sahneye girip konuyla ilgisiz şeyler anlatır | 168 / 58 |
| `can` | Ortadan ayrık koyu saç, gür siyah sakal, lacivert tişört, siyah kolluk; Batum'da yaşar; güçleri balıkçılık, süperi sanal kumar (kasa açar, hep kazanır) | 180 / 82 |
| `zibo` | Rapçi; açık renk kasket, kısa sakal, küpe, koyu kot gömlek | 183 / 95 |
| `kaan` | Üstü çıplak, dövmeli, dikik siyah saç, geniş favori, tünel küpe; herkesin adını unutur, süperi uzun çatallı motorla ezmek | 180 / 86 |

## Dövüş kuralları

- **Güç kilodan hesaplanır** (`powOf`). Karakterlere elle güç sayısı yazma.
- **Enerji kilonun boya oranından hesaplanır** (`bulk`, `enMaxOf`, `enRegOf`). İnce olanın deposu büyüktür ve çabuk dolar. Ağır olan çabuk yorulur, sert vuruştan sonra geç toparlanır (`heavyLag`) ve alçak zıplar (`jumpOf`).
- Yürüme hızı (`wf`, `wb`, `jx`) ve savunma (`def`) `STATS` içinde elle ayarlanır. Kilo değişirse hızı da ona uydur. Dengeyi `def` ile kur.
- Vuruş, özel güç, fırlatma ve blok enerji harcar (`EN`). Süper harcamaz, kendi çubuğunu kullanır.
- Enerji azken sert vuruş hafife döner ve özel güç çıkmaz. Blokta enerji biterse savunma kırılır.
- **Süper bloklanamaz** (`Fighter.take` içindeki `sup`; süperden çıkan mermiye `Match.fire` `sup: 1` koyar). Kaçmak ya da zıplamak gerekir; yapay zekâ da blok yerine zıplar.
- Blok tuşu süper dışında her yükseklikteki vuruşu tutar. Geri basarak savunmada alçak vuruşlar için eğilmek gerekir.
- Yürürken yumruk ve tekme atılabilir. Bu yüzden fırlatma ileri + yumruk değil, blok + sert yumruktur.
- **Deniz asla fiziksel şiddet uygulamaz**, yalnızca konuşarak hasar verir. `ch.laf: 1` ve `normals` içindeki `laf` (sesin menzili) bunu sağlar; vuruş kutusu uzuvdan hesaplanmaz, fırlatma yerine `lafaTut` çalışır. Pozlarında eli rakibe uzatma.
- **Zamanla işleyen hasar:** `f.kanser = { t: kare, v: kare başına can }`, `Match.kanserTick` işler. Raund başında silinir. Değer atanınca dövüşçünün görünüşü de değişir (`hastaPal`, `hastaYuz`), silinince düzelir.
- **Ritimli süper:** `Match` süper parlaması bitince `ritimBasla(f)` çağırır, `Fight.ara` dolar ve dövüş durur. Sonuç `f.ritimK` (hasar çarpanı, 0-1.35; 0 ise süper hiç çıkmaz). Yönler `Input.press` yerine `Input.yon` ile okunur: tek oyunculuda ok tuşları 1. oyuncuya sayılmaz, yalnızca WASD. Bilgisayar, gösteri maçı ve denge ölçümü ekranı görmez, çarpanı 1'dir. `Game.stack` yerine `Fight.ara` kullanılır, çünkü yığın dokunmatik tuşları gizler. Telefonda ok yolu üstte çizilir.
- `ara.ust` doluysa ekran dövüşün üstüne çizilir, boşsa yerine geçer. `Fight`'tan türeyen sınıf kendi efektini çizmeden önce `if (this.ara) return;` demeli.
- `f.yanlis = { t, s }`: Kaan'ın sorusu değince rakibin adı göstergede yanlış yazılır. `f.cevik`: 1'den küçükse vuruştan sonra çabuk toparlanır ve yerinde seker.
- Anıl, Mete'den bir tık zayıf kalmalı. Bora'nın yumrukları eğilen rakibe de değmeli (`normals` içindeki `lpHb` pozu bunun için).

## Hikâye modu

Diyalog değiştirmek ya da bölüm eklemek için yalnızca `hikaye.js` yeter. Adımların dili `hikaye_sahne.js` başında:

```js
['sezer', 'Kahvem soğudu mu?', 'ko'],          // kim, ne diyor, yüz ifadesi
{ git: { sezer: 900 }, v: 4 },                 // yürüt
{ poz: { sezer: 'otur' }, bekle: 40 },         // duruş, 40 kare bekle
```

- **Omurga:** Gülnaz'ı eski sevgilisi Berko kaçırır, Ganiler semt semt arar. Final boss Zeynep'tir. Getz Omar'ındır ve hikâye onun üzerinden yürümez.
- **Zeynep:** kötülüğü feminist ya da kilolu olması değil, Gülnaz'ı dinlememesidir. Kilo ve cinsiyetle dalga geçen replik yazma.
- **Dil:** yetişkinlere göre, duygusal ve gerçekçi; yer yer küfürlü ("hassiktir" düzeyinde). Nutuk, süper kahraman lafı yok. Sezer'in kafe sahnesi ve Bigo'nun zaza sahnesi mutlaka kalır.
- **Anıl** hikâyeye kel başlar (`pals` sonundaki `kel: 1`), 5. bölümün sonunda kafasına losyon dökülür, 7. bölüme saçlı girer. Bigo hikâyede oynanmaz, Remi yalnızca 12. bölümde oynanır.
- **Futbol yok:** Anıl forma giyer ama futboldan hoşlanmaz. Hikâyenin hiçbir yerinde futbol lafı geçmez.
- **Abiler:** İlker Abi, Bigo ve Remi eski üç arkadaş, ötekilerin abisidir.
- **Can** öteki Ganilerle hiç aynı sahneye girmez, yalnızca telefonla konuşur (8. bölüm, Batum). Sahnede olmayan biri konuşunca yalnızca portresi çıkar.
- **Deniz** yalnızca 11. bölümde (Ankara) oynanır; olaydan haberi olmadan yanlış evrakı yanlış kişiye yollar.
- **Remi'nin sahnesi** (12. bölüm) ana olaydan bağımsızdır: Remi oynanır, rakibi Vehbi Bey'dir, öteki Ganiler yalnızca izler.
- **Evler:** Uğur Havacılar'da oturur. Mete Pendik'te, Macrocenter'ın dibinde oturur ve bunu her konuşmasında belli eder.
- **Tek seferlik misafirler:** Zibo yalnızca 9. bölümün başında girer, tek repliği "Beni yaktın, söndürdün." Kaan yalnızca 7. bölümün başında girer, isimleri unutur. İkisinin de olayla ilgisi yok, açıklama ekleme.
- **Fatality:** `mac.fatal` (14. bölüm). `Fighter.ko` düşmeden önce `Match.bitirme`'yi çağırır, `Bitiris` yön tuşlarını sorar. Başarılamazsa normal nakavt olur. Zeynep ölmez, sonraki sahnede konuşur.
- **Ceket:** Sezer'in son iki paleti deri ceketli (`deri`) ve kolu yırtık (`yirtik`). 1. bölümde can `mac.yirt[0]` altına inince palet değişir (`HikayeDovus.tick`).
- **Adlar:** Sezer'in sevgilisi Gülnaz (`gulnaz`), final boss Zeynep (`zeynep`). Eski kayıtlarda sırasıyla Zeynep ve Belgin diye geçerler; `GUNLUK.md` okurken karıştırma.
- **Son sahne:** Remi Giresun'da death metal çalar (`death` şarkısı, `cal: 2` saç savurup böğürür).
- **Metal öfkesi:** Bora'nın son paleti (`metal: 1`) yüz boyası, distortion'lı vuruş sesi ve yazısı getirir. Vuruşlar `W.dist` değerini yükseltir, `HikayeDovus` ekranı buna göre bozar (`bozul`). Sarsıntı ayarı kapalıysa ekran bozulmaz.
- **Zaza hâli:** İlker'in son paleti (`kizil: 1`) 10. bölümde aynı düzeni kullanır: bas vuruş sesi, yeşil duman, dalgalanan ekran (`dumanli`), kendi şarkısı (`cigcig`). İlker bu maçta daha hızlı yürür, enerjisi çabuk dolar, `cevik` ile vuruşu kısalır.
- **Takım maçı:** `mac: { biz: ['omar', 'ilker'], onlar: ['berko', 'tayfo'], harita: 'camsan' }`. `kaybet: 1` maçı kazanılamaz yapar (`Match.yazgi`).
- Takım maçında `f[0]` ve `f[1]` değişir; dövüşçüyü değişkende saklama.
- Hikâye karakterleri `CHARS` dizisinde değil yalnızca `CH` içindedir, bu yüzden seçim ekranında ve turnuvada çıkmazlar.
- `Fight`'tan türemeyen dövüş ekranı otomatik duraklamaz ve dokunmatik tuşları göstermez (`main.js`).
- `Show` kurucusu `tick`'i çağırır: alt sınıfın alanları o sırada tanımsızdır.
- Denemek için konsoldan `Hikaye.basla(5)` (0'dan sayar), sahneyi atlayıp dövüşe girmek için `Hikaye.basla(5, 1)`.

## Yeni içerik eklerken

- **Karakter:** `CHARS` (chars.js), `HEADS` (heads.js), `MOVES` ve `WIN` (moves.js), `STATS` (fighter.js), `AIP` (match.js), `ACC`, `ACC2` ve `HOME` (ui.js), ses (audio.js), kapaktaki sıra (scenes.js başındaki `order`). Hepsini tek dosyada tutmak için `chars_ek.js` örnek alınabilir. Ekranlar `IDS.length`'e göre çizilir; yalnızca seçim ızgarası 7 x 2 (en çok 13 dövüşçü + rastgele), 14. dövüşçü için `Select.cell` ve `mv` değişmeli.
- **Harita:** yeni `js/stage_*.js` dosyası (`STAGES` kaydı), `index.html` içine betik satırı, `MAPS` (ui.js), turnuva haritasındaki `PIN` (scenes.js), müzik (audio.js). Harita seçme ekranı `MAPS` uzunluğuna göre çizilir; `scenes.js` içindeki `thumb` kamera tablosuna da ekle.
- **Tuş:** `ACT`, `ACT_LIST`, `ACT_NAME`, `DEFAULT_KEYS` ve oyun kolu eşlemesi (core.js), dokunmatik düğme (index.html), README tablosu. Eski kayıtlı ayarlarda yeni tuş bulunmaz, `Store.load` bunu tamamlar.
- **Vuruş:** Vuruş kutusu pozdaki uzuvdan hesaplanır (`boxOf`). Poz değişince menzil de değişir.

## Hız

- Oyun saniyede 60 adım ilerler, ekran daha hızlıysa ara kareler hesaplanır. Oyun mantığını çizim koduna koyma.
- Uzuvlar ve arka plan önbelleğe alınır. Çizimde her karede değişen bir şey eklersen önbelleği boşa çıkarmadığına bak.
- Tarayıcıda donanım hızlandırma kapalıyken de akıcı kalmalı.

## Göndermeden önce

1. Değişen her dosya için `node --check js/dosya.js` çalıştır (Node varsa).
2. Oyunu aç, tarayıcı konsolunda hata olmadığını gör.
3. Değişen karakterle bir raund oyna: yürü, vur, blok yap, özel gücü ve süperi kullan. Görünüş değiştiyse eğilme, zıplama ve yere düşmeye de bak.
4. Kontroller ya da kurallar değiştiyse README.md ve bu dosyayı güncelle.
5. `?v=N` sayılarını artır.

## Açık işler

- Seçim ızgarası doldu: 13 dövüşçü + rastgele = 14 kutu. Yeni dövüşçü eklenecekse `Select.cell` (scenes.js) değişmeli.
- Grange Bar ve Modsan hayal edilerek çizildi, gerçek fotoğraflara göre düzeltilebilir.
- Yenidoğan, Havacılar, Ankara, Batum ve Giresun fotoğraf görülmeden çizildi.
- Kız Kulesi'nin terası gerçeğine göre değil, final sahnesi için hayal edilerek çizildi.
- Omar ve Bigo dışındaki kilolar tahmin; gerçekleri gelince girilecek.
- Gerçek telefonda ve gerçek oyun kolunda denenmedi.
