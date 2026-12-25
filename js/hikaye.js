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

  const BOLUMLER = [
    /* ---------------- 1 ---------------- */
    {
      ad: 'KAHVE MOLASI', yer: 'Çamsan Park AVM', kim: ['sezer'], d: 'Sezer ile Ece kahve içiyor. Kahve sıcak, ortam daha da ısınacak.',
      on: {
        harita: 'camsan', kam: 380, muzik: 'ending', kadro: { sezer: { x: 760, dir: 1, poz: 'otur' }, ece: { x: 990, dir: -1, poz: 'otur' } },
        arka(c) { kafe.sandalye(c, 752, FLOOR, 1); kafe.sandalye(c, 998, FLOOR, -1); }, on(c) { kafe.masa(c, 875, FLOOR + 4, 2); },
        adim: [
          { bekle: 50 },
          ['anlat', 'Çamsan Park AVM. Cumartesi, öğleden sonra. Otopark dolu, Sezer’in cüzdanı boş.'],
          ['ece', 'Ne güzel oldu ya. Kaç haftadır baş başa oturamıyorduk.', 'smile'],
          ['sezer', 'Senin için her şeyi yaparım. Bak, kolumu bile veririm.', 'smile'],
          ['ece', 'Sezer, kolunu masaya koyma. Geçen sefer garson bahşiş sandı.', 'laugh'],
          ['sezer', 'Geri verdi ama. Dürüst çocukmuş.', 'smirk'],
          { gir: { berko: { x: 1760, dir: -1 }, tayfo: { x: 1880, dir: -1 } }, muzik: 'camsan', kam: 560 }, { git: { berko: 1290, tayfo: 1420 }, v: 3.4 }, { poz: { berko: 'kollar' } },
          ['berko', 'Vaay. Ece Hanım. Biz ayrılalı üç ay oldu, sen kafelere düşmüşsün.', 'smirk'],
          { yon: { ece: 1 }, poz: { ece: 'dur' } },
          ['ece', 'Berko? Senin burada ne işin var?', 'saskin'],
          ['tayfo', 'Abi AVM bizim zaten. Çıt. Yürüyen merdivenin sağ tarafı komple bizde. Çıt.', 'smirk'],
          ['sezer', 'Kardeş, kabukları yere atma bari.', 'flat'],
          ['berko', 'Sen kimsin lan? Tişörtün ütülü, belli ki buralı değilsin.', 'fight'],
          { poz: { sezer: 'dur' } },
          ['sezer', 'Ben Sezer. Ece’nin sevgilisiyim. Sen de eski olanısın galiba, üstünde toz var.', 'smirk'],
          ['tayfo', 'Ooo! Abi laf soktu! Videoya alıyorum, akşam gruba atarım.', 'laugh'],
          { poz: { berko: 'tehdit' } },
          ['berko', 'Bak koçum. Bu eşofmanı ilk günkü ütüsüyle giyiyorum. Bir kırışırsa hesabını senden sorarım.', 'grit'],
          ['ece', 'Berko, git işine. Üç ay önce de sana bunu söylemiştim.', 'fight'],
          ['berko', 'Benim işim bu. Tayfo, çekirdeği bırak.', 'fight'],
          ['tayfo', 'Bırakamam abi, yeni açtım.', 'uzgun'],
          ['sezer', 'Ece, kahveme göz kulak ol. İki dakikaya geliyorum.', 'grit'],
          { git: { sezer: 1070 }, v: 5 }, { poz: { sezer: null, berko: null, tayfo: null }, titre: 10, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['sezer'], onlar: ['berko', 'tayfo'], harita: 'camsan', kaybet: 1, lvl: .72, carp: [.6, 1.3] },
    },
    /* ---------------- 2 ---------------- */
    {
      ad: 'OKYANUS MAVİSİ', yer: 'Çamsan Park AVM', kim: ['omar', 'ilker'], d: '2005 model bir Getz, iki sağlam abi. Dövüşte aralarında geçiş yap.',
      on: {
        harita: 'camsan', kam: 500, kadro: { ece: { x: 890, dir: 1, poz: 'eller' }, sezer: { x: 1010, dir: 1, poz: 'yat' }, berko: { x: 1290, dir: -1, poz: 'kazan' }, tayfo: { x: 1440, dir: -1, poz: 'kazan' } },
        arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 60 },
          ['berko', 'Daha ısınmamıştım bile. Bak, tek kırışık yok.', 'smirk'],
          ['ece', 'Sezer! İyi misin? Kolların nerede?', 'saskin'],
          ['sezer', 'Biri... burada. Öbürü... galiba saksıda.', 'ko'],
          ['tayfo', 'Çıt. Video on beş saniyede bitti abi, hikâyeye tam sığıyor.', 'laugh'],
          { ses: 'horn', bekle: 34 }, { ses: 'horn', bekle: 26 },
          ['berko', 'Bu korna ne lan? Minibüs mü?', 'saskin'],
          { poz: { berko: 'dur', tayfo: 'dur' }, kam: 200, muzik: 'title', yap(S) { S.v = { gx: -480, yol: 0, on: 'ilker', arka: 'omar', motor: 1, far: 1 }; } }, { yap: sur(360) }, { titre: 10, ses: 'clank' }, { bekle: 30 },
          ['anlat', '2005 model Hyundai Getz. Okyanus mavisi. Muayenesi geçen ay bitti, gönlü bitmedi.'],
          { yap(S) { S.v.on = S.v.arka = null; S.v.motor = S.v.far = 0; }, ses: 'door', gir: { ilker: { x: 440, dir: 1 }, omar: { x: 300, dir: 1 } }, kam: 440 }, { git: { ilker: 750, omar: 570 }, v: 4.4 }, { poz: { ilker: 'tehdit', omar: 'kollar' } },
          ['ilker', 'Kaldırımda kim yatıyor diye baktım, bizim Sezer’miş.', 'fight'],
          ['omar', 'Yok abi, bu yarısı. Öbür yarısı saksının orada.', 'laugh'],
          ['sezer', 'Abi... kahvem soğudu mu?', 'ko'],
          ['ilker', 'Sen dinlen koçum. Bunu yapan siz misiniz gençler?', 'flat'],
          ['tayfo', 'Berko abi, bu adam buzdolabı gibi. Fişi nerede bunun?', 'saskin'],
          ['berko', 'Amca, şu mavi leğeni çek kaldırımdan. Ayıp oluyor.', 'smirk'],
          { git: { omar: 510 }, v: 3 }, { yon: { omar: 1 } },
          ['anlat', 'Bir sessizlik oldu. Omar iki adım geri çekildi.'],
          ['omar', 'Leğen dedi. Abi, Getz’e leğen dedi.', 'saskin'],
          { poz: { ilker: 'isaret' }, titre: 14, ses: 'stone' },
          ['ilker', 'O arabanın içinde benim gençliğim var! Omar, kolları sıva!', 'shout'],
          { yon: { omar: 1 }, git: { omar: 610 }, v: 5 }, { poz: { ilker: null, omar: null, berko: null, tayfo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['omar', 'ilker'], onlar: ['berko', 'tayfo'], harita: 'camsan' },
      son: {
        harita: 'camsan', kam: 420, muzik: 'camsan', kadro: { ilker: { x: 860, dir: 1, poz: 'kollar' }, omar: { x: 700, dir: 1, poz: 'dur' }, sezer: { x: 560, dir: 1, poz: 'dur' }, berko: { x: 1110, dir: -1, poz: 'diz' }, tayfo: { x: 1350, dir: -1, poz: 'diz' } },
        kur(S) { S.v = { gx: 640, yol: 0 }; }, arka(c, S) { if (S.v.cek !== undefined) cekiciCiz(c, S.v.cek, 1, S.t); araba(c, S); },
        adim: [
          { bekle: 40 },
          ['tayfo', 'Abi... çekirdeklerim döküldü.', 'uzgun'],
          ['ilker', 'Şimdi Sezer’den özür dileyin, yerdeki kabukları da toplayın.', 'flat'],
          ['berko', 'Siz kime bulaştığınızı bilmiyorsunuz. Biz Baron’un adamıyız.', 'hurt'],
          ['omar', 'Baron kim? Çikolata mı?', 'smirk'],
          ['berko', 'Otopark Kralı. İstanbul’da boş park yeri göremiyorsan sebebi odur. Bu kaldırım da onun.', 'fight'],
          { ses: 'horn', yap(S) { S.v.cek = -420; }, bekle: 1 }, { yap(S) { const V = S.v; V.cek += 9; S.sars = 3; return V.cek > 520 ? true : false; } },
          { titre: 18, ses: 'clank' },
          ['sezer', 'Abi... Getz’in altına bir şey giriyor.', 'saskin'],
          { ses: 'charge', yap(S) { const V = S.v; V.egim = Math.max(-.07, (V.egim || 0) - .002); V.cek += V.cek < 900 ? 6 : 0; if (V.cek >= 900) { V.cek += 11; V.gx += 11; V.yol += 11; S.sars = 3; } return V.gx > 2500; } },
          { poz: { ilker: 'eller' }, yon: { omar: 1 }, cik: ['berko', 'tayfo'] },
          ['anlat', 'Çekici gitti. Berko ile Tayfo da kasasında gitti. Yerde bir fiş kaldı.'],
          ['omar', '“Aracınız çekilmiştir. Bedel: kırk bin lira ve biraz saygı. İmza: Baron.”', 'flat'],
          ['ilker', 'Getz’im...', 'uzgun'],
          ['sezer', 'Abi araba kırk bin etmez ki.', 'flat'],
          { poz: { ilker: 'tehdit' }, yon: { ilker: -1 }, muzik: 'title' },
          ['ilker', 'Uğur’u ara. Mete’yi, Bora’yı, Anıl’ı da ara. Bütün Ganiler gelsin. O araba geri gelecek.', 'shout'],
        ],
      },
    },
    /* ---------------- 3 ---------------- */
    {
      ad: 'KARE KAFA', yer: 'Kadıköy', kim: ['ugur'], d: 'Tayfo Kadıköy’de çekirdek alırken görüldü. Uğur da oradan geçiyordu.',
      on: {
        harita: 'kadikoy', kam: 330, kadro: { tayfo: { x: 1100, dir: 1, poz: 'dur' }, ugur: { x: 380, dir: 1 } },
        adim: [
          { bekle: 40 },
          ['anlat', 'Kadıköy. Ertesi gün. Omar bir fotoğraf atmıştı: “Kırmızı şapkalı, çıt çıt ses çıkarıyor.”'],
          ['tayfo', 'Abi yarım kilo ver, çift kavrulmuş olsun. Dün hepsi döküldü.', 'uzgun'],
          { git: { ugur: 840 }, v: 3.4 },
          ['ugur', 'Merhaba. Sen Tayfo musun?', 'flat'],
          { yon: { tayfo: -1 } },
          ['tayfo', 'Kim soruyor? Çıt.', 'smirk'],
          ['ugur', 'Uğur. Getz’i arıyorum. Mavi.', 'flat'],
          ['tayfo', 'Senin kafan niye köşeli birader?', 'laugh'],
          ['ugur', 'Annem de sordu. Getz nerede?', 'flat'],
          ['tayfo', 'Söylemem. Söylersem Baron abi beni bariyere asar. Hadi yaylan.', 'grit'],
          ['ugur', 'Peki. O zaman yumruk atacağım. Sıradan bir yumruk.', 'fight'],
          ['tayfo', 'Ne kadar sıradan?', 'saskin'],
          { poz: { ugur: null, tayfo: null }, ses: 'gong' }, { bekle: 34 },
        ],
      },
      mac: { biz: ['ugur'], onlar: ['tayfo'], harita: 'kadikoy' },
      son: {
        harita: 'kadikoy', kam: 330, kadro: { ugur: { x: 820, dir: 1, poz: 'dur' }, tayfo: { x: 1060, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['tayfo', 'Bu... hiç sıradan değildi.', 'dizzy'],
          ['ugur', 'Bence sıradandı. Getz nerede?', 'flat'],
          ['tayfo', 'Bilmiyorum! Anahtar Berko’da! Bu gece Grange Bar’da olacak, ayranını limonlu içer, hemen tanırsın!', 'uzgun'],
          ['ugur', 'Teşekkür ederim. Çekirdeğin parasını ben veririm.', 'flat'],
          ['tayfo', 'Ne iyi adamsın abi sen ya. Canım yandı ama iyi adamsın.', 'uzgun'],
        ],
      },
    },
    /* ---------------- 4 ---------------- */
    {
      ad: 'EJDER UYANINCA', yer: 'Grange Bar', kim: ['mete'], d: 'Berko anahtarı barda saklıyor. Mete’nin kolu kaşınıyor.',
      on: {
        harita: 'grange', kam: 310, kadro: { berko: { x: 1120, dir: 1, poz: 'dur' }, mete: { x: 360, dir: 1 }, bora: { x: 200, dir: 1 } },
        adim: [
          { bekle: 40 },
          ['anlat', 'Grange Bar. O gece.'],
          ['berko', 'Bir ayran, üstüne iki damla limon. Shaker’da çalkala.', 'smirk'],
          { git: { mete: 800, bora: 560 }, v: 3.8 },
          ['mete', 'Berko sensin. Eşofmandan tanıdım, bar komple sana bakıyor.', 'smirk'],
          { yon: { berko: -1 }, poz: { berko: 'kollar' } },
          ['berko', 'Yine mi siz? Kaç kişisiniz lan?', 'saskin'],
          ['bora', 'Yedi. Ben de sahneye çıkmadan ses kontrolü yapıyordum. Akustik senin çığlığına çok uygun.', 'flat'],
          ['mete', 'Getz’in anahtarını masaya bırak, kimsenin eşofmanı kırışmasın.', 'fight'],
          ['berko', 'Kolundaki kertenkele mi korkutacak beni?', 'laugh'],
          ['bora', 'Kertenkele dedi. Mete, ejder bunu duydu.', 'saskin'],
          { poz: { mete: 'tehdit' }, titre: 12, ses: 'dragon' },
          ['mete', 'Uyuyordu. Uyandırdın.', 'grit'],
          { git: { bora: 260 }, v: 5, yan: 1 }, { poz: { mete: null, berko: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['mete'], onlar: ['berko'], harita: 'grange' },
      son: {
        harita: 'grange', kam: 310, kadro: { mete: { x: 820, dir: 1, poz: 'kollar' }, bora: { x: 580, dir: 1, poz: 'dur' }, berko: { x: 1060, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['berko', 'Eşofman... kırıştı. Annem beni eve almaz.', 'uzgun'],
          ['mete', 'Anahtar.', 'flat'],
          ['berko', 'Al, al! Ama araba burada değil. Modsan’da, Baron’un deposunda. Yarın parçalayıp satacak.', 'hurt'],
          ['bora', 'Parçalamak mı? Getz’i mi? O arabada benim amfim var!', 'shout'],
          ['mete', 'Senin amfinin Getz’te ne işi var?', 'saskin'],
          ['bora', 'Araba amfiyi taşımıyor. Amfi arabayı taşıyor. Tavanı o tutuyor.', 'flat'],
          ['mete', 'Anıl’ı ara. Modsan’ı onun kadar bilen yok.', 'fight'],
        ],
      },
    },
    /* ---------------- 5 ---------------- */
    {
      ad: 'MODSAN BASKINI', yer: 'Modsan', kim: ['anil', 'bora'], d: 'Baron’un deposu. Berko ile Tayfo tek tek yenildi, bu sefer birlikte denerler.',
      on: {
        harita: 'modsan', kam: 200, kadro: { anil: { x: 300, dir: 1 }, bora: { x: 180, dir: 1 } }, kur(S) { S.v = { gx: 1420, yol: 0 }; }, arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 20 },
          ['anlat', 'Modsan. Sabahın körü. Anıl kasayla hamsi getirmiş, kimse sebebini sormadı.'],
          { git: { anil: 700, bora: 540 }, v: 3.8, kam: 420 },
          ['anil', 'Uy! Getz orada da! Aha, farı da bana göz kırptı!', 'laugh'],
          ['bora', 'Far değil o, güneş yansıması. Geliş açısı kırk iki derece.', 'flat'],
          { gir: { berko: { x: 1700, dir: -1 }, tayfo: { x: 1810, dir: -1 } } }, { git: { berko: 1120, tayfo: 1270 }, v: 4.6 }, { poz: { berko: 'tehdit' } },
          ['berko', 'Durun bakalım! Ayrı ayrı dövdünüz bizi. Bu sefer birlikteyiz!', 'fight'],
          ['tayfo', 'Birlikte yenilirsek daha az acır diye düşündük. Çıt.', 'uzgun'],
          ['berko', 'Öyle düşünmedik Tayfo!', 'shout'],
          ['anil', 'Ula siz aç mısınız? Yüzünüz solmuş. Durun size hamsi vereyim, haçan hızlı vereceğum.', 'smirk'],
          ['bora', 'İkiye iki. Denklem dengede. Sonuç yine de bizden yana.', 'smirk'],
          { poz: { anil: null, bora: null, berko: null, tayfo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['anil', 'bora'], onlar: ['berko', 'tayfo'], harita: 'modsan' },
      son: {
        harita: 'modsan', kam: 420, kadro: { anil: { x: 760, dir: 1, poz: 'dur' }, bora: { x: 600, dir: 1, poz: 'dur' }, berko: { x: 1000, dir: -1, poz: 'diz' }, tayfo: { x: 1230, dir: -1, poz: 'diz' } },
        kur(S) { S.v = { gx: 1420, yol: 0 }; }, arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 30 },
          ['tayfo', 'Birlikte daha çok acıyormuş.', 'dizzy'],
          ['anil', 'Hade, Getz’i alalım gidelum. Çay demlerum yolda.', 'smile'],
          { muzik: 'cont', ses: 'clank', gir: { baron: { x: 1780, dir: -1 } }, kam: 620 }, { git: { baron: 1480 }, v: 2.4 },
          ['baron', 'Kontağa elini süren, bedelini öder.', 'fight'],
          ['berko', 'Baron abi! Biz... tam da onları yormuştuk.', 'uzgun'],
          ['baron', 'Sus Berko. Eşofmanın kırışmış.', 'flat'],
          ['bora', 'Bu adamın gölgesi iki araçlık yer tutuyor. Ölçtüm.', 'saskin'],
          ['baron', 'Arabayı isteyen, sahibi gelsin. Bu gece Çamsan’a. Tek başına. Teke tek.', 'fight'],
          ['anil', 'Ula İlker Abi seni duba gibi dizer oraya!', 'shout'],
          ['baron', 'Dubalar benim için çalışır, evlat.', 'smirk'],
        ],
      },
    },
    /* ---------------- 6 ---------------- */
    {
      ad: 'OTOPARK KRALI', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], d: 'İlker Abi, Baron’a karşı. Bu gece bariyer kimseye açılmıyor.',
      on: {
        harita: 'camsan_gece', kam: 260, muzik: 'cont', kadro: { baron: { x: 1130, dir: -1, poz: 'dur' }, ilker: { x: 260, dir: 1 } }, kur(S) { S.v = { gx: 1520, yol: 0 }; }, arka(c, S) { araba(c, S); },
        adim: [
          ['anlat', 'Çamsan Park AVM. Gece. Otopark ilk defa boş.'],
          { git: { ilker: 780 }, v: 2.8, kam: 380 },
          ['ilker', 'Geldim. Tek başıma. Arabamı alıp gideceğim.', 'fight'],
          ['baron', 'İçeri girdiğin andan beri saat işliyor. İlk on beş dakika bile ücretsiz değil.', 'smirk'],
          ['ilker', 'O Getz’le askere gittim. O Getz’le düğüne gittim. O Getz’i üç kere ittim, yokuş yukarı.', 'flat'],
          ['baron', 'Duygulandım. Bak, dubam bile ağlıyor.', 'laugh'],
          ['ilker', 'Bir kahve içmeye gelen çocuğu dövdürdün. Onun hesabı ayrı.', 'fight'],
          { poz: { baron: 'isaret' } },
          ['baron', 'Bu şehirde her beyaz çizgiyi ben çektim! Sen de iki çizginin arasında kalacaksın!', 'shout'],
          { poz: { baron: null, ilker: null }, titre: 14, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', kaybet: 1, lvl: .85, carp: [.5, 1.35], muzik: 'modsan' },
    },
    /* ---------------- 7 ---------------- */
    {
      ad: 'SON NEFES', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], pal: KIZIL, d: 'İlker Abi yerde. Karanlıktan sarı camlı bir gözlük parlıyor.',
      on: {
        harita: 'camsan_gece', kam: 330, muzik: 'cont', kadro: { ilker: { x: 860, dir: 1, poz: 'yat' }, baron: { x: 1180, dir: -1, poz: 'kazan' } }, kur(S) { S.v = { gx: 1620, yol: 0 }; }, arka(c, S) { araba(c, S); },
        // kızıl ışık: İlker ayağa kalkınca büyür
        on(c, S) { const k = S.v.kizil; if (!k) return; const o = S.o.ilker; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.x, FLOOR - 190, 330 + Math.sin(S.t * .3) * 24, '#ff2a1a', .42 * k); c.restore(); },
        adim: [
          { bekle: 60 },
          ['baron', 'Bitti. Süren doldu, buzdolabı.', 'laugh'],
          ['ilker', '...Getz... kusura bakma...', 'ko'],
          { poz: { baron: 'dur' }, yon: { baron: 1 } },
          ['baron', 'Arabayı hurdaya çıkarın. Rengini de sevmedim.', 'smirk'],
          { bekle: 40 },
          ['anlat', 'Kapalı kafenin önünden ağır adımlar geldi. Elinde yarım dilim pasta vardı.'],
          { gir: { dayi: { x: 240, dir: 1 } }, tut: { dayi: pastaEl }, kam: 230 }, { git: { dayi: 625 }, v: 2 },
          ['dayi', 'Pasta güzeldi. Ama yanında gürültü vardı.', 'smirk'],
          { yon: { baron: -1 } },
          ['baron', 'Sen kimsin be? AVM kapandı!', 'saskin'],
          ['dayi', 'Bana kapanmaz. Ben hep buradayım. Kalk bakalım, barbar.', 'smirk'],
          { poz: { ilker: 'diz' }, tut: { dayi: null }, bekle: 50 },
          ['ilker', 'Kalkamıyorum dayı. Şarj bitti.', 'hurt'],
          { poz: { dayi: 'uzat' }, tut: { dayi: sigaraEl }, yon: { ilker: -1 }, bekle: 40 },
          ['dayi', 'Al. Son dal. Yirmi yıldır doğru adamı bekliyordu.', 'smirk'],
          ['ilker', 'Ben bırakmıştım dayı.', 'flat'],
          ['dayi', 'O seni bırakmamış.', 'smirk'],
          { tut: { dayi: null, ilker: sigaraAgiz }, poz: { dayi: 'kollar' }, ses: 'charge', bekle: 50 },
          ['anlat', 'İlker Abi bir nefes çekti. Çamsan’ın bütün ışıkları bir an titredi.'],
          { muzik: 'modsan', yap(S) { const V = S.v; V.n = (V.n || 0) + 1; V.kizil = Math.min(1, V.n / 60); S.sars = 6; if (V.n % 9 === 0) { FX.dust(S.o.ilker.x + rnd(-60, 60), FLOOR, 3); Audio2.sfx('stone'); }
            if (V.n === 60) { const x = S.o.ilker.x; S.o.ilker = new Oyuncu('ilker', { x, dir: 1, poz: null, pal: KIZIL }); S.o.ilker.tut(sigaraAgiz); S.D.kizil = 1; Audio2.voice('ilker', 'roar'); FX.ring(x, FLOOR - 170, { col: '#ff3a1e', r1: 420, w: 24, life: 30 }); } return V.n > 120; } },
          ['ilker', 'BARON!', 'shout'],
          ['baron', 'Gözleri... Gözleri niye kırmızı bunun?!', 'saskin'],
          ['dayi', 'Ona “barbar öfkesi” derler. Sen buna “bedeli” diyebilirsin.', 'smirk'],
          ['ilker', 'Saat işliyor demiştin. Hesabı şimdi keseceğim.', 'grit'],
          { git: { dayi: 180 }, v: 3, yan: 1 }, { poz: { baron: null }, ses: 'gong', titre: 16 }, { bekle: 50 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', pal: KIZIL, guc: 1.18, muzik: 'title' },     // Baron burada normal gücünde
      son: {
        harita: 'camsan_gece', kam: 330, muzik: 'title', kadro: { ilker: { x: 860, dir: 1, poz: 'dur' }, baron: { x: 1120, dir: -1, poz: 'diz' } }, kur(S) { S.v = { gx: 1620, yol: 0 }; }, arka(c, S) { if (!S.v.gunduz) araba(c, S); else kafe.sandalye(c, 1000, FLOOR, 1); }, on(c, S) { if (S.v.gunduz) kafe.masa(c, 1110, FLOOR + 4, 1); },
        adim: [
          { bekle: 40 },
          ['baron', 'Bariyer... açıldı. Alın arabayı. Fiş de istemem.', 'dizzy'],
          ['ilker', 'Bundan sonra Çamsan’ın otoparkı herkese ücretsiz. Duydun mu?', 'fight'],
          ['baron', 'İlk iki saat olsa?', 'uzgun'],
          ['ilker', 'BARON.', 'grit'],
          ['baron', 'Herkese ücretsiz! Bütün gün!', 'saskin'],
          { kart: 'Ertesi cumartesi', yap(S) { S.S = mkStage('camsan', IDS); S.S.crowd.l.length = 2; S.v.gunduz = 1; S.kam = S.kamH = 380; S.o = {}; S.gir({ ugur: { x: 440, dir: 1 }, mete: { x: 560, dir: 1, poz: 'kollar' }, bora: { x: 690, dir: 1 }, anil: { x: 810, dir: 1 }, sezer: { x: 1008, dir: 1, poz: 'otur' }, ece: { x: 1230, dir: -1 }, omar: { x: 1400, dir: -1 }, ilker: { x: 1540, dir: -1 } }); Audio2.music('ending'); } },
          { bekle: 30 },
          ['ece', 'İki dakikaya geliyorum demiştin Sezer. Bir hafta oldu.', 'smile'],
          ['sezer', 'Kahvem hâlâ sıcak mı?', 'smile'],
          ['omar', 'Abi, Baron kendini AVM’nin girişine duba dikmiş. Selam veriyor geçene.', 'laugh'],
          ['ilker', 'Peki o sarı gözlüklü dayı kimdi? Bir teşekkür edemedim.', 'flat'],
          ['bora', 'Kamera kayıtlarına baktım. O gece orada senden ve Baron’dan başka kimse yok.', 'saskin'],
          ['ugur', 'Masada duran pasta da yok.', 'flat'],
          ['anil', 'Uy.', 'saskin'],
          ['ilker', '...Bir daha içmem ben o sigarayı.', 'saskin'],
          { poz: { ugur: 'kazan', mete: 'kazan', bora: 'kazan', anil: 'kazan', omar: 'kazan', ilker: 'kazan' }, bekle: 130 },
          ['anlat', 'SON. Getz hâlâ çalışıyor. Bazen.'],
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
    draw(c) { bgMenu(c, this.t, '#5a1a2a', '#12060e'); this.sh.draw(c, 340, 640); big(c, 'YENİLDİN', 860, 200, 100, { max: 700 }); lab(c, 'Baron’un adamları ücret kesmeden kalk.', 860, 270, 26, '#ffd8c0', { max: 700 }); this.L.draw(c); }
  };

  /* ================= BÖLÜM MENÜSÜ ================= */
  window.HikayeMenu = class HikayeMenu {
    constructor(son) {
      this.t = 0; this.son = son; Input.solo = true; Audio2.music('title'); const n = Math.min(Settings.hikaye || 0, BOLUMLER.length);
      this.L = new List([...BOLUMLER.map((B, i) => ({ s: i <= n ? `${i + 1}. ${B.ad}` : `${i + 1}. KİLİTLİ`, B, off: () => i > n, f: () => Hikaye.basla(i) })), { s: 'GERİ', f: () => Game.go(() => new Menu()) }], { x: 90, y: 158, h: 63, w: 520, z: 40 });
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
