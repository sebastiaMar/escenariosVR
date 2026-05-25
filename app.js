import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.166/build/three.module.js';

console.log("THREE CARGADO BIEN");

// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// CÁMARA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// RENDERER
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById('scene-container')
  .appendChild(renderer.domElement);

// CUBO DE PRUEBA
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 })
);

scene.add(cube);

// ANIMACIÓN
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}

animate();