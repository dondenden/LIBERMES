// layout.js
// 配置データ(JSON)の形式と保存・読み込みを担当する共通モジュール。
// システム1(editor.html)とシステム2(world.html)の両方から使う。
// 将来サーバー保存に切り替えるときは、このファイルの中身だけ差し替えればよい。

export const STORAGE_KEY = 'libermes-layout';
export const LAYOUT_VERSION = 1;

/** 空の配置データを作る(部屋は 20m × 20m、原点は部屋の中央) */
export function createEmptyLayout() {
  return {
    version: LAYOUT_VERSION,
    room: { width: 20, depth: 20 },
    items: []
    // items の1要素:
    // { id, x, y, z, w, h, d, color }
    //   x, z : ボックス底面の中心座標(m)
    //   y    : 床からの高さ(m)。0 なら床に置かれる
    //   w,h,d: 幅・高さ・奥行(m)
  };
}

/** 保存済みの配置データを読み込む。無い・壊れている場合は空の部屋を返す */
export function loadLayout() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyLayout();
    const data = JSON.parse(raw);
    if (data.version !== LAYOUT_VERSION || !Array.isArray(data.items)) {
      console.warn('配置データの形式が違うため、空の部屋で開始します');
      return createEmptyLayout();
    }
    return data;
  } catch (e) {
    console.warn('配置データを読み込めませんでした', e);
    return createEmptyLayout();
  }
}

/** 配置データを保存する。成功したら true */
export function saveLayout(layout) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    return true;
  } catch (e) {
    console.error('配置データを保存できませんでした', e);
    return false;
  }
}

/** ボックスごとの一意なIDを作る */
export function newId() {
  return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
