import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js'


const scene = new THREE.Scene()
scene.background = new THREE.Color(0x87ceeb) // sky blue


const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)
camera.position.z = 6


const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)


const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(5, 5, 5)
scene.add(light)


const bird = new THREE.Group()


const bodyGeometry = new THREE.SphereGeometry(0.5, 16, 16)
const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xffaa00 })
const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
bird.add(body)

const wingGeometry = new THREE.BoxGeometry(1, 0.1, 0.3)
const wingMaterial = new THREE.MeshStandardMaterial({ color: 0xff8800 })
const leftWing = new THREE.Mesh(wingGeometry, wingMaterial)
leftWing.position.x = -0.75
bird.add(leftWing)

const rightWing = leftWing.clone()
rightWing.position.x = 0.75
bird.add(rightWing)


scene.add(bird)

let time = 0


function animate() {
  requestAnimationFrame(animate)

  time += 0.05

  leftWing.rotation.z = Math.sin(time) * 0.8
  rightWing.rotation.z = -Math.sin(time) * 0.8


  bird.position.x = Math.sin(time) * 3
  bird.position.y = Math.cos(time) * 1.5

  renderer.render(scene, camera)
}

animate()


window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
