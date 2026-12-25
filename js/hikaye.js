'use strict';
/* GANİLER — HİKÂYE MODU: bölümler, diyaloglar, bölüm menüsü, hikâye dövüşü.
   Yeni bölüm eklemek için BOLUMLER'e bir öğe eklemek yeter. Sahne adımlarının dili hikaye_sahne.js başında anlatılıyor.
     ad, yer, kim   menüde görünen bilgiler (kim: oynanan karakterler)
     on, son        dövüşten önceki ve sonraki ara sahne ({ harita, kam, kadro, arka, on, adim })
     mac            dövüş: { biz: [id, id?], onlar: [id, id?], harita, lvl, ... } — ikişer kişi verilirse takım maçı olur
     mac.kaybet     1: bu maç kazanılamaz (Match.yazgi), kaybedince hikâye devam eder
     mac.pal, guc   ilk dövüşçünün paleti ve güç çarpanı
   İlerleme Settings.hikaye içinde: açılmış son bölümün sırası (BOLUMLER.length = hikâye bitti). */
{
  // hikâyeye özel paletler (chars.js, her birinin en sonunda)
  const KIZIL = CH.ilker.pals.length - 1, KEL = CH.anil.pals.length - 1, METAL = CH.bora.pals.length - 1, YIRTIK = CH.sezer.pals.length - 1, DERI = YIRTIK - 1;
  // Arabayı v.gx'ten hedefe sürer, yavaşlayarak durur. {yap} adımında false = henüz varmadı
  const sur = (hedef, hiz = 13) => S => { const V = S.v, d = hedef - V.gx, v = Math.sign(d) * Math.min(hiz, Math.abs(d) * .08 + .6); V.gx += v; V.yol += v; if (Math.abs(d) > 40 && S.t % 5 === 0) FX.dust(V.gx - Math.sign(d) * 230, FLOOR, 2); if (Math.abs(d) < 3) { V.gx = hedef; return true; } return false; };
  const kac = S => { const V = S.v; V.hz = Math.min(30, (V.hz || 0) + .5); V.gx += V.hz; V.yol += V.hz; V.motor = V.far = 1; if (S.t % 3 === 0) FX.dust(V.gx - 230, FLOOR, 3); return V.gx > 2500; };   // gazlayıp sağdan çıkar
  const araba = (c, S, o) => S.v.gx !== undefined && getz(c, S.v.gx, FLOOR - 8, { t: S.t, yol: S.v.yol, ...S.v, ...o });
  const SIYAH = ['#26262e', '#4c4c58', '#121218'];           // Sarp'ın arabası
  const telefon = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 2, h[1] - 5); c.rotate(.2); bx(c, -3.6, -7, 7.2, 13, '#17171f', OUT, 1.5, 1.4); c.fillStyle = '#7ac8f0'; c.fillRect(-2.6, -5.6, 5.2, 9.6); c.restore(); };
  const durum = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 3, h[1] - 2); c.rotate(-.5); rr(c, -9, -3.6, 18, 7.2, 3.4); c.fillStyle = '#e8c890'; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#f4f4f6'; c.fillRect(-8, -3, 8, 6); for (const x of [3, 6, 9]) dot(c, '#c86a1c', x, x % 2 ? 1.4 : -1.6, 1.5); c.restore(); };
  const pedal = (c, A) => { const h = A.J.fh; c.save(); c.translate(h[0] + 4, h[1] - 2); bx(c, -6, -5, 13, 10, '#d8202c', OUT, 1.5, 1.4); dot(c, '#f4f4f6', .5, 1.6, 2); dot(c, '#ffe23a', -3, -2.6, 1); dot(c, '#ffe23a', 4, -2.6, 1); c.restore(); };
  // sahneye girip bir şey anlatan, sonra çıkan Deniz. lafı biter bitmez kimseyi beklemeden gider
  const denizGit = (x, v = 4) => ({ git: { deniz: x }, v, yan: 1 });
  /* Ekran bozulması: çizilmiş kareyi yatay dilimlere bölüp kaydırır, üstüne kırmızı ses dalgası çeker. v: 0..1 */
  const bozul = (c, v, t) => {
    const k = c.canvas, W = k.width, H = k.height; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    if (v > .02) { const n = 11, R = seeded((t >> 1) * 7 + 3); for (let i = 0; i < n; i++) { const y = Math.floor(R() * H), h = Math.max(2, Math.floor(H * (.015 + R() * .06))), d = (R() - .5) * W * .075 * v; if (y + h < H) c.drawImage(k, 0, y, W, h, d, y, W, h); } c.globalCompositeOperation = 'lighter'; c.globalAlpha = .2 * v; c.drawImage(k, W * .008 * v, 0); }
    c.restore();
  };
  const dalgaCiz = (c, v, t) => { c.save(); c.lineJoin = 'round'; for (const y of [8, VH - 8]) for (const [w, q] of [[7, 'rgba(10,0,8,.7)'], [2.6, '#ff2a3a']]) { c.strokeStyle = q; c.lineWidth = w; const R = seeded((t >> 1) + y); c.beginPath(); for (let x = -10; x <= VW + 10; x += 16) c.lineTo(x, y + (R() - .5) * (14 + v * 60) * (.4 + .6 * Math.abs(Math.sin(x * .011 + t * .07)))); c.stroke(); } c.restore(); };

  /* Hikâyenin omurgası: Ece kaçırılıyor. Berko onu elden ele saklatıyor, Ganiler semt semt peşinden gidiyor.
     Berko, Belgin'e "Sezer dövüyor" diye yalan söylemiş; Belgin yalanı öğrense de Ece'yi bırakmıyor, çünkü yayını hazır. Bunu bitiren şey dayaktan çok Ece'nin konuşması.
     Diyalog kuralı: yetişkin dili, günlük, yer yer küfürlü ("hassiktir" düzeyinde); süper kahraman lafı yok. Kimsenin kilosuyla, cinsiyetiyle dalga geçilmez.
     Bigo her cümlesini "cürüm" diye bitirir. Remi taraf tutmaz. Deniz sahneye girip konuyla ilgisiz şeyler anlatır, olaydan haberi olmaz. */
  const BOLUMLER = [
    /* ---------------- 1 ---------------- */
    {
      ad: 'DERİ CEKET', yer: 'Çamsan Park AVM', kim: ['sezer'], pal: DERI, d: 'Sezer ile Ece kahve içiyor. Ece’nin eski sevgilisi de oralarda.',
      on: {
        harita: 'camsan', kam: 380, muzik: 'ending', kadro: { sezer: { x: 760, dir: 1, poz: 'otur', pal: DERI }, ece: { x: 990, dir: -1, poz: 'otur' } },
        arka(c) { kafe.sandalye(c, 752, FLOOR, 1); kafe.sandalye(c, 998, FLOOR, -1); }, on(c) { kafe.masa(c, 875, FLOOR + 4, 2); },
        adim: [
          { bekle: 50 },
          ['anlat', 'Çamsan Park AVM. Cumartesi, öğleden sonra.'],
          ['ece', 'Terleyeceksin o ceketle. Yirmi altı derece hava.', 'smirk'],
          ['sezer', 'Terlerim. Babamındı bu. İlk buluşmamızda da üstümdeydi, uğurlu.', 'smile'],
          ['ece', 'İlk buluşmamızda yağmur yağdı, otobüs kaçtı, telefonum çalındı Sezer.', 'laugh'],
          ['sezer', 'E tamam işte. Ama eve kadar yürüdük. Üç saat.', 'smile'],
          ['ece', '...Hayatımın en güzel üç saatiydi.', 'smile'],
          { gir: { deniz: { x: 340, dir: 1 } } }, { git: { deniz: 590 }, v: 5 },
          ['deniz', 'Pardon, bu sandalye boş mu? Yok oturmayacağım. Kedim dün buzdolabının önünde kırk dakika bekledi.', 'smile'],
          ['sezer', '...Efendim?', 'saskin'],
          ['deniz', 'İçinde hiçbir şey yoktu. Biliyordu da. Bence hepimiz biraz öyleyiz. Neyse, afiyet olsun!', 'laugh'],
          denizGit(200, 5), { bekle: 46 },
          ['ece', 'Tanıyor musun?', 'saskin'],
          ['sezer', 'Hayatımda görmedim.', 'saskin'],
          { cik: ['deniz'], gir: { berko: { x: 1760, dir: -1 }, tayfo: { x: 1880, dir: -1 } }, muzik: 'camsan', kam: 560 }, { git: { berko: 1290, tayfo: 1420 }, v: 3.4 }, { poz: { berko: 'kollar' } },
          ['berko', 'Ece. Mesajlarıma niye bakmıyorsun?', 'smirk'],
          { yon: { ece: 1 }, poz: { ece: 'dur' } },
          ['ece', 'Hassiktir ya. Berko, ayrıldık biz. Üç ay oldu. Engelledim seni, anlamadın mı?', 'fight'],
          ['berko', 'Sinirliydin, geçer dedim. Bu ne? Bununla mı oturuyorsun?', 'flat'],
          ['tayfo', 'Abi ceket güzelmiş. Dededen mi kalma lan?', 'laugh'],
          { poz: { sezer: 'dur' } },
          ['sezer', 'Babamdan. Bak kardeşim, kız konuşmak istemiyor. Uzatma, git.', 'flat'],
          ['berko', 'Sana mı soracağım lan? İki senem geçti benim o kızla.', 'fight'],
          ['ece', 'İki senede bir kere bile “sen ne istiyorsun” demedin. Hâlâ demiyorsun. Siktir git, Berko.', 'shout'],
          { poz: { berko: 'tehdit' } },
          ['berko', 'Bak bak. Dili de uzamış. Kalk lan ayağa, konuşalım seninle.', 'grit'],
          ['ece', 'Sezer, ne olur. Değmez bunlara. Gidelim.', 'uzgun'],
          ['sezer', 'Bugün gidersek yarın kapına gelir. Sen arkamda dur.', 'flat'],
          { git: { sezer: 1070 }, v: 5 }, { poz: { sezer: null, berko: null, tayfo: null }, titre: 10, ses: 'gong' }, { bekle: 40 },
        ],
      },
      // yirt: ilk dövüşçünün canı bu değerin altına inince ceketi yırtılır (HikayeDovus.tick)
      mac: { biz: ['sezer'], onlar: ['berko', 'tayfo'], harita: 'camsan', kaybet: 1, lvl: .72, carp: [.6, 1.3], pal: DERI, yirt: [560, YIRTIK] },
    },
    /* ---------------- 2 ---------------- */
    {
      ad: 'İKİ DAKİKA', yer: 'Çamsan Park AVM', kim: ['omar', 'ilker'], d: 'Ece, Omar’ı aradı. Omar da yoldan İlker Abi’yi aldı. Dövüşte aralarında geçiş yap.',
      on: {
        harita: 'camsan', kam: 500, kadro: { ece: { x: 890, dir: 1, poz: 'eller' }, sezer: { x: 1010, dir: 1, poz: 'yat', pal: YIRTIK }, berko: { x: 1290, dir: -1, poz: 'dur' }, tayfo: { x: 1440, dir: -1, poz: 'kollar' } },
        arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 60 },
          ['ece', 'Yeter ulan! Yerde adam, hâlâ tekme atıyorsunuz! İnsan mısınız siz?', 'shout'],
          ['tayfo', 'Kolu elimde kaldı abi ceketin. Kumaş çürükmüş.', 'laugh'],
          ['sezer', 'Ceket... Ece, ceketi al. Yerde kalmasın.', 'ko'],
          ['ece', 'Boş ver şimdi ceketi, kaşın açılmış. Omar’ı aradım, geliyor. Bana bak. Gözünü kapatma.', 'uzgun'],
          ['berko', 'Kimi ararsan ara. Sen benimle geliyorsun, evde konuşuruz.', 'flat'],
          { ses: 'horn', bekle: 34 },
          { poz: { tayfo: 'dur' }, kam: 200, muzik: 'title', yap(S) { S.v = { gx: -480, yol: 0, on: 'omar', arka: 'ilker', motor: 1, far: 1 }; } }, { yap: sur(360) }, { bekle: 24 },
          { yap(S) { S.v.on = S.v.arka = null; S.v.motor = S.v.far = 0; }, ses: 'door', gir: { ilker: { x: 300, dir: 1 }, omar: { x: 440, dir: 1 } }, kam: 440 }, { git: { omar: 750, ilker: 570 }, v: 4.4 },
          ['omar', 'Hassiktir... Sezer! Oğlum bu ne hâl?', 'saskin'],
          ['sezer', 'Geldin mi abi... Kız iyi mi?', 'ko'],
          ['omar', 'Kız iyi lan, kız iyi. Sen kendine bak salak.', 'uzgun'],
          ['ilker', 'Ece, şu peçeteyi kaşına bastır. Çekme elini.', 'flat'],
          { poz: { ilker: 'dur' }, yon: { ilker: 1 } },
          ['ilker', 'Bunu ikiniz mi yaptınız?', 'flat'],
          ['berko', 'Aile meselesi amca. Karışma, tansiyonun çıkar.', 'smirk'],
          ['ilker', 'Tansiyonum çıktı zaten. İkiniz bir çocuğu yere yatırmışsınız, bir de sırıtıyorsunuz.', 'fight'],
          ['tayfo', 'Babalar gelmiş abi. Külüstürle hem de.', 'laugh'],
          ['omar', 'O külüstürün taksitini dört sene ödedim lan ben! Ona laf edenin ağzını kırarım!', 'shout'],
          ['ilker', 'Omar. Sen küçüğü al.', 'flat'],
          { poz: { ilker: null, omar: null, berko: null, tayfo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['omar', 'ilker'], onlar: ['berko', 'tayfo'], harita: 'camsan' },
      son: {
        harita: 'camsan', kam: 420, muzik: 'cont', kadro: { sezer: { x: 640, dir: 1, poz: 'diz', pal: YIRTIK }, omar: { x: 760, dir: -1, poz: 'dur' }, ilker: { x: 500, dir: 1, poz: 'dur' }, ece: { x: 890, dir: -1, poz: 'dur' }, berko: { x: 1190, dir: -1, poz: 'diz' }, tayfo: { x: 1340, dir: -1, poz: 'diz' } },
        arka(c, S) { araba(c, S); },
        adim: [
          { bekle: 40 },
          ['omar', 'Tamam, bitti. Sezer, bana bak. Kaç parmak bu?', 'flat'],
          ['sezer', 'Üç. Birini de sen yamuk tutuyorsun.', 'smile'],
          ['ece', 'Ben su alıp geliyorum. İki dakika. Kalkmayın.', 'smile'],
          { git: { ece: 1090 }, v: 3.4, kam: 620 }, { bekle: 20 },
          { yap(S) { S.v = { gx: 2300, yol: 0, renk: SIYAH, motor: 1, far: 1, dir: 1 }; }, ses: 'horn' }, { yap: sur(1620, 22) },
          { muzik: 'modsan', poz: { berko: 'dur' }, titre: 8 }, { git: { berko: 1130 }, v: 9 }, { poz: { berko: 'uzat', ece: 'eller' }, ses: 'grab' },
          ['berko', 'Bin lan arabaya. BİN!', 'shout'],
          ['ece', 'Bırak kolumu! SEZER!', 'shout'],
          { git: { ece: 1560, berko: 1500 }, v: 8 }, { cik: ['ece', 'berko'], ses: 'door' },
          ['sezer', 'ECE!', 'shout'],
          { yon: { omar: 1 }, git: { omar: 1300 }, v: 11, yan: 1 }, { yap: kac, titre: 6 }, { yap(S) { delete S.v.gx; }, bekle: 30 },
          ['omar', 'Plakası yok! Hassiktir, plakası yok arabanın!', 'shout'],
          { muzik: 'cont', kam: 420, git: { sezer: 900 }, v: 2 }, { poz: { sezer: 'diz' }, bekle: 40 },
          ['sezer', 'İki dakika dedi abi. Su alacaktı sadece.', 'uzgun'],
          ['anlat', 'Kahvesi hâlâ masadaydı. Soğumamıştı.'],
          { git: { ilker: 1180 }, v: 4 },
          ['ilker', 'Tayfo mudur nedir. Kalk. Seni burada bırakıp gittiler, farkında mısın?', 'fight'],
          ['tayfo', 'Abi yemin ederim kaçıracağını bilmiyordum! “Bir korkutacağız” dedi. Ben ne bileyim lan böyle manyak olduğunu...', 'uzgun'],
          ['ilker', 'Araba kimin?', 'flat'],
          ['tayfo', 'Sarp’ın. Üsküdar’da, Salacak’ta. Spor salonu var.', 'hurt'],
          { yon: { ilker: -1 } },
          ['ilker', 'Sezer. Bulacağız kızı. Bana bak oğlum. Bulacağız.', 'flat'],
        ],
      },
    },
    /* ---------------- 3 ---------------- */
    {
      ad: 'KENDİ İSTEĞİYLE', yer: 'Üsküdar, Salacak', kim: ['ugur'], d: 'Karakol “yetişkin kadın” deyip dosyayı kapattı. Uğur arabanın sahibini buldu.',
      on: {
        harita: 'uskudar', kam: 330, muzik: 'cont', kadro: { sezer: { x: 520, dir: 1, poz: 'telefon', pal: YIRTIK }, ugur: { x: 700, dir: -1, poz: 'dur' } },
        adim: [
          { bekle: 40 },
          ['anlat', 'Pazar akşamı. Yirmi altı saat oldu.'],
          ['ugur', 'Karakol ne dedi?', 'flat'],
          ['sezer', 'Mesaj atmış. “İyiyim, beni aramayın” yazıyor. Yetişkin kadınmış, kendi isteğiyle binmiş.', 'uzgun'],
          ['sezer', 'Ece bana hiç noktayla mesaj atmaz abi. Sonuna nokta koymuş. O yazmadı bunu.', 'hurt'],
          ['ugur', '...Uyudun mu sen?', 'flat'],
          ['sezer', 'Yok. Gözümü kapatınca bağırışı geliyor.', 'uzgun'],
          ['ugur', 'Tamam. Sen şu bankta otur, çay söyle iki tane. Benimkine şeker atma.', 'flat'],
          { git: { sezer: 200 }, v: 2.6, yan: 1 }, { bekle: 30 },
          { muzik: 'uskudar', gir: { sarp: { x: 1500, dir: 1, poz: 'telefon' } }, tut: { sarp: telefon }, kam: 560 }, { git: { ugur: 1190 }, v: 3.6 },
          ['ugur', 'Siyah sedan senin mi?', 'flat'],
          { yon: { sarp: -1 }, poz: { sarp: 'dur' }, tut: { sarp: null } },
          ['sarp', 'Satılık değil birader.', 'flat'],
          ['ugur', 'Alıcı değilim. Dün içinde bir kız vardı. Bağırıyordu.', 'fight'],
          ['sarp', 'Sevgilisiyle kavga etmişler. Berko öyle dedi, ben de verdim arabayı. Karı koca arasına girilmez.', 'smirk'],
          ['ugur', 'Karı koca değiller. Kız adamı üç ay önce bırakmış.', 'flat'],
          ['sarp', 'E ne bileyim lan ben, nüfus memuru muyum? Hem sana ne? Kızın nesi oluyorsun?', 'grit'],
          ['ugur', 'Hiçbir şeyi. Bir şeyi olmam mı lazım?', 'flat'],
          { gir: { deniz: { x: 540, dir: 1 } } }, { git: { deniz: 960 }, v: 5.4 },
          ['deniz', 'Çok pardon, martılar geceleri nerede uyuyor biliyor musunuz? Üç gündür aklımda, Google’a yazamadım.', 'smile'],
          ['sarp', 'Hanımefendi görmüyor musun kavga edeceğiz burada!', 'saskin'],
          ['deniz', 'Aa siz konuşun, ben beklerim. ...Çatıda bence. Ama hangi çatıda? Neyse, bu bir ses kaydı konusu.', 'laugh'],
          denizGit(300, 5), { bekle: 40 },
          ['ugur', 'Berko kızı nereye götürdü? Son kez soruyorum.', 'fight'],
          { cik: ['deniz'], poz: { ugur: null, sarp: null }, ses: 'gong' }, { bekle: 34 },
        ],
      },
      mac: { biz: ['ugur'], onlar: ['sarp'], harita: 'uskudar' },
      son: {
        harita: 'uskudar', kam: 330, muzik: 'cont', kadro: { ugur: { x: 820, dir: 1, poz: 'dur' }, sarp: { x: 1060, dir: -1, poz: 'diz' }, sezer: { x: 420, dir: 1, poz: 'dur', pal: YIRTIK } },
        adim: [
          { bekle: 30 },
          ['sarp', 'Tamam lan, tamam! Arabayı gece bıraktı, balatası yanmış. Yenidoğan’a minibüsle çıktılar.', 'hurt'],
          ['ugur', 'Kız nasıldı?', 'flat'],
          ['sarp', '...Ağlamıyordu. Bana baktı sadece. “Senin kız kardeşin var mı?” dedi.', 'uzgun'],
          ['ugur', 'Var mı?', 'flat'],
          ['sarp', 'Var.', 'uzgun'],
          ['anlat', 'Uğur bir şey demedi. Sarp yere bakmaya devam etti.'],
          { git: { sezer: 660 }, v: 3 },
          ['sezer', 'Çaylar soğudu abi.', 'uzgun'],
          { yon: { ugur: -1 } },
          ['ugur', 'Soğuk içeriz. Mete’yi arıyorum, Yenidoğan onun mahallesi.', 'flat'],
        ],
      },
    },
    /* ---------------- 4 ---------------- */
    {
      ad: 'SON MİNİBÜS', yer: 'Yenidoğan, Sancaktepe', kim: ['mete'], d: 'Mete ile Anıl peronda Şevko’yu arıyor. Anıl şapkasını evde unutmuş, moralsiz.',
      on: {
        harita: 'yenidogan', kam: 330, kadro: { sevko: { x: 1100, dir: 1, poz: 'dur' }, mete: { x: 380, dir: 1 }, anil: { x: 240, dir: 1, pal: KEL } },
        adim: [
          { bekle: 30 },
          { git: { mete: 700, anil: 540 }, v: 3 },
          { yon: { mete: -1 } },
          ['mete', 'Oğlum senin saçına ne oldu lan?', 'saskin'],
          ['anil', 'Döküldü. İşten çıkardılar ya, bir ayda gitti hepsi. Yastıkta kaldı abi, tutam tutam.', 'uzgun'],
          ['mete', 'Niye söylemedin?', 'flat'],
          ['anil', 'Ne diyecektim? “Beyler ben kel kaldım, bir de geceleri ağlıyorum” mu yazacaktım gruba?', 'uzgun'],
          ['mete', 'Yazacaktın tabii salak. Gelirdik.', 'flat'],
          ['anil', '...Havacılar’da bir ekimciye on bin kapora verdim. Adam telefonu açmıyor artık.', 'hurt'],
          ['mete', 'Hassiktir Anıl. Önce kızı bulalım. Sonra o herife de gideriz, söz.', 'flat'],
          { yon: { mete: 1 }, git: { mete: 860 }, v: 3.2 },
          ['mete', 'Kaptan. Dün gece son seferde bir kız vardı. Sarı kazaklı. Yanında eşofmanlı bir it.', 'flat'],
          { yon: { sevko: -1 } },
          ['sevko', 'Ben yola bakarım kardeşim, yolcuya bakmam.', 'flat'],
          ['mete', 'On dokuz yıldır bakıyorsun. Benim annem bu hatta doğuma yetişti, sen anlatırsın her yerde.', 'flat'],
          ['sevko', '...Kız parayı uzattı bana. Paranın üstüne “yardım et” yazmış, rujla.', 'uzgun'],
          ['anil', 'Ne yaptın abi peki?', 'saskin'],
          ['sevko', 'Üstünü verdim.', 'uzgun'],
          ['mete', 'Üstünü verdin.', 'fight'],
          ['sevko', 'Benim de çocuğum var lan! O herifin arkasında Baron var. Minibüsümü yakarlar! Ne yapsaydım?', 'shout'],
          { poz: { mete: 'tehdit' } },
          ['mete', 'Dursaydın. Bir kere, durak olmayan yerde dursaydın amına koyayım!', 'shout'],
          { git: { anil: 420 }, v: 4, yan: 1 }, { poz: { mete: null, sevko: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['mete'], onlar: ['sevko'], harita: 'yenidogan' },
      son: {
        harita: 'yenidogan', kam: 330, muzik: 'cont', kadro: { mete: { x: 840, dir: 1, poz: 'dur' }, anil: { x: 660, dir: 1, poz: 'dur', pal: KEL }, sevko: { x: 1080, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['sevko', 'Vur, vur. Hak ettim. İki gecedir uyumuyorum zaten.', 'uzgun'],
          { poz: { mete: 'uzat' } },
          ['mete', 'Kalk Şevko abi. Nerede indiler?', 'flat'],
          { poz: { sevko: 'dur', mete: 'dur' } },
          ['sevko', 'Havacılar’da. Bir saç ekim yerinin üstünde daire var, oraya çıktılar. Cemo mu ne, tabelası var.', 'flat'],
          { yon: { mete: -1 } },
          ['anil', 'Cemo mu dedi o? Lan benim kaporayı yiyen herif bu!', 'saskin'],
          ['mete', 'Söz vermiştim. Erken tutuyorum.', 'smirk'],
          ['sevko', 'Parayı sakladım. Alın, kıza verin. Harcayamadım.', 'uzgun'],
          ['anlat', 'Elli lira. Üstünde silik kırmızı harfler vardı.'],
        ],
      },
    },
    /* ---------------- 5 ---------------- */
    {
      ad: 'KEL KALMA', yer: 'Havacılar, Kartal', kim: ['anil'], pal: KEL, d: 'Anıl hem kaporasını hem Ece’yi istiyor. Bu sefer susmayacak.',
      on: {
        harita: 'havacilar', kam: 560, kadro: { cemo: { x: 1330, dir: -1, poz: 'dur' }, anil: { x: 640, dir: 1, pal: KEL }, mete: { x: 520, dir: 1 } },
        adim: [
          { bekle: 30 },
          ['mete', 'Ben yukarı, daireye çıkıyorum. Sen bunu oyala.', 'flat'],
          { git: { anil: 1060, mete: 380 }, v: 3.4 },
          ['cemo', 'Hoş geldiniz efendim, ücretsiz analizimiz... Aa. Anıl Bey. Şok dökülmesi, çok normal.', 'smirk'],
          ['anil', 'Saç ekmedin ki lan! Neyin şoku? On bin lira aldın, kayboldun!', 'shout'],
          ['cemo', 'Kapora o. İade yok, sözleşmede yazar. Zaten senin kafana saç yakışmaz abicim, kabullen.', 'laugh'],
          { bekle: 40 },
          ['anil', 'Biliyor musun, bir ay ben de öyle dedim. “Kabullen.” Aynaya bakmadım, kapıyı açmadım.', 'uzgun'],
          ['anil', 'Sonra bu çocuklar beni kel gördü. Biri bile gülmedi lan. Sen kimsin de gülüyorsun?', 'fight'],
          { gir: { deniz: { x: 700, dir: 1 } } }, { git: { deniz: 890 }, v: 5 },
          ['deniz', 'Selam! Ben de kaşlarımı soracaktım ama vazgeçtim. Sizce ay tutulması kişiliği etkiler mi?', 'smile'],
          ['cemo', 'Randevunuz var mıydı?', 'saskin'],
          ['deniz', 'Yok. Hayatta hiçbir şeye randevum olmadı, onu fark ettim geçen gün. Çok ağladım. Sonra geçti, tost yedim.', 'laugh'],
          denizGit(500, 5), { bekle: 44 },
          ['anil', 'Neyse. Yukarıdaki kız nerede?', 'fight'],
          { cik: ['deniz'], poz: { cemo: 'tehdit' } },
          ['cemo', 'Hangi kız? Burada kız mız yok. Güvenliği çağırırım.', 'grit'],
          ['anil', 'Çağır lan.', 'flat'],
          { poz: { anil: null, cemo: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['anil'], onlar: ['cemo'], harita: 'havacilar', pal: KEL },
      son: {
        harita: 'havacilar', kam: 560, muzik: 'cont', kadro: { anil: { x: 1000, dir: 1, poz: 'dur', pal: KEL }, cemo: { x: 1240, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['cemo', 'Dur, dur! Raf düşecek! Losyonlar var orada, daha denemedik onları—', 'saskin'],
          { ses: 'clank', titre: 16, yap(S) { const x = S.o.anil.x; for (let i = 0; i < 26; i++) FX.add({ k: 'drop', x: x + rnd(-30, 30), y: FLOOR - rnd(280, 360), vx: rnd(-2, 2), vy: rnd(0, 3), g: .35, r: rnd(4, 9), col: pick(['#5ae0b0', '#b8f8e0', '#2a9a7a']), life: 50 }); FX.junk(x, FLOOR - 300, 10, ['#b8f8e0', '#ffffff']); } }, { bekle: 50 },
          ['anil', 'Kafama ne döküldü lan benim? Yanıyor!', 'hurt'],
          ['cemo', 'Valla... bilmiyorum. Etiketi yoktu.', 'uzgun'],
          { gir: { mete: { x: 520, dir: 1 } } }, { git: { mete: 830 }, v: 7 },
          ['mete', 'Daire boş. Yatak bozuk, pencere çivili. Duvara tırnağıyla yazmış: “Sezer, iyiyim.”', 'uzgun'],
          ['anil', 'Allah belanızı versin sizin.', 'uzgun'],
          ['cemo', 'Ben sadece anahtar verdim! Dün gece aldılar, Baron’un adamları. Modsan’da depoları var!', 'hurt'],
          ['mete', 'Berko’nun Baron’la ne işi var?', 'flat'],
          ['cemo', 'Borcu var. Ama kız borç için değil... “Bir kadına teslim edeceğim” deyip duruyordu. Kim bilmiyorum.', 'hurt'],
          { yon: { anil: -1 } },
          ['anil', 'Bora’yı ara. Modsan’ı en iyi o bilir. ...Kafam hâlâ yanıyor Mete.', 'flat'],
        ],
      },
    },
    /* ---------------- 6 ---------------- */
    {
      ad: 'REZALET SOS', yer: 'Kadıköy', kim: ['bora'], d: 'Bora iki gündür bir şey yemedi. Yanlış yerde acıktı.',
      on: {
        harita: 'kadikoy', kam: 330, kadro: { hidir: { x: 1080, dir: -1, poz: 'dur' }, bora: { x: 300, dir: 1 } },
        adim: [
          { bekle: 30 },
          ['anlat', 'Salı öğlen. Bora iki gecedir Modsan’ın krokisini çiziyor.'],
          ['hidir', 'Gel gel gel! Hıdır Usta’nın meşhur soslu döneri! Türkiye’de tek, dünyada bir!', 'shout'],
          { git: { bora: 840 }, v: 3 },
          ['bora', 'Bir dürüm. Çabuk olsun abi, ne olur. İki gündür yemedim.', 'flat'],
          ['hidir', 'Hemen mühendisim. Sosu bol koyuyorum, kendi formülüm.', 'laugh'],
          { poz: { bora: 'uzat' }, tut: { bora: durum }, bekle: 30 }, { poz: { bora: 'telefon' }, bekle: 40 },
          ['bora', '...Bu ne lan?', 'saskin'],
          ['hidir', 'Sos.', 'smile'],
          ['bora', 'Abi bunun içinde tarçın var. Ketçap var. Bir de... naneli diş macunu mu bu?', 'hurt'],
          ['hidir', 'Ferahlık katıyor. Üç yüz altmış lira.', 'smirk'],
          ['bora', 'KAÇ?', 'shout'],
          ['hidir', 'Üç yüz altmış. Sos dahil. Ayran istersen dört yüz on.', 'flat'],
          ['bora', 'Üç yüz altmış liraya bana rezalet yedirdin. Hayatımda yediğim en iğrenç şey bu, bir de “meşhur” diye bağırıyorsun!', 'fight'],
          { gir: { deniz: { x: 1420, dir: -1 } } }, { git: { deniz: 1250 }, v: 5 },
          ['deniz', 'Ben bunu yedim geçen hafta! Rüyamda dedem bana İngilizce kızdı. Dedem İngilizce bilmezdi.', 'smile'],
          ['hidir', 'Bak, müşterimiz memnun.', 'smirk'],
          ['deniz', 'Memnun demedim. Dedem dedim. Ay ben otobüsü kaçırdım galiba. Zaten binmeyecektim.', 'laugh'],
          denizGit(1600, 5), { bekle: 40 },
          ['bora', 'Bak abi. Arkadaşımın sevgilisi kayıp. Üç gündür uyumuyorum. Bir dürüm yiyecektim, bir. Paramı ver, gideyim.', 'uzgun'],
          ['hidir', 'Isırdın bir kere. Isırılan dürüm senindir. Beğenmiyorsan siktir git evinde ye.', 'grit'],
          { cik: ['deniz'], bekle: 40 },
          ['bora', 'Tamam. Gözlüğümü çıkarmıyorum. Hangi tarafına vurduğumu görmek istiyorum.', 'fight'],
          { tut: { bora: null }, poz: { bora: null, hidir: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['bora'], onlar: ['hidir'], harita: 'kadikoy' },
      son: {
        harita: 'kadikoy', kam: 330, kadro: { bora: { x: 840, dir: 1, poz: 'dur' }, hidir: { x: 1080, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['hidir', 'Tamam be tamam! Al paranı! Sosu ben de yemiyorum zaten.', 'hurt'],
          ['bora', 'Niye satıyorsun o zaman?', 'saskin'],
          ['hidir', 'On sene sossuz sattım, kimse gelmedi. Bir gün yanlışlıkla dökülmüş, videoya çekmişler. Kuyruk oldu lan.', 'uzgun'],
          ['bora', '...Sossuzu nasıldı?', 'flat'],
          ['hidir', 'Güzeldi. Babamın tarifiydi.', 'uzgun'],
          { poz: { hidir: 'dur' } },
          ['hidir', 'Kayıp kız dedin. Sarı kazaklı mı? Modsan’da bir depoya her gece sekiz porsiyon götürüyorum. Dün biri geri geldi.', 'flat'],
          ['hidir', 'Peçeteye yazmış: “Bu sosu yapan utansın.”', 'uzgun'],
          ['bora', 'Hassiktir. Ece bu.', 'saskin'],
          ['anlat', 'Bora üç gündür ilk kez güldü. Sonra gözleri doldu, hemen yürüdü.'],
        ],
      },
    },
    /* ---------------- 7 ---------------- */
    {
      ad: 'DEPO', yer: 'Modsan', kim: ['anil', 'bora'], d: 'Bora depoyu biliyor. Anıl’ın da anlatacağı bir şey var.',
      on: {
        harita: 'grange', kam: 330, muzik: 'remi', kadro: { remi: { x: 1060, dir: -1, cal: 1 }, bora: { x: 640, dir: 1, poz: 'dur' }, anil: { x: 300, dir: 1 } },
        adim: [
          ['anlat', 'Grange Bar, aynı gece. Sahnede Remi, önünde üç kişi. İkisi barmen.'],
          { bekle: 120 },
          { git: { anil: 500 }, v: 3.4 }, { yon: { bora: -1 } },
          ['bora', 'Geç kal... LAN! Saçın?!', 'saskin'],
          ['anil', 'Bilmiyorum abi! Kafama o losyon döküldü ya, gece yandı yandı... Sabah bir kalktım, yastık temiz. Ayna dolu.', 'laugh'],
          ['anil', 'Yarım saat banyoda ağladım. Annemi aradım, “oğlum bir şey mi oldu” dedi. “Yok anne, saçım çıktı” dedim.', 'uzgun'],
          ['bora', 'Gel lan buraya. Yakışmış.', 'smile'],
          { yon: { bora: 1 }, muzik: 'cont', yap(S) { S.o.remi.cal = 0; S.o.remi.poz('dur'); S.o.remi.a.mid = strapGuitar; S.o.remi.tick = function () { this.a.mid = strapGuitar; Show.prototype.tick.call(this); }; } },
          ['bora', 'Remi, Modsan’daki depoda provan vardı senin. Arka kapı hâlâ açık mı?', 'flat'],
          ['remi', 'Kimin tarafındasınız, sormuyorum. Kapı açık. Kilidi bozuk, itince gıcırdıyor. Si bemol.', 'flat'],
          ['bora', 'Sen de gelsene. Kız kaçırdılar, Remi.', 'uzgun'],
          ['remi', 'Ben kimseye karışmam. Karıştığım son sefer bir kardeşimi kaybettim. ...Gıcırdarsa kapıyı yukarı kaldırın.', 'flat'],
          { kart: 'Modsan, sabaha karşı', yap(S) { S.S = mkStage('modsan', IDS); S.kam = 200; S.kamH = 420; S.o = {}; S.gir({ anil: { x: 420, dir: 1 }, bora: { x: 280, dir: 1 }, cemo: { x: 1120, dir: -1, poz: 'dur' }, sarp: { x: 1290, dir: -1, poz: 'kollar' } }); Audio2.music('modsan'); } },
          { git: { anil: 780, bora: 620 }, v: 3.8 },
          ['cemo', 'Yine mi sen? ...Bir dakika. O saç ne? O BENİM LOSYONUM MU?', 'saskin'],
          ['anil', 'Etiketi yokmuş. Bende artık.', 'smirk'],
          ['bora', 'Sarp sen niye buradasın? Uğur sana kız kardeşini sormuştu.', 'flat'],
          ['sarp', '...Baron salonun kirasını üç aydır ödüyor. Kolay mı sanıyorsun lan?', 'uzgun'],
          ['bora', 'Kolay demedim. Çekil dedim.', 'fight'],
          { poz: { anil: null, bora: null, cemo: null, sarp: null }, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['anil', 'bora'], onlar: ['cemo', 'sarp'], harita: 'modsan' },
      son: {
        harita: 'modsan', kam: 420, muzik: 'cont', kadro: { anil: { x: 760, dir: 1, poz: 'dur' }, bora: { x: 600, dir: 1, poz: 'dur' }, cemo: { x: 1000, dir: -1, poz: 'diz' }, sarp: { x: 1190, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 30 },
          ['anil', 'Ece! ECE! ...Yok. Sandalye var, ip var. Kazağından iplik kalmış.', 'uzgun'],
          ['sarp', 'Bir saat önce aldılar. Bağlarken ellerim titredi. İpi gevşek bıraktım ama... kaçamadı.', 'uzgun'],
          ['bora', 'Nereye götürdüler?', 'fight'],
          ['sarp', 'Baron bilir. Bu gece Çamsan’ın otoparkında. Tek başına durur orada, kimse yanaşamaz çünkü.', 'hurt'],
          { poz: { sarp: 'dur' } },
          ['sarp', 'Alın salonun anahtarını, Baron’a verin. Kirası batsın. Kardeşimin yüzüne bakamıyorum üç gündür.', 'uzgun'],
          ['bora', 'Bunu İlker Abi’ye söylemeyelim, tek başına gider.', 'flat'],
          { yon: { anil: -1 } },
          ['anil', '...Söyledim bile. Çoktan yola çıktı.', 'hurt'],
        ],
      },
    },
    /* ---------------- 8 ---------------- */
    {
      ad: 'OTOPARK', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], d: 'İlker Abi kimseyi beklemedi. Baron da bekletmeyi sevmez.',
      on: {
        harita: 'camsan_gece', kam: 260, muzik: 'cont', kadro: { baron: { x: 1130, dir: -1, poz: 'dur' }, ilker: { x: 260, dir: 1 } },
        adim: [
          { bekle: 50 },
          { git: { ilker: 780 }, v: 2.8, kam: 380 },
          ['baron', 'Otopark kapalı. Saatlik ücret işliyor ama.', 'smirk'],
          ['ilker', 'Kız nerede?', 'flat'],
          ['baron', 'Hangi kız? Bende çok emanet var. Araba, tapu, senet... bir tane de kız.', 'smirk'],
          ['ilker', 'İnsan emanet olmaz lan.', 'fight'],
          ['baron', 'Berko’nun bana iki yüz bin borcu var. Bir kadın ödüyor onun yerine. Sebebini sormadım, para temiz.', 'flat'],
          ['ilker', 'Bak. Ben elli iki yaşındayım. Karım gittiğinde “dur” diyemedim. On bir sene oldu, hâlâ o kapıya bakıyorum.', 'uzgun'],
          ['ilker', 'O çocuk da şimdi bir kapıya bakıyor. Ben sağken onun kapısı kapanmayacak.', 'flat'],
          ['baron', 'Duygulandım. Bitti mi?', 'laugh'],
          { poz: { baron: 'tehdit' } },
          ['ilker', 'Bitti. Siktir git önümden.', 'fight'],
          { poz: { baron: null, ilker: null }, titre: 14, ses: 'gong' }, { bekle: 40 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', kaybet: 1, lvl: .85, carp: [.5, 1.35], muzik: 'modsan' },
    },
    /* ---------------- 9 ---------------- */
    {
      ad: 'CÜRÜM', yer: 'Çamsan Park AVM, gece', kim: ['ilker'], pal: KIZIL, d: 'İlker Abi yerde yatıyor. Kapalı kafenin önünden biri kalkıyor.',
      on: {
        harita: 'camsan_gece', kam: 330, muzik: 'cont', kadro: { ilker: { x: 860, dir: 1, poz: 'yat' }, baron: { x: 1180, dir: -1, poz: 'dur' } },
        on(c, S) { const k = S.v.kizil; if (!k) return; const o = S.o.ilker; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.x, FLOOR - 190, 330 + Math.sin(S.t * .3) * 24, '#ff2a1a', .36 * k); c.restore(); },
        adim: [
          { bekle: 60 },
          ['baron', 'Evine git ihtiyar. Bu saatten sonra kahraman çıkmaz senden.', 'smirk'],
          ['ilker', '...Nefesim... yetmiyor.', 'ko'],
          { yon: { baron: 1 } },
          ['anlat', 'Kapalı kafenin önünde biri oturuyordu. Ne zamandır oradaydı, kimse bilmiyor.'],
          { gir: { bigo: { x: 240, dir: 1 } }, tut: { bigo: pastaEl }, kam: 230 }, { git: { bigo: 625 }, v: 2 },
          ['bigo', 'Pastam bitmek üzereydi, bir gürültü koptu cürüm.', 'flat'],
          { yon: { baron: -1 } },
          ['baron', 'Sen kimsin be? Kapalı burası.', 'saskin'],
          ['bigo', 'Seninle işim yok, sen azıcık bekle cürüm.', 'flat'],
          { poz: { ilker: 'diz' }, tut: { bigo: null }, bekle: 50 },
          ['ilker', 'Kalkamıyorum birader. Dizim gitti. Ben... yaşlanmışım.', 'uzgun'],
          ['bigo', 'Yaşlanmadın, yalnız geldin cürüm.', 'flat'],
          ['bigo', 'Ben de bir kapıya baktım senelerce. Kimse gelmedi, ben kalktım gittim cürüm.', 'uzgun'],
          { poz: { bigo: 'uzat' }, tut: { bigo: zazaEl }, yon: { ilker: -1 }, bekle: 40 },
          ['bigo', 'Al bunu, derin çek, acele etme cürüm.', 'smirk'],
          ['ilker', 'Bu ne?', 'saskin'],
          ['bigo', 'Zaza. Memleketten geldi, soran olursa ben vermedim cürüm.', 'smirk'],
          { tut: { bigo: null, ilker: zazaAgiz }, poz: { bigo: 'kollar' }, ses: 'charge', bekle: 60 },
          ['ilker', '...Hassiktir.', 'saskin'],
          { muzik: 'modsan', yap(S) { const V = S.v; V.n = (V.n || 0) + 1; V.kizil = Math.min(1, V.n / 60); S.sars = 4; if (V.n % 7 === 0) FX.add({ k: 'puff', x: S.o.ilker.x + rnd(-20, 40), y: FLOOR - 240 + rnd(-30, 30), vx: rnd(-1, 1), vy: rnd(-1.6, -.4), r: rnd(16, 34), col: pick(['#b8d8a0', '#e6f0d8', '#8ab87a']), life: 60 });
            if (V.n === 60) { const x = S.o.ilker.x; S.o.ilker = new Oyuncu('ilker', { x, dir: 1, poz: 'dur', pal: KIZIL }); S.o.ilker.tut(zazaAgiz); S.D.kizil = 1; Audio2.voice('ilker', 'growl'); FX.ring(x, FLOOR - 170, { col: '#ff3a1e', r1: 420, w: 24, life: 30 }); } return V.n > 120; } },
          ['ilker', 'Ağrı gitti. Dizim de gitti ama umurumda değil.', 'flat'],
          ['baron', 'Gözlerin... Ne içirdin lan bu adama?', 'saskin'],
          ['bigo', 'Duman, cürüm.', 'smirk'],
          ['ilker', 'Kız nerede dedim sana. Bu sefer cevap vereceksin.', 'fight'],
          { git: { bigo: 180 }, v: 3, yan: 1 }, { poz: { baron: null, ilker: null }, ses: 'gong', titre: 16 }, { bekle: 50 },
        ],
      },
      mac: { biz: ['ilker'], onlar: ['baron'], harita: 'camsan_gece', pal: KIZIL, guc: 1.18, muzik: 'title' },     // Baron burada normal gücünde
      son: {
        harita: 'camsan_gece', kam: 330, muzik: 'cont', kadro: { ilker: { x: 860, dir: 1, poz: 'dur' }, baron: { x: 1120, dir: -1, poz: 'diz' } },
        adim: [
          { bekle: 40 },
          ['baron', 'Belgin... Belgin’de kız! Bırak kolumu lan!', 'hurt'],
          ['ilker', 'Belgin kim?', 'fight'],
          ['baron', 'Mor saçlı kadın. Dernek başkanı, televizyona çıkıyor hani. Berko ona “bu kızı sevgilisi dövüyor, sakla” demiş.', 'hurt'],
          ['ilker', 'Sezer mi dövüyormuş? Sezer sineği kovalarken özür diliyor lan.', 'saskin'],
          ['baron', 'Kadın inandı mı, işine mi geldi bilmem. Yarın gece canlı yayını var. Kızı çıkaracak ekrana.', 'uzgun'],
          { gir: { deniz: { x: 380, dir: 1 } } }, { git: { deniz: 640 }, v: 5 },
          ['deniz', 'Pardon, burada fişsiz çıkış oluyor mu? Arabam yok da, merak ettim. Bir kere asansörde bir amcayla nişanlandım.', 'smile'],
          { yon: { ilker: -1 } },
          ['ilker', '...Ben mi fazla çektim?', 'saskin'],
          ['deniz', 'Bir kat sürdü. En dürüst ilişkimdi. Gözleriniz çok kırmızı bu arada, alerji mi? Papatya iyi gelir!', 'laugh'],
          denizGit(150, 5), { bekle: 50 },
          ['ilker', 'Bora’yı arayayım. O kadını tanıyordu galiba.', 'flat'],
        ],
      },
    },
    /* ---------------- 10 ---------------- */
    {
      ad: 'MOR BAŞKAN', yer: 'Üsküdar, Salacak', kim: ['bora'], d: 'Belgin’in ses sistemini Bora kurmuştu. Onu dinler sanıyor.',
      on: {
        harita: 'uskudar', kam: 420, muzik: 'cont', kadro: { belgin: { x: 1230, dir: -1, poz: 'kollar' }, ece: { x: 1430, dir: -1, poz: 'dur' }, berko: { x: 1580, dir: -1, poz: 'kollar' }, bora: { x: 460, dir: 1 } },
        adim: [
          { bekle: 40 },
          ['anlat', 'Perşembe, gün batımı. Yayına dört saat.'],
          { git: { bora: 940 }, v: 3.4, kam: 480 },
          ['ece', 'Bora! Sezer nasıl? Kaşı nasıl?', 'uzgun'],
          ['bora', 'Dikiş attılar. Seni sayıklıyor. Ceketine sarılıp uyuyor salak, tek kollu.', 'smile'],
          ['belgin', 'Bora’cığım. Hoparlörler için mi geldin? Bas biraz boğuk.', 'smirk'],
          ['bora', 'Belgin Abla, kızı almaya geldim. Berko sana yalan söyledi. Sezer kimseye el kaldırmaz.', 'flat'],
          ['belgin', 'Hepsi öyle der. Ben yirmi senedir bu işin içindeyim, kaç kadın morgdan çıkardım biliyor musun sen?', 'fight'],
          ['bora', 'Biliyorum abla. O yüzden kurdum o sistemi sana, bedava. Haklı olduğun için.', 'uzgun'],
          { yon: { belgin: 1 } },
          ['ece', 'Belgin Hanım, dün geceden beri söylüyorum. Beni kaçıran şu arkamdaki herif. Sezer değil.', 'shout'],
          ['belgin', 'Şoktasın canım. Mağdur, failini korur. Ben senin yerine konuşacağım.', 'flat'],
          ['ece', 'Ben konuşabiliyorum. Dinlemiyorsun!', 'shout'],
          { yon: { belgin: -1 } },
          ['belgin', '...Bu sabah öğrendim zaten. Berko çözüldü, ağladı.', 'uzgun'],
          ['bora', 'Ne? Biliyor musun yani? Abla biliyorsan niye bırakmıyorsun kızı?!', 'saskin'],
          ['belgin', 'Yüz bin kişi izleyecek! Afişi basıldı, sponsoru bağlandı! Bir yalan yüzünden bin kadının parasını mı yakayım?', 'shout'],
          ['ece', 'O bin kadından biri de benim.', 'uzgun'],
          { bekle: 50 },
          ['bora', 'Çekil önünden abla. Ne olur.', 'uzgun'],
          { poz: { belgin: 'tehdit' } },
          ['belgin', 'Ben bu yolda copa çekilmedim, tomaya çekilmedim. Sana mı çekileceğim? Gel hadi.', 'grit'],
          { poz: { bora: null, belgin: null }, ses: 'gong', titre: 14 }, { bekle: 40 },
        ],
      },
      mac: { biz: ['bora'], onlar: ['belgin'], harita: 'uskudar', kaybet: 1, lvl: .85, carp: [.5, 1.3], muzik: 'modsan' },
    },
    /* ---------------- 11 ---------------- */
    {
      ad: 'DISTORTION', yer: 'Kız Kulesi, fırtına', kim: ['bora'], pal: METAL, d: 'Bora yerde. Ama bu sefer yalnız değil.',
      on: {
        harita: 'uskudar', kam: 330, muzik: 'cont', kadro: { bora: { x: 900, dir: 1, poz: 'yat' }, belgin: { x: 1180, dir: -1, poz: 'dur' }, ece: { x: 1340, dir: -1, poz: 'eller' }, berko: { x: 1470, dir: -1, poz: 'kollar' } },
        on(c, S) { const k = S.v.oz; if (!k) return; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, S.o.bora.x, FLOOR - 190, 340 + Math.sin(S.t * .4) * 40, '#ff1a3a', .42 * k); c.restore(); if (S.v.boz > 0) { bozul(c, S.v.boz, S.t); } },
        adim: [
          { bekle: 60 },
          ['belgin', 'Kalkma Bora. Seni severim, kalkma. Yayını kuleden yapıyoruz, tekne bekliyor.', 'uzgun'],
          ['ece', 'Bora! Bora, bir şey söyle!', 'shout'],
          { git: { belgin: 1960, berko: 2000, ece: 1980 }, v: 4.4 }, { cik: ['belgin', 'berko', 'ece'], bekle: 60 },
          ['bora', 'Yapamadım. Her şeyi hesapladım, bunu hesaplayamadım.', 'ko'],
          { kam: 120, gir: { omar: { x: -60, dir: 1 }, ilker: { x: -190, dir: 1 }, anil: { x: -320, dir: 1 }, bigo: { x: -450, dir: 1 }, remi: { x: -580, dir: 1 }, sezer: { x: 1560, dir: -1, pal: YIRTIK }, mete: { x: 1700, dir: -1 }, ugur: { x: 1840, dir: -1 } } }, { git: { omar: 760, ilker: 620, anil: 490, bigo: 350, remi: 210, sezer: 1050, mete: 1190, ugur: 1320 }, v: 9 },
          { poz: { bora: 'diz' }, bekle: 30 },
          ['omar', 'Kalk lan. Sen benim düğünümde dört saat sahnede kaldın, amfi yandı, yine inmedin. Şimdi mi ineceksin?', 'uzgun'],
          ['bora', 'Omar, kadın duvar gibi. Vurdukça ben kırıldım.', 'hurt'],
          ['anil', 'Ben bir ay evden çıkmadım abi. Kapıma gelip iki saat hiç konuşmadan oturan sendin. Konuşma şimdi, kalk yeter.', 'uzgun'],
          ['ilker', 'Ben de tek gittim, yere yapıştım. Yalnız dövüşen kaybediyor oğlum, bu yaşta öğrendim. Yalnız değilsin.', 'flat'],
          ['bigo', 'İnsan düşünce küçülmez, kalkmayınca küçülür cürüm.', 'flat'],
          ['sezer', 'Ben bir kere yenildim, kızı aldılar. Sen ikinciye izin verme Bora. Yalvarırım.', 'uzgun'],
          ['anlat', 'Remi en arkada duruyordu. Taraf tutmayan adam ilk kez bir adım öne çıktı.'],
          { git: { remi: 420, bigo: 290 }, v: 2.6 },
          ['remi', 'Ben taraf tutmam. Ama yarım kalan şarkıya dayanamam.', 'flat'],
          { poz: { remi: 'uzat' }, tut: { remi: pedal }, yon: { bora: -1 }, bekle: 30 },
          ['remi', 'Kardeşimin pedalı bu. Tek düğmesi var. Yıllardır basmadım. Al, sen bas.', 'uzgun'],
          ['bora', '...Temiz ton buraya kadarmış.', 'flat'],
          { tut: { remi: null }, poz: { remi: 'dur' }, muzik: 'kule', yap(S) {
            const V = S.v; V.n = (V.n || 0) + 1; V.oz = Math.min(1, V.n / 50); V.boz = V.n < 50 ? V.n / 90 : Math.max(.12, 1.4 - V.n / 90); S.sars = 6; if (V.n % 12 === 1) Audio2.sfx('distL');
            if (V.n === 50) { const x = S.o.bora.x; S.o.bora = new Oyuncu('bora', { x, dir: 1, poz: 'dur', pal: METAL }); Audio2.sfx('distH'); Audio2.sfx('powerchord'); Audio2.voice('bora', 'growl'); FX.ring(x, FLOOR - 180, { col: '#ff1a3a', r1: 640, w: 34, life: 36 }); FX.word(x, FLOOR - 420, 'KRAAAANG!', { size: 90, life: 60 }); }
            return V.n > 130; } },
          ['bora', 'HAZIRLAYIN TEKNEYİ.', 'shout'],
          ['ugur', 'Hassiktir.', 'saskin'],
          { kart: 'Kız Kulesi, gece yarısı', yap(S) { S.S = mkStage('kule', IDS); S.v = { oz: 1, boz: 0 }; S.kam = 200; S.kamH = 420; S.o = {}; S.gir({ bora: { x: 380, dir: 1, pal: METAL }, belgin: { x: 1130, dir: -1, poz: 'dur' }, ece: { x: 1330, dir: -1, poz: 'eller' }, berko: { x: 1470, dir: -1, poz: 'kollar' } }); } },
          { git: { bora: 830 }, v: 2.6 },
          ['belgin', 'Bora? Yüzüne ne yaptın sen? Yayına üç dakika var, çekil!', 'saskin'],
          ['bora', 'O hoparlörleri ben kurdum abla. Kablonun öbür ucu bende.', 'fight'],
          ['belgin', 'Bin kadın için diyorum sana! Bin!', 'shout'],
          ['bora', 'Önce karşındaki bir taneyi dinleyecektin.', 'fight'],
          { poz: { bora: null, belgin: null }, ses: 'distH', titre: 20 }, { bekle: 46 },
        ],
      },
      mac: { biz: ['bora'], onlar: ['belgin'], harita: 'kule', pal: METAL, guc: 1.22, muzik: 'kule' },
      son: {
        harita: 'kule', kam: 330, muzik: 'cont', kadro: { bora: { x: 820, dir: 1, poz: 'dur', pal: METAL }, belgin: { x: 1080, dir: -1, poz: 'diz' }, ece: { x: 1300, dir: -1, poz: 'dur' }, berko: { x: 1450, dir: -1, poz: 'dur' } },
        arka(c, S) { if (S.v.gunduz) kafe.sandalye(c, 1000, FLOOR, 1); }, on(c, S) { if (S.v.gunduz) kafe.masa(c, 1110, FLOOR + 4, 1); },
        adim: [
          { bekle: 50 },
          ['belgin', 'Yayın... Yayın başladı mı?', 'hurt'],
          ['bora', 'Başladı. Mikrofon Ece’de.', 'flat'],
          { git: { ece: 1190 }, v: 2.4 },
          ['ece', 'Benim adım Ece. Beş gündür herkes benim yerime konuşuyor.', 'uzgun'],
          ['ece', 'Berko “benimsin” dedi. Belgin Hanım “mağdursun” dedi. Kimse “ne istiyorsun” demedi. Ben evime gitmek istiyorum.', 'uzgun'],
          { bekle: 60 },
          ['belgin', '...Yirmi sene önce bir kadın bana bunu demişti. O zaman dinlemiştim. Ne zaman bıraktım ben dinlemeyi?', 'uzgun'],
          ['ece', 'Yarın yine başlayabilirsin. Ama ben sana yardım etmem. En azından şimdi.', 'flat'],
          { yon: { berko: 1 }, git: { berko: 1540 }, v: 2, yan: 1 }, { bekle: 30 },
          ['ece', 'Berko! Kaçma. Bir şey söyleyeceğim.', 'fight'],
          { yon: { berko: -1, ece: 1 } },
          ['berko', 'Ece, ben seni sevdiğim için...', 'uzgun'],
          ['ece', 'Sevmek bu değil. Ben sana kızmıyorum bile artık. Unutacağım seni. En ağırı da bu, hayatın boyunca taşı.', 'flat'],
          ['bora', 'Sahil güvenlik iskelede. Yüz bin kişi izledi, haberin olsun.', 'smirk'],
          ['berko', 'Hassiktir...', 'ko'],
          { git: { berko: 1980 }, v: 3, yan: 1 }, { gir: { sezer: { x: 260, dir: 1, pal: YIRTIK } }, muzik: 'ending' }, { yon: { ece: -1 } }, { git: { sezer: 660 }, v: 6 },
          ['sezer', 'Ece.', 'uzgun'],
          { git: { bora: 520 }, v: 4, yan: 1 }, { git: { ece: 800, sezer: 730 }, v: 5 }, { yon: { sezer: 1, ece: -1 } }, { bekle: 80 },
          ['ece', 'Kaşına kaç dikiş attılar?', 'uzgun'],
          ['sezer', 'Yedi. Su almaya diye gittin... iki dakika demiştin.', 'uzgun'],
          ['ece', 'Biraz uzadı.', 'smile'],
          ['anlat', 'Fırtına dindi. İkisi de uzun süre bırakmadı.'],
          { kart: 'Üç hafta sonra', yap(S) { S.S = mkStage('camsan', IDS); S.S.crowd.l.length = 2; S.v.gunduz = 1; S.kam = S.kamH = 380; S.o = {}; S.gir({ ugur: { x: 440, dir: 1 }, mete: { x: 560, dir: 1 }, bora: { x: 690, dir: 1 }, anil: { x: 810, dir: 1 }, sezer: { x: 1008, dir: 1, poz: 'otur', pal: YIRTIK }, ece: { x: 1230, dir: -1 }, omar: { x: 1400, dir: -1 }, ilker: { x: 1540, dir: -1 } }); Audio2.music('ending'); } },
          { bekle: 30 },
          ['ece', 'Kapat gözünü. Aç dediğimde aç.', 'smile'],
          { bekle: 30, yap(S) { S.o.sezer = new Oyuncu('sezer', { x: 1008, dir: 1, poz: 'otur', pal: DERI }); } },
          ['sezer', '...Dikmişsin. Kolunu dikmişsin.', 'uzgun'],
          ['ece', 'Üç terzi “olmaz” dedi. Kendim yaptım. Biraz yamuk.', 'smile'],
          ['sezer', 'Babam olsa “böylesi daha güzel” derdi.', 'smile'],
          ['omar', 'Ağlamıyorum lan. Gözüme bir şey kaçtı.', 'uzgun'],
          ['anil', 'Hepimize kaçtı abi.', 'smile'],
          ['ilker', 'Şevko’nun minibüsü boyanmış, durak olmayan yerde duruyormuş artık. Hıdır da sosu bırakmış.', 'smile'],
          ['bora', 'Dürüm kaç lira olmuş?', 'flat'],
          ['ilker', 'Üç yüz altmış.', 'smirk'],
          ['bora', 'Hassiktir ya!', 'shout'],
          { gir: { deniz: { x: 1880, dir: -1 } }, kam: 600 }, { git: { deniz: 1690 }, v: 5 },
          ['deniz', 'Selam! Ay siz ne güzel arkadaş grubusunuz. Başınızdan hiç olay geçmemiş belli, yüzünüz çok dinlenmiş.', 'smile'],
          { bekle: 40 },
          ['mete', '...Yok. Sakin geçti bu ay.', 'smirk'],
          ['deniz', 'Benim başımdan neler geçti, bir oturayım anlatayım! Kedi buzdolabını açmayı öğrendi.', 'laugh'],
          { muzik: 'title', kam: 460, poz: { ugur: 'kazan', mete: 'kazan', bora: 'kazan', anil: 'kazan', omar: 'kazan', ilker: 'kazan' }, bekle: 130 },
          ['anlat', 'Remi o cumartesi yeni bir şarkı çaldı. Adını “İki Dakika” koymuş. Bigo en önde pasta yiyordu.'],
          { bekle: 40 },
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
    tick() {
      const M = this.M, m = BOLUMLER[this.i].mac, f = M.f[0]; super.tick(); if (M.dist > 0) M.dist--;
      if (m.yirt && !this.yir && f.hp < m.yirt[0]) {                      // 1. bölüm: Sezer'in deri ceketi yırtılır
        this.yir = 1; f.palIdx = m.yirt[1]; f.pal = f.ch.pals[f.palIdx]; FX.junk(f.x, f.y - f.H * .7, 18, ['#7a4526', '#9a6038', '#4a2814']); FX.word(f.x, f.y - f.H - 40, 'CIRT!', { size: 84, life: 56 }); Audio2.sfx('slap'); Audio2.sfx('hitX'); M.note(1, 'CEKET YIRTILDI!'); M.shake(10, 18);
      }
      if (f.pal.metal && M.phase === 'fight' && f.vx && this.t % 5 === 0 && (f.s === 'attack' || f.s === 'special')) ghostOf(f, '#ff1a3a');
    }
    paint(c) {
      super.paint(c); if (this.M.f[0].pal.metal && this.M.phase !== 'intro') { const v = Math.min(1, (this.M.dist || 0) / 26); if (Settings.shake) bozul(c, v, this.t); dalgaCiz(c, v, this.t); } if (this.takim && this.M.phase !== 'ko' && this.t > 170 && this.t < 560) { c.save(); c.globalAlpha = Math.min(1, (560 - this.t) / 30); hint(c, `${kl(0, 'tg')}: ${this.M.takim[0].map(f => f.ch.name).join(' ile ')} arasında geçiş yap. Bekleyen yavaşça toparlanır.`, 618); c.restore(); }
      if ((this.M.f[0].pal.kizil || this.M.f[0].pal.metal) && this.M.phase === 'fight') { const g = c.createRadialGradient(VW / 2, VH / 2, 340, VW / 2, VH / 2, 780); g.addColorStop(0, 'rgba(200,10,10,0)'); g.addColorStop(1, `rgba(200,10,10,${.26 + Math.sin(this.t * .08) * .08})`); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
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
      this.L = new List([...BOLUMLER.map((B, i) => ({ s: i <= n ? `${i + 1}. ${B.ad}` : `${i + 1}. KİLİTLİ`, B, off: () => i > n, f: () => Hikaye.basla(i) })), { s: 'GERİ', f: () => Game.go(() => new Menu()) }], { x: 90, y: 138, h: 44, w: 520, z: 30 });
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
