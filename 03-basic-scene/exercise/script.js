console.log(THREE);
// 场景
const scene = new THREE.Scene()
// 几何体
const geometry = new THREE.BoxGeometry(1, 1, 1)
// 材质
const material = new THREE.MeshBasicMaterial({ color: 'red' })
// 网格
const mesh = new THREE.Mesh(geometry, material)

scene.add(mesh)

const sizes = {
  width: 800,
  height: 600
}
// 常用的透视摄像机 fov 垂直视场角 aspect 宽高比
const camera = new THREE.PerspectiveCamera(75, sizes.width/sizes.height)
// WebGl默认坐标轴：x向右 y向上 z朝向自己
camera.position.z = 3
camera.position.x = 1
camera.position.y = 1

scene.add(camera)
// 画布
const canvas = document.querySelector('.webgl')
// 渲染器
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)

renderer.render(scene, camera)

