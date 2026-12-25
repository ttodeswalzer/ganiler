# Ganiler

Tarayıcıda çalışan, Street Fighter tarzı 2D dövüş oyunu. Kütüphane ve derleme adımı yok; çizimler ve sesler kodla üretiliyor.

**Oyna:** https://ttodeswalzer.github.io/ganiler/

## Çalıştırma

`index.html` dosyasını tarayıcıda aç. Sunucuyla açmak istersen:

```
python -m http.server 8000
```

Sonra `http://localhost:8000` adresine git. İnternet yalnızca Kanit yazı tipi için gerekiyor.

## Modlar

- Hikâye: kaçırılan Gülnaz'ın peşinde 14 bölüm; diyaloglar, ara sahneler, takım maçları ve iki boss. Yetişkinlere göre yazıldı, küfür içerir
- Tek oyuncu: turnuva ya da tek maç, dört zorluk
- İki oyuncu: aynı klavyede ya da oyun kollarıyla
- Antrenman ve hareket listesi

Haritalar: Kadıköy, Grange Bar, Modsan Sanayi Sitesi, Çamsan Park AVM, Üsküdar, Yenidoğan, Havacılar, Kız Kulesi, Ankara, Batum.

## Kontroller

| | 1. oyuncu | 2. oyuncu |
|---|---|---|
| Hareket | W A S D | Yön tuşları |
| Hafif / sert yumruk | R / T | Num 4 / 5 ya da I / O |
| Hafif / sert tekme | F / G | Num 1 / 2 ya da K / L |
| Özel | Y | Num 6 ya da P |
| Süper | H | Num 3 ya da Ş |
| Blok | Boşluk | Num 0 ya da J |
| Dövüşçü değiştir (hikâye takım maçı) | E | Num 7 ya da U |

- İkinci özel: aşağı + özel
- Blok tuşu her yükseklikteki vuruşu tutar. Geri yönü basılı tutmak da savunur, ama alçak vuruşlara karşı eğilmek gerekir
- Fırlatma: yakındayken blok + sert yumruk
- Yürürken yumruk ve tekme atılabilir
- Güç: vuruş hasarı kiloyla artar
- Enerji: vuruş, özel güç ve blok enerji harcar, bekleyince dolar. Boyuna göre ince olan dövüşçünün deposu büyüktür ve çabuk dolar; boyuna göre ağır olan sert vurur ama yavaştır ve çabuk yorulur. Enerji blokta biterse savunma kırılır
- Süper, alttaki çubuk dolunca çıkar. Bloklanamaz: zıpla, uzaklaş ya da rakip başlamadan vur
- Ritimli süper: oyuncu süper atınca ayrı bir ekran açılır. Oklar daireye gelince aynı yöne bas: 1. oyuncu W A S D, 2. oyuncu ok tuşları (telefonda çubuk, kolda yön). Zamanlama ne kadar kayarsa hasar o kadar düşer (en çok %135), hiç tutturamazsan süper boşa gider. %80 ve üstünde rakip sersemler. Ayarlar'dan kapatılabilir
- Fatality: hikâyenin son maçında rakip düşmeden ekrana gelen yönlere sırayla bas

Tuşlar Ayarlar menüsünden değiştirilebilir. Telefonda ekran tuşları çıkar.

## Dövüşçüler

| Dövüşçü | Özel | İkinci özel | Süper |
|---|---|---|---|
| Mete | Dövme Ejderi | Ejder Aparkatı | Ejder Uyanışı |
| Omar | Makara | Kahkaha Krizi | Getz Geliyor |
| Anıl | Hamsi Fırtınası | Horon Tepmesi | Karadeniz Dalgası |
| Bora | Death Growl | Headbang | Diferansiyel Solo |
| İlker Abi | Kasırga | Buzdolabı Şarjı | Barbar Öfkesi |
| Uğur | Ben Haklıyım | Düz, Düz, Kroşe | Sıradan Yumruk |
| Sezer | Kol Fırlatma | Kol Sopası | Tokat Manyağı |
| Bigo | Cigcig Halkası | Dumanaltı | Zaza Bulutu |
| Remi | Feedback | Stage Dive | Son Şarkı |
| Deniz | Ses Kaydı | Bir De Şey Var | Kanser Etti |
| Can | Olta | Torik Tokadı | Kasa Açılımı |
| Zibo | Dize | Beat Drop | Yaktın, Söndürdün |
| Kaan | Sen Kimdin? | Debriyaj | Yol Benim |

Deniz kimseye vurmaz: bütün tuşları konuşmadır. Süperi rakibin canını yavaş yavaş, uzun süre eritir, görünüşünü de bozar.

## Geliştirme

Değişiklik günlüğü: [GUNLUK.md](GUNLUK.md). Kod düzeni ve kurallar: [CLAUDE.md](CLAUDE.md).
