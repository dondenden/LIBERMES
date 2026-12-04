import * as THREE from "theree";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { code } from "three/src/nodes/code/CodeNode.js";
import { color } from "three/src/nodes/tsl/TSLCore.js";
const container = document.getElementById('app');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#fffacd');

const camera = new THREE.PerspectiveCamera(
  45, container.clientWidth / container.clientHeight, 0.1, 100
);
camera.position.set(7, 6, 9);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialas: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElemnt);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({
    color: '#2f6b57'
  })
);
cube.position.y = 0.5;
scene.add(cube);

const updates = [];
updates.push(() => { code.rotaion.y += 0.01; });

renderer.setAnimationLoop(() => {
  updates.forEach(fun => fun());
  renderer.render(scene, camera);
});

window.addEventListener('ressize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});