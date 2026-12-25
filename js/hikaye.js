'use strict';
/* GANİLER — HİKÂYE MODU: bölümler, diyaloglar, bölüm menüsü, hikâye dövüşü.
   Yeni bölüm eklemek için BOLUMLER'e bir öğe eklemek yeter. Sahne adımlarının dili hikaye_sahne.js başında anlatılıyor.
     ad, yer, kim   menüde görünen bilgiler (kim: oynanan karakterler)
     on, son        dövüşten önceki ve sonraki ara sahne ({ harita, kam, kadro, arka, on, adim })
     mac            dövüş: { biz: [id, id?], onlar: [id, id?], harita, lvl, ... } — ikişer kişi verilirse takım maçı olur
     mac.kaybet     1: bu maç kazanılamaz (Match.yazgi), kaybedince hikâye devam eder
   İlerleme Settings.hikaye içinde: açılmış son bölümün sırası (BOLUMLER.length = hikâye bitti). */
{
  const KIZIL = CH.ilker.pals.length - 1;                    // gözleri kızarmış İlker (chars.js, en sondaki palet)
  // Arabayı v.gx'ten hedefe sürer, yavaşlayarak durur. {yap} adımında false = henüz varmadı
  const sur = (hedef, hiz = 13) => S => { const V = S.v, d = hedef - V.gx, v = Math.sign(d) * Math.min(hiz, Math.abs(d) * .08 + .6); V.gx += v; V.yol += v; if (Math.abs(d) > 40 && S.t % 5 === 0) FX.dust(V.gx - Math.sign(d) * 230, FLOOR, 2); if (Math.abs(d) < 3) { V.gx = hedef; return true; } return false; };
  const araba = (c, S, o) => S.v.gx !== undefined && getz(c, S.v.gx, FLOOR - 8, { t: S.t, yol: S.v.yol, ...S.v, ...o });

  const KEL = CH.anil.pals.length - 1;                       // saçı dökülmüş Anıl; 6. bölümde 0. palete (saçlı) döner
  // elde telefon: sahnenin konusu bu olduğu için büyükçe çizilir
  const telefon = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 2, h[1] - 5); c.rotate(.2); bx(c, -3.6, -7, 7.2, 13, '#17171f', OUT, 1.5, 1.4); c.fillStyle = '#7ac8f0'; c.fillRect(-2.6, -5.6, 5.2, 9.6); c.restore(); };

  /* Hikâyenin omurgası: Sezer'in telefonu. İçinde ölmüş babasının sesli mesajı var; telefon elden ele dolaşıyor,
     Ganiler de peşinden semt semt gidiyor. Getz yalnızca Omar'ın arabası, konu o değil.
     Diyalog kuralı: herkes günlük konuşur; nutuk, kahraman lafı yok. Bigo her cümlesini "cürüm" diye bitirir. Remi taraf tutmaz. */
  const BOLUMLER = [
    /* ---------------- 1 ---------------- */
    {
      ad: 'KAHVE MOLASI', yer: 'Çamsan Park AVM', kim: ['sezer'], d: 'Sezer ile Ece kahve içiyor. Ece’nin eski sevgilisi de oralarda.',
      on: {
        harita: 'camsan', kam: 380, muzik: 'ending', kadro: { sezer: { x: 760, dir: 1, poz: 'otur' }, ece: { x: 990, dir: -1, poz: 'otur' } },
        arka(c) { kafe.sandalye(c, 752, FLOOR, 1); kafe.sandalye(c, 998, FLOOR, -1); }, on(c) { kafe.masa(c, 875, FLOOR + 4, 2); },
        adim: [
          { bekle: 50 },
          ['anlat', 'Çamsan Park AVM. Cumartesi, öğleden sonra.'],
          ['ece', 'İyi ki çıktık ya. Kaç haftadır bir oturup konuşamadık.', 'smile'],
          ['sezer', 'Vardiya bitmedi ki. Bu hafta sonu da çağıracaklardı, telefonu açmadım.', 'smile'],
          ['ece', 'Sen o telefonu hiç bırakmazsın oysa. Yenisini alsana artık, ekranı çatlak.', 'smirk'],
          ['sezer', 'Olmaz. Babamın son sesli mesajı bunda. Başka yere de atamadım, bozulur diye korkuyorum.', 'uzgun'],
          ['ece', '...Haftaya bir telefoncuya soralım. Yedeğini alırlar.', 'smile'],
          { gir: { berko: { x: 1760, dir: -1 }, tayfo: { x: 1880, dir: -1 } }, muzik: 'camsan', kam: 560 }, { git: { berko: 1290, tayfo: 1420 }, v: 3.4 }, { poz: { berko: 'kollar' } },
          ['berko', 'Ece? Hayırdır, mesajlarıma niye bakmıyorsun?', 'smirk'],
          { yon: { ece: 1 }, poz: { ece: 'dur' } },
          ['ece', 'Bakmıyorum çünkü ayrıldık Berko. Üç ay oldu.', 'fight'],
          ['berko', 'Ayrıldık da bir selam verirsin. Bu kim?', 'flat'],
          ['tayfo', 'Abi yeni çocuk herhâlde. Zayıfmış.', 'laugh'],
          { poz: { sezer: 'dur' } },
          ['sezer', 'Merhaba, ben Sezer. Biz oturuyorduk, müsaadenizle.', 'flat'],
          ['berko', 'Sana sormadım kardeşim. Ben Ece’yle konuşuyorum.', 'fight'],
          ['ece', 'Ben konuşmak istemiyorum ama. Gider misin?', 'fight'],
          { poz: { berko: 'tehdit' } },
          ['berko', 'Gitmezsem ne olacak? Bu mu kaldıracak beni?', 'smirk'],
          ['sezer', 'Kimse kimseyi kaldırmasın. Kız gitmeni istiyor, uzatma işte.', 'flat'],
          ['tayfo', 'Berko abi, buna uzatma diyor. Duydun mu?', 'saskin'],
          ['berko', 'Duydum. Gel bakalım şöyle, iki dakika konuşalım seninle.', 'grit'],
          ['ece', 'Sezer, boş ver. Kalkalım, gidelim.', 'uzgun'],
          ['sezer', 'Bugün gidersek haftaya yine gelir. Sen otur, bir şey olmaz.', 'flat'],
          { git: { sezer: 1070 }, v: 5 }, { poz: { sezer: null, berko: null, tayfo: null }, titre: 10, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['sezer'], onlar: ['berko', 'tayfo'], harita: 'camsan', kaybet: 1, lvl: .72, carp: [.6, 1.3] },
    },
    /* ---------------- 2 ---------------- */
    {
      ad: 'YARIM SAAT SONRA', yer: 'Çamsan Park AVM', kim: ['omar', 'ilker'], d: 'Ece, Omar’ı aradı. Omar da yoldan İlker Abi’yi aldı. Dövüşte aralarında geçiş yap.',
      on: {
        harita: 'camsan', kam: 500, kadro: { ece: { x: 890, dir: 1, poz: 'eller' }, sezer: { x: 1010, dir: 1, poz: 'yat' }, berko: { x: 1290, dir: -1, poz: 'dur' }, tayfo: { x: 1440, dir: -1, poz: 'telefon' } },
        arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 60 },
          ['ece', 'Yeter! İki kişi bir kişiye... Hiç mi utanmıyorsunuz?', 'shout'],
          ['berko', 'O geldi üstüme. Herkes gördü.', 'flat'],
          ['sezer', 'Ece... iyiyim. Kalkma, geçer şimdi.', 'ko'],
          ['ece', 'İyi falan değilsin. Omar’ı aradım, geliyor.', 'uzgun'],
          ['tayfo', 'Kimi ararsan ara abla. Biz hep buradayız zaten.', 'smirk'],
          { ses: 'horn', bekle: 34 },
          { poz: { tayfo: 'dur' }, kam: 200, muzik: 'title', yap(S) { S.v = { gx: -480, yol: 0, on: 'omar', arka: 'ilker', motor: 1, far: 1 }; } }, { yap: sur(360) }, { bekle: 24 },
          ['anlat', 'Omar’ın 2005 model Getz’i. Taksiti geçen sene bitti.'],
          { yap(S) { S.v.on = S.v.arka = null; S.v.motor = S.v.far = 0; }, ses: 'door', gir: { ilker: { x: 300, dir: 1 }, omar: { x: 440, dir: 1 } }, kam: 440 }, { git: { omar: 750, ilker: 570 }, v: 4.4 },
          ['omar', 'Sezer! Oğlum bu ne hâl? Kim yaptı bunu?', 'saskin'],
          ['sezer', 'Boş ver abi... büyütme.', 'ko'],
          ['ilker', 'Kaşın açılmış. Ece, şu peçeteyi bastır sen. Hastaneye de gideriz birazdan.', 'flat'],
          { poz: { ilker: 'dur' }, yon: { ilker: 1 } },
          ['ilker', 'Siz mi yaptınız gençler?', 'flat'],
          ['berko', 'Aramızda bir meseleydi, halloldu. Siz karışmayın amca.', 'smirk'],
          ['omar', 'İkiniz bir adama dalmışsınız, neyi halloldu bunun?', 'fight'],
          ['tayfo', 'Sen de o külüstürle geldin, artistlik yapıyorsun.', 'laugh'],
          ['omar', 'Arabayı karıştırma şimdi. Çocuktan özür dileyin, gidelim.', 'flat'],
          { poz: { berko: 'tehdit' } },
          ['berko', 'Dilemezsek?', 'grit'],
          ['ilker', 'Omar, gözlüğün falan varsa arabaya bırak.', 'flat'],
          ['omar', 'Yok abi. Hazırım.', 'fight'],
          { poz: { ilker: null, omar: null, berko: null, tayfo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['omar', 'ilker'], onlar: ['berko', 'tayfo'], harita: 'camsan' },
      son: {
        harita: 'camsan', kam: 420, muzik: 'camsan', kadro: { ilker: { x: 860, dir: 1, poz: 'dur' }, omar: { x: 700, dir: 1, poz: 'dur' }, sezer: { x: 560, dir: 1, poz: 'dur' }, ece: { x: 440, dir: 1, poz: 'dur' }, berko: { x: 1110, dir: -1, poz: 'diz' }, tayfo: { x: 1350, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 40 },
          ['berko', 'Tamam... tamam abi, bitti. Vurma.', 'hurt'],
          ['ilker', 'Vurmuyoruz. Hadi Sezer, gidiyoruz.', 'flat'],
          ['sezer', 'Abi bir dakika. Telefonum yok. Cebimdeydi.', 'saskin'],
          ['ece', 'Masada da yok. Çaldırıyorum, kapalı diyor.', 'uzgun'],
          { yon: { omar: 1 } },
          ['omar', 'Tayfo mudur nedir, sen niye yere bakıyorsun?', 'fight'],
          ['tayfo', 'Bende değil valla! Düşmüştü, aldım. Sonra... Sarp’a verdim.', 'uzgun'],
          ['berko', 'Lan sen telefonunu mu çaldın adamın? Ben sana öyle bir şey mi dedim?', 'saskin'],
          ['tayfo', 'İki bin verdi abi. Ay sonu ya, ne bileyim.', 'uzgun'],
          ['ilker', 'Sarp kim? Nerede bulunur?', 'flat'],
          ['tayfo', 'Üsküdar’da, Salacak’ta. Spor salonu var, telefon da alıp satıyor.', 'hurt'],
          ['sezer', 'Telefon önemli değil abi. İçinde babamın sesi var. Başka yerde yok.', 'uzgun'],
          ['anlat', 'Bir süre kimse bir şey demedi.'],
          ['omar', 'Buluruz. Uğur Üsküdar’da oturuyor, hemen arıyorum.', 'flat'],
        ],
      },
    },
    /* ---------------- 3 ---------------- */
    {
      ad: 'İKİNCİ EL', yer: 'Üsküdar, Salacak', kim: ['ugur'], d: 'Uğur telefonu parasıyla geri almaya gidiyor. Sarp’ın hesabı başka.',
      on: {
        harita: 'uskudar', kam: 330, kadro: { sarp: { x: 1060, dir: 1, poz: 'telefon' }, ugur: { x: 380, dir: 1 } },
        adim: [
          { bekle: 40 },
          ['anlat', 'Üsküdar, aynı akşam.'],
          ['sarp', 'Ekranı çatlak ama çalışıyor. Yok, son fiyat o. Ararsın sonra.', 'flat'],
          { git: { ugur: 820 }, v: 3.2 },
          ['ugur', 'Merhaba, Sarp sen misin? Tayfo’dan bugün bir telefon almışsın.', 'flat'],
          { yon: { sarp: -1 }, poz: { sarp: 'dur' } },
          ['sarp', 'Aldım, parasını da verdim. Ne olmuş?', 'flat'],
          ['ugur', 'Çalıntı o. Arkadaşımın. Kaça aldıysan vereyim, geri alayım.', 'flat'],
          ['sarp', 'İki bine aldım. Sana on beş.', 'smirk'],
          ['ugur', 'On beş bin mi? O telefon yeniyken o kadar değildi.', 'saskin'],
          ['sarp', 'Belli ki içinde kıymetli bir şey var. Yoksa bu saatte buraya gelmezdin.', 'smirk'],
          ['ugur', 'Var. Çocuğun rahmetli babasının sesi var. Bak, iki bin nakit, burada.', 'flat'],
          ['sarp', 'Başın sağ olsun derim. Fiyat değişmez.', 'flat'],
          ['ugur', 'Ayıp ediyorsun.', 'fight'],
          { poz: { sarp: 'tehdit' } },
          ['sarp', 'Ayıbı bırak, ellerini cebinden çıkar. Salona gelmeden sana ücretsiz ders vereyim.', 'grit'],
          { poz: { ugur: null, sarp: null }, ses: 'gong' }, { bekle: 34 },
        ],
      },
      mac: { biz: ['ugur'], onlar: ['sarp'], harita: 'uskudar' },
      son: {
        harita: 'uskudar', kam: 330, kadro: { ugur: { x: 820, dir: 1, poz: 'dur' }, sarp: { x: 1060, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['sarp', 'Dur. Dur, belim tuttu.', 'hurt'],
          ['ugur', 'Telefon.', 'flat'],
          ['sarp', 'Yok bende. Demin sattım. Sen gelirken konuştuğum oydu işte.', 'uzgun'],
          ['ugur', 'Niye baştan söylemedin?', 'saskin'],
          ['sarp', 'On beş verirsen geri alırım diye düşündüm.', 'uzgun'],
          ['ugur', 'Kime sattın?', 'flat'],
          ['sarp', 'Şevko’ya. Minibüsçü. Yenidoğan’da, peronlarda sor, herkes tanır.', 'flat'],
          ['ugur', 'İyi. Beline buz koy, sıcak su değil.', 'flat'],
        ],
      },
    },
    /* ---------------- 4 ---------------- */
    {
      ad: 'DOLUNCA KALKAR', yer: 'Yenidoğan, Sancaktepe', kim: ['mete'], d: 'Mete ile Anıl peronda Şevko’yu arıyor. Anıl bugün pek konuşmuyor.',
      on: {
        harita: 'yenidogan', kam: 330, kadro: { sevko: { x: 1100, dir: 1, poz: 'dur' }, mete: { x: 380, dir: 1 }, anil: { x: 240, dir: 1, pal: KEL } },
        adim: [
          { bekle: 30 },
          ['anlat', 'Yenidoğan. Ertesi sabah.'],
          { git: { mete: 700, anil: 540 }, v: 3 },
          ['mete', 'Anıl, sabahtan beri soracağım, ayıp olur diye soramadım. Saçına ne oldu?', 'flat'],
          { yon: { mete: -1 } },
          ['anil', 'Döküldü. Dükkânı kapattıktan sonra avuç avuç geldi elime. Doktor saçkıran dedi, stresten.', 'uzgun'],
          ['mete', 'Halı sahaya da o yüzden mi gelmiyorsun?', 'uzgun'],
          ['anil', 'Gelsem ne olacak? Herkes kafama bakıyor da.', 'uzgun'],
          ['mete', 'Kimsenin baktığı yok oğlum. Kaleci bulamıyoruz, ona yanıyoruz.', 'smile'],
          ['anil', 'Havacılar’da bir yer buldum, ekim yapıyor. Kaporayı da verdim, kırk bin.', 'flat'],
          ['mete', 'Kırk bin mi? Neyse, onu konuşuruz. Şu Şevko olmalı.', 'saskin'],
          { yon: { mete: 1 }, git: { mete: 860 }, v: 3.2 },
          ['mete', 'Kolay gelsin kaptan. Dün Sarp’tan bir telefon almışsın.', 'flat'],
          { yon: { sevko: -1 } },
          ['sevko', 'Binecek misiniz? Binmeyecekseniz önümden çekilin, araba doluyor.', 'flat'],
          ['mete', 'Telefon çalıntı. Parasını verelim, geri alalım.', 'flat'],
          ['sevko', 'Ha, bir de hırsız olduk. Sabahın köründe hem de.', 'fight'],
          ['anil', 'Abi sana hırsız diyen yok. Çocuğun rahmetli babası...', 'uzgun'],
          ['sevko', 'Sen sus, kafanı üşütürsün!', 'laugh'],
          ['anlat', 'Peronda birkaç kişi güldü. Anıl önüne baktı.'],
          { poz: { mete: 'tehdit' } },
          ['mete', 'Ona bir şey demeyecektin.', 'fight'],
          ['sevko', 'Derim. Ne olacak? İn aşağı, burası benim peronum!', 'shout'],
          { git: { anil: 420 }, v: 4, yan: 1 }, { poz: { mete: null, sevko: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['mete'], onlar: ['sevko'], harita: 'yenidogan' },
      son: {
        harita: 'yenidogan', kam: 330, kadro: { mete: { x: 840, dir: 1, poz: 'dur' }, anil: { x: 660, dir: 1, poz: 'dur', pal: KEL }, sevko: { x: 1080, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['sevko', 'Tamam be... Kalbim var benim, dur.', 'hurt'],
          { poz: { mete: 'uzat' } },
          ['mete', 'Kalk, otur şuraya. Bir nefes al. Telefon nerede?', 'flat'],
          { poz: { sevko: 'dur', mete: 'dur' } },
          ['sevko', 'Verdim. Her ay otopark parası diye geliyorlar. Param çıkışmadı, telefonu verdim.', 'uzgun'],
          ['mete', 'Kim geliyor?', 'flat'],
          ['sevko', 'Baron diye biri var. Kendi gelmez. Parayı onun adına Cemo topluyor, Havacılar’daki saç ekimci.', 'flat'],
          { yon: { mete: -1 } },
          ['anil', '...Havacılar’daki mi?', 'saskin'],
          ['mete', 'Senin kaporayı verdiğin yer mi?', 'saskin'],
          ['anil', 'Yarın randevum vardı.', 'uzgun'],
          ['sevko', 'Kardeş, demin sana ayıp ettim. O adama kafanı elletme. Geçen ay yeğenimi hastanelik etti.', 'uzgun'],
        ],
      },
    },
    /* ---------------- 5 ---------------- */
    {
      ad: 'KEL KALMA', yer: 'Havacılar, Kartal', kim: ['anil'], pal: KEL, d: 'Anıl kaporasını ve Sezer’in telefonunu istiyor. Bu sefer tek konuşacak olan o.',
      on: {
        harita: 'havacilar', kam: 560, kadro: { cemo: { x: 1330, dir: -1, poz: 'dur' }, anil: { x: 640, dir: 1, pal: KEL }, mete: { x: 520, dir: 1 } },
        adim: [
          { bekle: 30 },
          ['anlat', 'Kartal, Havacılar. Randevu saati.'],
          ['mete', 'İstersen ben konuşayım.', 'flat'],
          ['anil', 'Yok. Ben konuşacağım.', 'flat'],
          { git: { anil: 1060 }, v: 3 },
          ['cemo', 'Hoş geldiniz Anıl Bey! Tam saatinde. Kafamız da maşallah hazır, tıraşa gerek yok.', 'smile'],
          ['anil', 'Cemo Bey, ben vazgeçtim. Kaporamı geri istiyorum.', 'flat'],
          ['cemo', 'Aa, olur mu? Heyecandandır o. Dört bin greft, bir seans, çıkışta tararsınız.', 'laugh'],
          ['anil', 'Doktorum ekim olmaz dedi. Saçkıranmış, kendiliğinden çıkabilirmiş.', 'flat'],
          ['cemo', 'Doktorlar öyle der. Çıkmaz o. Aynaya bakın, bu hâlinizle kim ciddiye alır sizi?', 'smirk'],
          { bekle: 40 },
          ['anil', 'Ben altı aydır aynaya bakmıyorum zaten. Annemin aramasını görüntülü açmıyorum, görmesin diye.', 'uzgun'],
          ['anil', 'Sen bunu bildiğin için aldın o parayı benden. İnsanın derdini fiyata yazmışsın.', 'fight'],
          ['cemo', 'Sözleşme imzaladınız. Kapora iade edilmez.', 'flat'],
          ['anil', 'Bir de Şevko’dan aldığın telefon var. Onu da istiyorum.', 'flat'],
          ['cemo', '...Siz oraya hiç girmeyin. O telefon artık benim değil, Baron Bey’in.', 'saskin'],
          { poz: { cemo: 'tehdit' } },
          ['cemo', 'Hadi kardeşim, çık. Önlüğümü kirletme.', 'grit'],
          ['anil', 'Ula önlüğün kiralık zaten, etiketi sarkıyor!', 'shout'],
          { poz: { anil: null, cemo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['anil'], onlar: ['cemo'], harita: 'havacilar', pal: KEL },
      son: {
        harita: 'havacilar', kam: 560, kadro: { anil: { x: 1000, dir: 1, poz: 'dur', pal: KEL }, mete: { x: 820, dir: 1, poz: 'dur' }, cemo: { x: 1240, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['cemo', 'Peruğuma dikkat! Al, al paranı. Otuz sekiz var, ikisini harcadım.', 'hurt'],
          ['anil', 'Senin saç da mı takma?', 'saskin'],
          ['cemo', 'Kendi yerimde yaptırdım. Tutmadı.', 'uzgun'],
          ['mete', 'Telefon nerede?', 'flat'],
          ['cemo', 'Baron’da. Haftalığı götürürken verdim. Nerede kaldığını söylemez, ben de sormam.', 'uzgun'],
          { yon: { anil: -1 } },
          ['mete', 'İyi konuştun lan. Ben olsam bu kadar sakin anlatamazdım.', 'smile'],
          ['anil', 'Elim ayağım titriyor hâlâ. Mete... akşam halı saha var mı?', 'smile'],
          ['mete', 'Var. Kaleye geç.', 'smile'],
          { kart: 'Üç ay sonra', yap(S) { S.S = mkStage('havacilar', IDS); S.S.crowd.l.length = 3; S.kam = S.kamH = 300; S.o = {}; S.gir({ anil: { x: 840, dir: 1, poz: 'telefon' } }); S.o.anil.tut(telefon); Audio2.music('ending'); } },
          { bekle: 40 },
          ['anlat', 'Baron ortadan kayboldu, telefondan ses çıkmadı. Ganiler sormaya devam etti. Bu arada Anıl hiçbir maçı kaçırmadı.'],
          ['anil', 'Anne, görüntülü açtım, bak! Çıktı da! Kendi kendine çıktı!', 'laugh'],
          ['anlat', 'Annesi önce ağladı, sonra “tara şunu biraz” dedi.'],
        ],
      },
    },
    /* ---------------- 6 ---------------- */
    {
      ad: 'DEPO', yer: 'Modsan', kim: ['anil', 'bora'], d: 'Baron’un malları Modsan’a inmiş. Kapıda tanıdık iki kişi bekliyor.',
      on: {
        harita: 'grange', kam: 330, muzik: 'remi', kadro: { remi: { x: 1060, dir: -1, cal: 1 }, bora: { x: 640, dir: 1, poz: 'dur' }, anil: { x: 300, dir: 1 } },
        adim: [
          ['anlat', 'Grange Bar. Salı akşamı, içeride altı kişi var.'],
          { bekle: 130 },
          { git: { anil: 500 }, v: 3.4 }, { yon: { bora: -1 } },
          ['bora', 'Oo, saçlar yerinde. Taramamışsın ama.', 'smile'],
          ['anil', 'Taramam. O kadar bekledim, dağınık dursun. Kim bu çalan?', 'laugh'],
          { yon: { bora: 1 } },
          ['bora', 'Remi. Salıları çalar. Baron’un adamları da gelir dinler, biz de. Hey Remi, bir şey soracağım!', 'flat'],
          { muzik: 'cont', yap(S) { S.o.remi.cal = 0; S.o.remi.poz('dur'); S.o.remi.a.mid = strapGuitar; S.o.remi.tick = function () { this.a.mid = strapGuitar; Show.prototype.tick.call(this); }; } },
          ['remi', 'Solo bitmemişti.', 'flat'],
          ['bora', 'Baron’u arıyoruz. Gördün mü hiç?', 'flat'],
          ['remi', 'Dün Modsan’a mal indirdiler. Amfimi kapının önünden zor çektim.', 'flat'],
          ['anil', 'Sen kimin tarafındasın?', 'saskin'],
          ['remi', 'Kimsenin. Onlar sorsa onlara da sizi söylerim. Çekilir misin, kabloya basıyorsun.', 'flat'],
          { kart: 'Modsan, ertesi sabah', yap(S) { S.S = mkStage('modsan', IDS); S.kam = 200; S.kamH = 420; S.o = {}; S.gir({ anil: { x: 420, dir: 1 }, bora: { x: 280, dir: 1 }, cemo: { x: 1120, dir: -1, poz: 'dur' }, sarp: { x: 1290, dir: -1, poz: 'kollar' } }); Audio2.music('modsan'); } },
          { git: { anil: 780, bora: 620 }, v: 3.8 },
          ['cemo', 'Kapalıyız kardeşim, depo... Lan. Senin saçın çıkmış!', 'saskin'],
          ['anil', 'Çıktı. Sensiz çıktı.', 'smirk'],
          ['cemo', 'Hangi şampuanı kullandın? Ciddi soruyorum.', 'uzgun'],
          ['sarp', 'Cemo, ne şampuanı? Bunlar telefon için geldi.', 'flat'],
          ['bora', 'Doğru, onun için geldik. Verin gidelim, kimse yorulmasın.', 'flat'],
          ['sarp', 'Baron’a borcum var. Seni içeri alırsam salonu elimden alır. Kusura bakma.', 'uzgun'],
          ['bora', 'Anladım. Yine de gireceğiz.', 'flat'],
          { poz: { anil: null, bora: null, cemo: null, sarp: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['anil', 'bora'], onlar: ['cemo', 'sarp'], harita: 'modsan' },
      son: {
        harita: 'modsan', kam: 420, kadro: { anil: { x: 760, dir: 1, poz: 'dur' }, bora: { x: 600, dir: 1, poz: 'dur' }, cemo: { x: 1000, dir: -1, poz: 'diz' }, sarp: { x: 1190, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['sarp', 'İçeride arama. Telefon Baron’un cebinde, yanından ayırmıyor.', 'hurt'],
          ['bora', 'Çatlak ekranlı eski telefonu ne yapacak bu adam?', 'saskin'],
          { muzik: 'cont', gir: { baron: { x: 1780, dir: -1 } }, kam: 620 }, { git: { baron: 1420 }, v: 2.4 },
          ['baron', 'Üç aydır kapı kapı benim adımı soruyorsunuz. Bir telefon için. Merak ettim, ben de sakladım.', 'flat'],
          { poz: { baron: 'telefon' }, tut: { baron: telefon } },
          ['baron', 'Elli bin. Getirin, alın. İyi bir şey yapmış olalım.', 'smirk'],
          ['anil', 'Elli bin mi? İçinde bir ses kaydı var, o kadar!', 'saskin'],
          ['baron', 'İşte o yüzden elli bin.', 'flat'],
          ['baron', 'Yarın gece, Çamsan’ın otoparkı. Bir kişi gelsin, kalabalık sevmem.', 'flat'],
          { poz: { baron: 'dur' }, tut: { baron: null }, git: { baron: 1800 }, v: 2.6 },
          ['bora', 'Parayı toplarız. Kim gidecek?', 'flat'],
          ['anil', 'İlker Abi gider. Bağırmadan konuşmayı bir o biliyor.', 'flat'],
        ],
      },
    },
    /* ---------------- 7 ---------------- */
    {
      ad: 'ELLİ BİN', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], d: 'İlker Abi zarfla geldi. Baron’un niyeti ise para değil.',
      on: {
        harita: 'camsan_gece', kam: 260, muzik: 'cont', kadro: { baron: { x: 1130, dir: -1, poz: 'dur' }, ilker: { x: 260, dir: 1 } },
        adim: [
          ['anlat', 'Çamsan Park AVM. Gece on bir buçuk.'],
          { git: { ilker: 780 }, v: 2.8, kam: 380 },
          ['ilker', 'İyi akşamlar. Para burada, tamam. Sayabilirsin.', 'flat'],
          ['baron', 'Saymaya gerek yok. Bırak yere.', 'flat'],
          ['ilker', 'Telefonu ver, bırakayım.', 'flat'],
          ['baron', 'Fiyat değişti. Yüz oldu.', 'smirk'],
          ['ilker', 'Bak kardeşim, bu parayı yedi kişi topladık. Biri kredi çekti. Ayıp ya.', 'uzgun'],
          ['baron', 'Bu civarda her dükkân, her minibüs bana öder. Siz üç aydır adımı soruyorsunuz, ödemeden. Millet bakıyor buna.', 'flat'],
          ['ilker', 'Yani mesele telefon değil.', 'flat'],
          ['baron', 'Hiç değildi.', 'flat'],
          ['ilker', 'Ben kavgaya gelmedim. Çocuğun babasının sesi o, başka bir şey istemiyoruz.', 'flat'],
          { poz: { baron: 'tehdit' } },
          ['baron', 'Geldin ama. O zaman ben seni burada yatırayım, sabah da herkes görsün.', 'fight'],
          { poz: { baron: null, ilker: null }, titre: 14, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', kaybet: 1, lvl: .85, carp: [.5, 1.35], muzik: 'modsan' },
    },
    /* ---------------- 8 ---------------- */
    {
      ad: 'CÜRÜM', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], pal: KIZIL, d: 'İlker Abi yerde yatıyor. Kapalı kafenin önünden biri kalkıyor.',
      on: {
        harita: 'camsan_gece', kam: 330, muzik: 'cont', kadro: { ilker: { x: 860, dir: 1, poz: 'yat' }, baron: { x: 1180, dir: -1, poz: 'dur' } },
        // kızıl ışık: İlker ayağa kalkınca büyür
        on(c, S) { const k = S.v.kizil; if (!k) return; const o = S.o.ilker; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.x, FLOOR - 190, 330 + Math.sin(S.t * .3) * 24, '#ff2a1a', .36 * k); c.restore(); },
        adim: [
          { bekle: 60 },
          ['baron', 'Kalkma, yat. Yaşın kaç senin, ne işin var bu işlerde?', 'flat'],
          ['ilker', '...Bir dakika... nefesim...', 'ko'],
          { yon: { baron: 1 } },
          ['baron', 'Zarfı da aldım, sağ ol. Telefonu sabah çöpe atarım.', 'smirk'],
          { bekle: 40 },
          ['anlat', 'Kapalı kafenin önündeki sandalyede bütün gece biri oturuyormuş. Kalktı, elinde yarım dilim pastayla geldi.'],
          { gir: { bigo: { x: 240, dir: 1 } }, tut: { bigo: pastaEl }, kam: 230 }, { git: { bigo: 625 }, v: 2 },
          ['bigo', 'Pastamı yiyordum, ses oldu, cürüm.', 'smirk'],
          { yon: { baron: -1 } },
          ['baron', 'Sen nereden çıktın? AVM kapalı.', 'saskin'],
          ['bigo', 'Ben hep buradayım, cürüm. Sen devam et, ben arkadaşa bakacağım, cürüm.', 'smirk'],
          { poz: { ilker: 'diz' }, tut: { bigo: null }, bekle: 50 },
          ['ilker', 'Sağ ol abi. Kalkamıyorum, bacaklar gitti.', 'hurt'],
          ['bigo', 'Acele etme, otur öyle, cürüm. Bir şey kaçmıyor, cürüm.', 'smirk'],
          { poz: { bigo: 'uzat' }, tut: { bigo: zazaEl }, yon: { ilker: -1 }, bekle: 40 },
          ['bigo', 'Al şundan bir duman, cürüm.', 'smirk'],
          ['ilker', 'Sigara mı o? Ben bıraktım.', 'flat'],
          ['bigo', 'Sigara değil, zaza, cürüm.', 'smirk'],
          ['ilker', '...Bu saatten sonra ne fark eder. Ver.', 'flat'],
          { tut: { bigo: null, ilker: zazaAgiz }, poz: { bigo: 'kollar' }, ses: 'charge', bekle: 60 },
          ['anlat', 'İlker Abi bir duman çekti. Öksürdü. Sonra omuzları gevşedi.'],
          { muzik: 'modsan', yap(S) { const V = S.v; V.n = (V.n || 0) + 1; V.kizil = Math.min(1, V.n / 60); S.sars = 4; if (V.n % 7 === 0) FX.add({ k: 'puff', x: S.o.ilker.x + rnd(-20, 40), y: FLOOR - 240 + rnd(-30, 30), vx: rnd(-1, 1), vy: rnd(-1.6, -.4), r: rnd(16, 34), col: pick(['#b8d8a0', '#e6f0d8', '#8ab87a']), life: 60 });
            if (V.n === 60) { const x = S.o.ilker.x; S.o.ilker = new Oyuncu('ilker', { x, dir: 1, poz: 'dur', pal: KIZIL }); S.o.ilker.tut(zazaAgiz); S.D.kizil = 1; Audio2.voice('ilker', 'growl'); FX.ring(x, FLOOR - 170, { col: '#ff3a1e', r1: 420, w: 24, life: 30 }); } return V.n > 120; } },
          ['ilker', 'Ağrı gitti. Abi... hiç ağrımıyor.', 'flat'],
          ['baron', 'Gözlerin kıpkırmızı senin. İyi misin?', 'saskin'],
          ['ilker', 'Çok iyiyim. Baron, şu telefonu ver, evimize gidelim. Yarın iş var.', 'flat'],
          ['baron', 'Oğlum sen demin yerdeydin!', 'saskin'],
          ['bigo', 'Kalktı işte, cürüm. Ben pastama dönüyorum, cürüm.', 'smirk'],
          { git: { bigo: 180 }, v: 3, yan: 1 }, { poz: { baron: null, ilker: null }, ses: 'gong', titre: 16 }, { bekle: 50 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', pal: KIZIL, guc: 1.18, muzik: 'title' },     // Baron burada normal gücünde
      son: {
        harita: 'camsan_gece', kam: 330, muzik: 'cont', kadro: { ilker: { x: 860, dir: 1, poz: 'dur' }, baron: { x: 1120, dir: -1, poz: 'diz' } }, arka(c, S) { if (S.v.gunduz) kafe.sandalye(c, 1000, FLOOR, 1); }, on(c, S) { if (S.v.gunduz) kafe.masa(c, 1110, FLOOR + 4, 1); },
        adim: [
          { bekle: 40 },
          ['baron', 'Tamam. Al telefonu. Zarfı da al, içi tamam.', 'dizzy'],
          ['ilker', 'Yarın Şevko’ya da uğra, aldıklarını geri ver. Sarp’a da. Fırına da.', 'flat'],
          ['baron', 'Hepsini mi?', 'uzgun'],
          ['ilker', 'Hepsini. Ben yürüyerek döneceğim, hava güzel.', 'flat'],
          { kart: 'Ertesi cumartesi', yap(S) { S.S = mkStage('camsan', IDS); S.S.crowd.l.length = 2; S.v.gunduz = 1; S.kam = S.kamH = 380; S.o = {}; S.gir({ ugur: { x: 440, dir: 1 }, mete: { x: 560, dir: 1 }, bora: { x: 690, dir: 1 }, anil: { x: 810, dir: 1 }, sezer: { x: 1008, dir: 1, poz: 'otur' }, ece: { x: 1230, dir: -1 }, omar: { x: 1400, dir: -1 }, ilker: { x: 1540, dir: -1 } }); Audio2.music('ending'); } },
          { bekle: 30 },
          ['ece', 'Telefoncu yedeğini aldı. Üç ayrı yere koydu hatta.', 'smile'],
          ['ilker', 'Açsana Sezer. İstersen biz biraz ileri gidelim.', 'flat'],
          ['sezer', 'Yok abi, durun. Birlikte dinleyelim.', 'uzgun'],
          { muzik: 'cont', bekle: 50 },
          ['anlat', '“Oğlum, benim. Eve gelirken iki ekmek al. Acele etme, yavaş gel. Hadi görüşürüz.”'],
          { bekle: 70 },
          ['sezer', 'Bu kadar işte. Başka bir şey demiyor.', 'uzgun'],
          ['omar', 'Daha ne desin be Sezer.', 'uzgun'],
          { gir: { tayfo: { x: 1880, dir: -1 } }, git: { tayfo: 1670 }, v: 3, kam: 600 },
          ['tayfo', 'Abi... ben iki bini getirdim. Tamamı var. Kusura bakma, valla.', 'uzgun'],
          ['sezer', 'Koy masaya Tayfo. Çay içer misin?', 'smile'],
          { muzik: 'ending', kam: 400 },
          ['anil', 'Abi o gece sana yardım eden kimdi?', 'flat'],
          ['ilker', 'Güvenlik “Bigo” dedi, soyadını bilen yok. Her cümlenin sonunda cürüm diyordu.', 'flat'],
          ['mete', 'O ne demek?', 'saskin'],
          ['bora', 'Suç demek, eski dilde.', 'flat'],
          ['ilker', '...Sormadım valla. İyi adamdı.', 'smile'],
          ['ugur', 'Arkadaki masada pasta yiyen adam olmasın?', 'flat'],
          { bekle: 60 },
          ['anlat', 'Döndüklerinde sandalye boştu. Tabakta yarım dilim pasta duruyordu.'],
          { poz: { ugur: 'kazan', mete: 'kazan', bora: 'kazan', anil: 'kazan', omar: 'kazan', ilker: 'kazan' }, bekle: 130 },
          ['anlat', 'SON'],
        ],
      },
    },
  ];
  window.BOLUMLER = BOLUMLER;

  /* ================= AKIŞ: ön sahne → dövüş → son sahne → sıradaki bölüm ================= */
  const ac = n => { if (n > (Settings.hikaye || 0)) { Settings.hikaye = n; Store.save(); } };
  const Hikaye = window.Hikaye = {
    // atla: yenilgiden sonra doğrudan dövüşe dön
    basla(i, atla) { const B = BOLUMLER[i]; if (!B) { Game.go(() => new HikayeMenu(1)); return; } if (B.on && !atla) Game.go(() => new Sahne({ ...B.on }, () => this.dovus(i))); else this.dovus(i); },
    dovus(i) { Game.go(() => new HikayeDovus(i)); },
    bitti(i, w) {
      const B = BOLUMLER[i]; if (w !== 0 && !B.mac.kaybet) { Game.go(() => new HikayeYenilgi(i)); return; }
      ac(i + 1); if (B.son) Game.go(() => new Sahne({ ...B.son }, () => this.basla(i + 1))); else this.basla(i + 1);
    },
  };

  /* Fight'tan türer: otomatik duraklatma, dokunmatik tuşlar ve ara kare hesabı main.js'te "instanceof Fight" ile çalışıyor */
  window.HikayeDovus = class HikayeDovus extends Fight {
    constructor(i) {
      const m = BOLUMLER[i].mac, tk = m.biz.length + m.onlar.length > 2;
      super({ mode: 'hikaye', a: m.biz[0], b: m.onlar[0], pa: m.pal || 0, pb: 0, map: m.harita, lvl: m.kaybet ? m.lvl : LV[1],
        mac: { takim: tk ? [m.biz, m.onlar] : null, rounds: 1, time: 1e6, yenilmez: m.kaybet ? 1 : undefined, dmgMul: m.carp || [1, CPUD[1]] } },   // zorluk ayarından bağımsız: hep NORMAL
      mkStage(m.harita, IDS));
      this.i = i; this.takim = m.biz.length > 1; if (m.muzik) Audio2.music(m.muzik, { restart: 1, delay: .3 }); if (m.guc) this.M.f[0].S.atk *= m.guc;
      document.body.classList.toggle('takim', this.takim);
    }
    leave() { document.body.classList.remove('takim'); super.leave(); }
    over() { return false; }                                 // iki taraf aynı anda düşerse raunt tekrarlanır
    finish(w) { if (this.fin) return; this.fin = 1; Hikaye.bitti(this.i, w); }
    paint(c) {
      super.paint(c); if (this.takim && this.M.phase !== 'ko' && this.t > 170 && this.t < 560) { c.save(); c.globalAlpha = Math.min(1, (560 - this.t) / 30); hint(c, `${kl(0, 'tg')}: ${this.M.takim[0].map(f => f.ch.name).join(' ile ')} arasında geçiş yap. Bekleyen yavaşça toparlanır.`, 618); c.restore(); }
      if (this.M.f[0].pal.kizil && this.M.phase === 'fight') { const g = c.createRadialGradient(VW / 2, VH / 2, 340, VW / 2, VH / 2, 780); g.addColorStop(0, 'rgba(200,10,10,0)'); g.addColorStop(1, `rgba(200,10,10,${.26 + Math.sin(this.t * .08) * .08})`); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
    }
  };

  window.HikayeYenilgi = class HikayeYenilgi {
    constructor(i) {
      this.i = i; this.t = 0; Input.solo = true; Audio2.music('cont'); const B = BOLUMLER[i]; this.sh = new Show(B.kim[0], 0, 1, 1.5); this.sh.pose(P.kneel);
      this.L = new List([{ s: 'TEKRAR DÖVÜŞ', f: () => Hikaye.basla(i, 1) }, { s: 'BÖLÜMÜ BAŞTAN İZLE', f: () => Hikaye.basla(i) }, { s: 'HİKÂYE MENÜSÜ', f: () => Game.go(() => new HikayeMenu()) }], { x: 640, y: 350, h: 72, w: 480, z: 46 });
    }
    tick() { this.t++; this.sh.tick(); if (this.t < 20) return; const q = this.L.tick(); if (q) { Audio2.sfx('ok'); q.f(); } }
    draw(c) { bgMenu(c, this.t, '#5a1a2a', '#12060e'); this.sh.draw(c, 340, 640); big(c, 'YENİLDİN', 860, 200, 100, { max: 700 }); lab(c, 'Kalk, üstünü silkele, bir daha dene.', 860, 270, 26, '#ffd8c0', { max: 700 }); this.L.draw(c); }
  };

  /* ================= BÖLÜM MENÜSÜ ================= */
  window.HikayeMenu = class HikayeMenu {
    constructor(son) {
      this.t = 0; this.son = son; Input.solo = true; Audio2.music('title'); const n = Math.min(Settings.hikaye || 0, BOLUMLER.length);
      this.L = new List([...BOLUMLER.map((B, i) => ({ s: i <= n ? `${i + 1}. ${B.ad}` : `${i + 1}. KİLİTLİ`, B, off: () => i > n, f: () => Hikaye.basla(i) })), { s: 'GERİ', f: () => Game.go(() => new Menu()) }], { x: 90, y: 150, h: 57, w: 520, z: 37 });
      this.L.i = Math.min(n, BOLUMLER.length - 1); this.goster();
    }
    goster() { const B = this.L.it[this.L.i].B; this.B = B; this.li = this.L.i; this.sh = B ? B.kim.map((id, i) => new Show(id, B.pal || 0, i ? 1 : -1, B.kim.length > 1 ? 1.24 : 1.5)) : []; }
    tick() {
      this.t++; Warm.tick(); for (const s of this.sh) s.tick(); if (Input.menu.back) { Audio2.sfx('back'); Game.go(() => new Menu()); return; }
      const q = this.L.tick(); if (this.L.i !== this.li) this.goster(); if (q) { Audio2.sfx('ok'); q.f(); }
    }
    draw(c) {
      const B = this.B, id = B ? B.kim[0] : 'ilker'; bgMenu(c, this.t, ACC[id], ACC2[id]); this.sh.forEach((s, i) => s.draw(c, this.sh.length > 1 ? 1080 - i * 240 : 960, 610)); big(c, 'HİKÂYE', 250, 72, 72);
      if (this.son) lab(c, 'HİKÂYEYİ BİTİRDİN!', 960, 60, 34, '#ffe23a', { it: 1, w: 900 }); if (B) { big(c, B.kim.map(k => CH[k].name).join(' + '), 960, 560, 54, { max: 560 }); lab(c, B.yer, 960, 612, 26, '#fff', { max: 560 }); }
      this.L.draw(c); hint(c, B ? B.d : 'Ana menüye dön.');
    }
  };
}
