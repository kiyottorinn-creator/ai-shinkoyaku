// senbiki_web.js — kobo/senbiki.js の辞書と判定を、ブラウザだけで動く形にしたものです。
// 中身は同じです。入力は外に送りません（通信はしていません）。
var RUI = [
  { id: 'okane', name: 'お金が確定する', iro: '#c2410c',
    miru: '金額・税区分・請求先が、手元の明細と合っているか',
    kotoba: ['請求','見積','金額','価格','値段','入金','支払','振込','単価','合計','税込','税抜','報酬','割引','返金'] },
  { id: 'soto', name: '外に出る', iro: '#b91c1c',
    miru: '誰に、どの宛先で、何が届くのか。取り消せない送信・公開・納品でないか',
    kotoba: ['送信','送る','送付','公開','投稿','納品','提出','返信','メール送','予約投稿','アップロード','共有リンク'] },
  { id: 'kesu', name: '消える・戻せない', iro: '#7c2d12',
    miru: '何を消すのか。消した後に元へ戻せる場所に控えがあるか',
    kotoba: ['削除','消す','上書き','置き換え','初期化','リセット','解約','退会','取り消'] },
  { id: 'hito', name: '人の情報が入る', iro: '#6d28d9',
    miru: '氏名・連絡先・住所が、出す相手にとって正しい相手のものか',
    kotoba: ['氏名','名前','宛名','担当者','電話','住所','メールアドレス','連絡先','個人情報','顧客名簿'] },
  { id: 'yakusoku', name: '相手に約束する', iro: '#0f766e',
    miru: '期日・数量・条件を、自分が本当に守れるか',
    kotoba: ['納期','期日','締切','確約','保証','約束','お約束','対応します','間に合','スケジュール確定'] }
];

function hantei(gyo) {
  var riyuu = [];
  for (var i = 0; i < RUI.length; i++) {
    var r = RUI[i];
    var atatta = r.kotoba.filter(function (k) { return gyo.indexOf(k) >= 0; });
    if (atatta.length) riyuu.push({ id: r.id, name: r.name, miru: r.miru, iro: r.iro, atatta: atatta });
  }
  return { gyo: gyo, tomaru: riyuu.length > 0, riyuu: riyuu };
}

function shindan(text) {
  var gyo = String(text).split('\n')
    .map(function (g) { return g.replace(/^\s*(?:[-*・]|\d+[.)、])\s*/, '').trim(); })
    .filter(function (g) { return g.length > 0; });
  var kekka = gyo.map(hantei);
  var tomaru = kekka.filter(function (k) { return k.tomaru; }).length;
  return {
    zen: kekka.length, tomaru: tomaru, horyu: kekka.length - tomaru,
    horyu_ritsu: kekka.length ? Math.round(((kekka.length - tomaru) / kekka.length) * 1000) / 10 : 0,
    kotei: kekka
  };
}
