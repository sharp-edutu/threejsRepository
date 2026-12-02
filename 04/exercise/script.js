//import { a } from 'm'	      按需导入  命名导入（单个/多个）
//import * as THREE from 'three'	命名空间导入 把整个模块的所有导出挂到一个对象上
//import A from 'm'	拿默认导出

import * as THREE from 'three'

const canvas = document.querySelector('canvas.webgl')
console.log(canvas)
const scene = new THREE.Scene()

const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 'red', wireframe: true })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

const sizes = {
    width: 800,
    height: 600
}
const camera = new THREE.PerspectiveCamera(75, sizes.width/sizes.height)
camera.position.z = 3
scene.add(camera)

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)
