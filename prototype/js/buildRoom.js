// buildRoom.js
// 配置データ(JSON)から Three.js の部屋とボックスを組み立てる。
// 当たり判定用の情報(colliders)も一緒に返す。

import * as THREE from 'three';

export function buildRoom(scene, layout) {
  const { width, depth } = layout.room;
  const colliders = [];

  // 床
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({ color: 0xe8dcc8 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // 1m ごとの目盛り(システム1のマップと対応させるため)
  const divisions = Math.max(width, depth);
  const grid = new THREE.GridHelper(divisions, divisions, 0xb8a990, 0xd8ccb8);
  grid.position.y = 0.002;
  scene.add(grid);

  // 壁(内側の面が部屋の端にくるように配置)
  const wallH = 3;
  const t = 0.2;
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5efe6 });
  const walls = [
    // [幅, 高さ, 奥行, x, z]
    [width + t * 2, wallH, t, 0, -depth / 2 - t / 2], // 奥
    [width + t * 2, wallH, t, 0, depth / 2 + t / 2],  // 手前
    [t, wallH, depth, -width / 2 - t / 2, 0],         // 左
    [t, wallH, depth, width / 2 + t / 2, 0]           // 右
  ];
  for (const [w, h, d, x, z] of walls) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    wall.position.set(x, h / 2, z);
    wall.receiveShadow = true;
    scene.add(wall);
  }

  // ボックス
  for (const item of layout.items) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(item.w, item.h, item.d),
      new THREE.MeshStandardMaterial({ color: item.color })
    );
    // 座標は「底面の中心」なので、高さの半分だけ持ち上げる
    mesh.position.set(item.x, item.y + item.h / 2, item.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.id = item.id;
    scene.add(mesh);

    colliders.push({
      minX: item.x - item.w / 2,
      maxX: item.x + item.w / 2,
      minZ: item.z - item.d / 2,
      maxZ: item.z + item.d / 2,
      minY: item.y,
      maxY: item.y + item.h
    });
  }

  return { colliders };
}
