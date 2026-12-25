# Değişiklik günlüğü

En yeni kayıt üstte. Her iş için bir başlık aç: ne değişti, neden, hangi dosyada, nasıl denendi, ne eksik kaldı.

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
