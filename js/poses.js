'use strict';
/* GANİLER — pozlar ve ortak (temel) vuruşlar
   el koordinatları boyun köküne, ayak koordinatları zemine göredir. */

const P = {
  crouch: { py: 25, lean: 18, bend: 14, nhx: 9, nhy: 12, fhx: 24, fhy: 5, nfx: -19, nfy: 2.5, nfa: 30, ffx: 17 },
  squat: { py: 33, lean: 16, bend: 10, nhx: 0, nhy: 22, fhx: 14, fhy: 20, nfx: -14, ffx: 13, ex: 'grit' },
  jup: { py: 49, lean: 6, bend: 4, nhx: 7, nhy: 7, fhx: 22, fhy: -2, nfx: -8, nfy: 7, nfa: 38, ffx: 6, ffy: 17, ffa: 22 },
  jtuck: { py: 49, lean: 16, bend: 14, nhx: 11, nhy: 12, fhx: 22, fhy: 9, nfx: -3, nfy: 25, nfa: 32, ffx: 13, ffy: 31, ffa: 14 },
  jdown: { py: 48, lean: 8, bend: 4, nhx: 1, nhy: -2, fhx: 22, fhy: -6, nfx: -11, nfy: 9, nfa: 28, ffx: 9, ffy: 13, ffa: 14 },
  land: { py: 34, lean: 18, bend: 10, nhx: 6, nhy: 16, fhx: 22, fhy: 14, nfx: -16, ffx: 14 },

  // ayakta
  lpW: { lean: 4, tw: .25, nhx: 8, nhy: 10, fhx: 15, fhy: 6 },
  lpH: { lean: 13, tw: -.6, px: 2, nhx: 4, nhy: 10, fhx: 44, fhy: 0, nfa: 14, nfy: .8, ex: 'grit' },
  hpW: { lean: -3, tw: -.9, px: -3, nhx: -12, nhy: 4, fhx: 24, fhy: 4, ex: 'grit' },
  lpHb: { py: 40, lean: 24, bend: 8, tw: -.75, px: 6, nhx: 6, nhy: 10, fhx: 45, fhy: -13, nfx: -19, nfa: 24, nfy: 2, ffx: 18, ex: 'grit' },
  hpH: { lean: 20, tw: 1, px: 7, py: 43, nhx: 44, nhy: -1, fhx: 4, fhy: 14, nfx: -19, nfy: 3, nfa: 36, ffx: 18, ex: 'shout' },
  lkW: { lean: -2, nhx: 8, nhy: 10, fhx: 19, fhy: 6, ffx: 12, ffy: 20, ffa: 20, py: 46.5 },
  lkH: { lean: -9, px: -1, py: 46.5, nhx: 2, nhy: 12, fhx: 18, fhy: 8, ffx: 39, ffy: 22, ffa: -42, ex: 'grit' },
  hkW: { lean: 3, tw: -.3, nhx: 10, nhy: 6, fhx: 18, fhy: 4, nfx: 5, nfy: 26, nfa: 30, legFront: 1, ex: 'grit', py: 46.5 },
  hkH: { lean: -26, tw: .55, px: 3, py: 47, nhx: -16, nhy: 12, fhx: 6, fhy: 14, nfx: 42, nfy: 57, nfa: -78, ffx: 6, ffa: 0, legFront: 1, ex: 'shout' },
  // eğilerek
  clpW: { py: 25, lean: 14, bend: 12, tw: .2, nhx: 9, nhy: 12, fhx: 14, fhy: 8, nfx: -19, nfy: 2.5, nfa: 30, ffx: 17 },
  clpH: { py: 25, lean: 20, bend: 12, tw: -.55, nhx: 6, nhy: 12, fhx: 43, fhy: 6, nfx: -19, nfy: 2.5, nfa: 30, ffx: 17, ex: 'grit' },
  chpW: { py: 22, lean: 24, bend: 14, tw: -.7, nhx: -4, nhy: 28, fhx: 22, fhy: 6, nfx: -18, nfy: 2, nfa: 24, ffx: 16, ex: 'grit' },
  chpH: { py: 44, lean: 2, bend: -4, tw: .95, head: -14, nhx: 12, nhy: -34, fhx: 8, fhy: 14, nfx: -15, nfy: 2, nfa: 26, ffx: 13, ex: 'shout', armFront: 0 },
  clkW: { py: 24, lean: 8, bend: 10, nhx: 8, nhy: 12, fhx: 20, fhy: 8, nfx: -17, nfy: 2.5, nfa: 30, ffx: 12, ffy: 5 },
  clkH: { py: 24, lean: -4, bend: 8, nhx: 2, nhy: 14, fhx: 18, fhy: 12, nfx: -15, nfy: 2.5, nfa: 30, ffx: 43, ffy: .5, ffa: -14, ex: 'grit' },
  chkW: { py: 22, lean: 18, bend: 12, tw: -.4, nhx: 10, nhy: 16, fhx: 20, fhy: 14, nfx: -10, nfy: 5, nfa: 20, ffx: 10, ex: 'grit' },
  chkH: { py: 20, lean: -22, bend: 6, tw: .5, px: 2, nhx: -18, nhy: 14, fhx: 10, fhy: 16, nfx: 47, nfy: .2, nfa: -10, ffx: 9, legFront: 1, ex: 'shout' },
  // havada
  jlpH: { py: 49, lean: 20, tw: -.5, nhx: 6, nhy: 8, fhx: 34, fhy: 20, nfx: -8, nfy: 20, nfa: 34, ffx: 6, ffy: 24, ffa: 24, ex: 'grit' },
  jhpW: { py: 49, lean: -6, tw: -.9, nhx: -10, nhy: -16, fhx: 20, fhy: 0, nfx: -6, nfy: 20, nfa: 34, ffx: 8, ffy: 22, ffa: 20, ex: 'grit' },
  jhpH: { py: 49, lean: 32, tw: .95, nhx: 36, nhy: 18, fhx: 6, fhy: 14, nfx: -14, nfy: 22, nfa: 40, ffx: 2, ffy: 26, ffa: 30, ex: 'shout' },
  jlkH: { py: 50, lean: -4, nhx: 4, nhy: 8, fhx: 18, fhy: 4, nfx: -6, nfy: 26, nfa: 30, ffx: 30, ffy: 14, ffa: 10, ex: 'grit' },
  jhkW: { py: 50, lean: 8, nhx: 8, nhy: 6, fhx: 20, fhy: 2, nfx: 2, nfy: 34, nfa: 30, ffx: 6, ffy: 24, ffa: 20, legFront: 1, ex: 'grit' },
  jhkH: { py: 50, lean: -16, tw: .4, nhx: -12, nhy: 10, fhx: 12, fhy: 10, nfx: 42, nfy: 26, nfa: -24, ffx: 0, ffy: 26, ffa: 34, legFront: 1, ex: 'shout' },

  // savunma ve darbe
  block: { py: 43, lean: -7, bend: 8, tw: -.15, head: 8, nhx: 15, nhy: -7, fhx: 21, fhy: -3, nfx: -18, ffx: 13, armFront: 1, ex: 'grit' },
  cblock: { py: 24, lean: 8, bend: 14, head: 10, nhx: 15, nhy: -5, fhx: 21, fhy: 0, nfx: -19, nfy: 2.5, nfa: 30, ffx: 16, armFront: 1, ex: 'grit' },
  hitH: { py: 44, px: -4, lean: -20, bend: -12, tw: -.3, head: -32, nhx: -2, nhy: 20, fhx: 14, fhy: 17, nfx: -20, ffx: 12, ex: 'hurt', nt: 'open', ft: 'open' },
  hitL: { py: 41, px: -6, lean: 36, bend: 26, tw: .1, head: 24, nhx: 9, nhy: 21, fhx: 14, fhy: 22, nfx: -20, ffx: 12, ex: 'hurt' },
  hitC: { py: 23, px: -3, lean: -6, bend: -4, head: -20, nhx: 2, nhy: 18, fhx: 18, fhy: 14, nfx: -20, nfy: 2, nfa: 24, ffx: 14, ex: 'hurt', nt: 'open', ft: 'open' },
  fly: { py: 46, rot: -58, lean: -14, bend: -14, head: -16, nhx: 14, nhy: -14, fhx: 24, fhy: -8, nfx: 14, nfy: 12, nfa: -10, ffx: 24, ffy: 20, ffa: -18, ex: 'ko', nt: 'open', ft: 'open' },
  fall: { py: 30, rot: -84, lean: -8, bend: -8, head: -10, nhx: 6, nhy: -24, fhx: 16, fhy: -22, nfx: 8, nfy: -12, nfa: 0, ffx: 16, ffy: -2, ffa: -10, ex: 'ko', nt: 'open', ft: 'open' },
  lie: { py: 11, rot: -90, lean: 0, bend: 0, head: 0, nhx: -9, nhy: 33, fhx: 10, fhy: 24, nfx: -4, nfy: -39, nfa: 24, ffx: 7, ffy: -30, ffa: 0, ex: 'ko', nt: 'open', ft: 'open' },
  kneel: { py: 23, lean: 34, bend: 18, head: 6, nhx: 12, nhy: 26, fhx: 20, fhy: 22, nfx: -20, nfy: 2.5, nfa: 30, ffx: 14, ex: 'grit' },
  // fırlatma
  grab: { py: 43, lean: 12, tw: .3, nhx: 33, nhy: 6, fhx: 35, fhy: 0, nt: 'grab', ft: 'grab', ex: 'grit' },
  heave: { py: 40, lean: -14, tw: -.5, nhx: 6, nhy: -26, fhx: 16, fhy: -28, nt: 'grab', ft: 'grab', ex: 'shout', nfx: -20, ffx: 17 },
  toss: { py: 39, lean: 34, tw: .8, nhx: 34, nhy: 16, fhx: 32, fhy: 10, nt: 'open', ft: 'open', ex: 'shout', nfx: -20, ffx: 19 },
  tossB: { py: 40, lean: -30, tw: -1, nhx: -30, nhy: -10, fhx: -20, fhy: -18, nt: 'open', ft: 'open', ex: 'shout', nfx: -18, ffx: 18 },
  // genel duruşlar
  palmsW: { py: 41, lean: 0, tw: -.75, nhx: -9, nhy: 20, fhx: 0, fhy: 22, nt: 'open', ft: 'open', ex: 'grit', nfx: -19, ffx: 17 },
  palmsH: { py: 41, px: 4, lean: 17, tw: .45, nhx: 37, nhy: 3, fhx: 39, fhy: -4, nt: 'palm', ft: 'palm', ex: 'shout', nfx: -21, nfy: 1, nfa: 14, ffx: 19 },
  stand: { py: 49, lean: 0, bend: 0, nhx: -6, nhy: 30, fhx: 12, fhy: 29, nfx: -8, ffx: 8 },
  lose: { py: 46, lean: 14, bend: 18, head: 26, nhx: 2, nhy: 31, fhx: 14, fhy: 30, nfx: -10, ffx: 8, ex: 'ko', nt: 'open', ft: 'open' },
  belly: { py: 43, lean: 20, bend: 22, head: 6, nhx: 9, nhy: 21, fhx: 15, fhy: 20, nfx: -14, ffx: 12, ex: 'laugh', nt: 'open', ft: 'open' },
};

/* su: hazırlık, ac: isabet, rc: toparlanma (kare). lvl: m orta, l alçak, h tepeden */
const NORMALS = {
  s_lp: { su: 4, ac: 3, rc: 8, dmg: 38, st: 14, bs: 10, kb: 5.4, limb: 'fh', w: 'lpW', h: 'lpH', light: 1, cancel: 1 },
  s_hp: { su: 7, ac: 4, rc: 17, dmg: 92, st: 20, bs: 15, kb: 8.6, limb: 'nh', w: 'hpW', h: 'hpH', cancel: 1 },
  s_lk: { su: 5, ac: 4, rc: 10, dmg: 44, st: 14, bs: 10, kb: 6, limb: 'ff', w: 'lkW', h: 'lkH', light: 1, cancel: 1, kick: 1 },
  s_hk: { su: 9, ac: 4, rc: 20, dmg: 104, st: 21, bs: 16, kb: 10, limb: 'nf', w: 'hkW', h: 'hkH', kick: 1 },
  c_lp: { su: 4, ac: 3, rc: 8, dmg: 34, st: 13, bs: 10, kb: 5, limb: 'fh', w: 'clpW', h: 'clpH', light: 1, cancel: 1, cr: 1 },
  c_hp: { su: 6, ac: 6, rc: 21, dmg: 94, st: 20, bs: 15, kb: 7, limb: 'nh', w: 'chpW', h: 'chpH', cr: 1, cancel: 1, aa: 1 },
  c_lk: { su: 5, ac: 3, rc: 10, dmg: 34, st: 13, bs: 10, kb: 5, limb: 'ff', w: 'clkW', h: 'clkH', light: 1, cancel: 1, cr: 1, lvl: 'l', kick: 1 },
  c_hk: { su: 8, ac: 4, rc: 23, dmg: 88, st: 22, bs: 16, kb: 7, limb: 'nf', w: 'chkW', h: 'chkH', cr: 1, lvl: 'l', kd: 1, kick: 1 },
  j_lp: { su: 4, ac: 16, rc: 30, dmg: 46, st: 14, bs: 10, kb: 5, limb: 'fh', w: 'jhpW', h: 'jlpH', air: 1, lvl: 'h' },
  j_hp: { su: 6, ac: 9, rc: 30, dmg: 90, st: 21, bs: 15, kb: 6, limb: 'nh', w: 'jhpW', h: 'jhpH', air: 1, lvl: 'h' },
  j_lk: { su: 4, ac: 18, rc: 30, dmg: 48, st: 14, bs: 10, kb: 5, limb: 'ff', w: 'jhkW', h: 'jlkH', air: 1, lvl: 'h', kick: 1 },
  j_hk: { su: 7, ac: 9, rc: 30, dmg: 98, st: 21, bs: 15, kb: 7, limb: 'nf', w: 'jhkW', h: 'jhkH', air: 1, lvl: 'h', kick: 1 },
};
