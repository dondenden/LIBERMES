import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const container = document.getElementById('app');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#fffacd');

const camera = new THREE.PerspectiveCamera(
  45, container.clientWidth / container.clientHeight, 0.1, 100
);
camera.position.set(7, 6, 9);
camera.lookAt(0, 1, 0);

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

const controls = new THREE.OrbitControls(camera, renderer.domElement)
controls.target.set(0,1,0);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI
updates.push(() => controls.update());