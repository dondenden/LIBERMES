import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const container = document.getElementById('app');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#000000');

const camera = new THREE.PerspectiveCamera(
  45, container.clientWidth / container.clientHeight, 0.1, 100
);
camera.position.set(0,1.5,0);
//camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({
    color: '#2f6b57'
  })
);
cube.position.y = 0.5;
scene.add(cube);

const updates = [];
updates.push(() => { cube.rotation.y += 0.01; });
updates.push(() => {
  hemiHelper.update();
  sunHelper.update();
});

renderer.setAnimationLoop(() => {
  updates.forEach(fun => fun());
  renderer.render(scene, camera);
});

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

const hemi = new THREE.HemisphereLight('#ffffff', '#b79c7e', 0.6);
scene.add(hemi);

const sun = new THREE.DirectionalLight('#fff3e0', 1.2);
sun.position.set(4,8,3);
scene.add(sun);

//将来削除予定
const hemiHelper = new THREE.HemisphereLightHelper(hemi, 1);
scene.add(hemiHelper);

// DirectionalLightのヘルパー
const sunHelper = new THREE.DirectionalLightHelper(sun, 1);
scene.add(sunHelper);

const controls = new OrbitControls(camera, renderer.domElement)
controls.target.set(0,1,0);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI
updates.push(() => controls.update());

scene.remove(cube);
const W = 16, H = 6, D = 12;
const T = 0.2;

function box(w, h, d, color, x, y, z){
  const Mesh = new THREE.Mesh(
    new THREE.BoxGeometry( w , h , d ),
    new THREE.MeshStandardMaterial({color})
  );
  Mesh.position.set(x,y,z);
  scene.add(Mesh);
}

const wallcolor = '#dfe2d8'
const floor = box(W, 0.1, D, '#b98a5e', 0, -0.05, 0);   // 上面が y=0 になる
const roof = box(W, 0.1, D, '#b98a5e', 0, H+0.05, 0)
const L_sideWall = box(T, H+0.2, D, wallcolor, -W/2 - T/2, H/2, 0);            // 左の壁
const R_sideWall = box(T, H+0.2, D, wallcolor, W/2 + T/2, H/2, 0);
const frontWall = box(W + (T*2), H+0.2, T, wallcolor, 0, H/2, D/2 + T/2);
const backWall = box(W + (T*2), H+0.2, T, wallcolor, 0, H/2, -D/2 - T/2);  // 奥の壁