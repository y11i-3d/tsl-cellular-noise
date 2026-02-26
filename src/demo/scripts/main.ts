import GUI from "lil-gui";
import { Mesh } from "three";
import {
  float,
  floor,
  Fn,
  pow,
  time,
  uniform,
  uv,
  vec2,
  vec3,
} from "three/tsl";
import {
  MeshBasicNodeMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  WebGPURenderer,
} from "three/webgpu";
import {
  cellularNoise2_2x2,
  cellularNoise2_2x2_2,
  cellularNoise2_3x3,
  cellularNoise2_3x3_2,
  cellularNoise3_2x2x2,
  cellularNoise3_2x2x2_2,
  cellularNoise3_3x3x3,
  cellularNoise3_3x3x3_2,
} from "../../tsl/index.js";

const canvas = document.querySelector("canvas")!;

const renderer = new WebGPURenderer({ canvas, antialias: true });
await renderer.init();

const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

const scene = new Scene();

const material = new MeshBasicNodeMaterial();

const p3Scale = uniform(float(3));
const p3Speed = uniform(vec3(0.2, 0.2, 0.4));

const p2Scale = uniform(float(3));
const p2Speed = uniform(vec2(0.2, 0.2));

const noiseType = { value: "3d" };
const quality = { value: "high" };
const distanceMode = { value: "F1" };

const make3dColorNode = () => {
  const isLow = quality.value === "low";
  const needsTwo = distanceMode.value !== "F1";
  return Fn(() => {
    const noiseScale = floor(pow(2, p3Scale));
    const pos = vec3(
      uv()
        .sub(0.5)
        .mul(noiseScale)
        .add(time.mul(p3Speed.xy.mul(vec2(-1, -1)))),
      time.mul(p3Speed.z),
    );
    if (needsTwo) {
      const noise = isLow ? cellularNoise3_2x2x2_2 : cellularNoise3_3x3x3_2;
      const n = noise(pos);
      if (distanceMode.value === "F2") return vec3(n.y);
      if (distanceMode.value === "F2 - F1") return vec3(n.y.sub(n.x));
      return vec3(n.x.mul(n.y));
    } else {
      const noise = isLow ? cellularNoise3_2x2x2 : cellularNoise3_3x3x3;
      return vec3(noise(pos));
    }
  })();
};
const make2dColorNode = () => {
  const isLow = quality.value === "low";
  const needsTwo = distanceMode.value !== "F1";
  return Fn(() => {
    const noiseScale = floor(pow(2, p2Scale));
    const pos = uv()
      .sub(0.5)
      .mul(noiseScale)
      .add(time.mul(p2Speed.mul(vec2(-1, -1))));
    if (needsTwo) {
      const noise = isLow ? cellularNoise2_2x2_2 : cellularNoise2_3x3_2;
      const n = noise(pos);
      if (distanceMode.value === "F2") return vec3(n.y);
      if (distanceMode.value === "F2 - F1") return vec3(n.y.sub(n.x));
      return vec3(n.x.mul(n.y));
    } else {
      const noise = isLow ? cellularNoise2_2x2 : cellularNoise2_3x3;
      return vec3(noise(pos));
    }
  })();
};

const updateMaterial = () => {
  material.colorNode =
    noiseType.value === "2d" ? make2dColorNode() : make3dColorNode();
  material.needsUpdate = true;
};

const gui = new GUI();

gui
  .add(noiseType, "value", ["3d", "2d"])
  .name("Noise Type")
  .onChange(updateMaterial);
gui
  .add(quality, "value", ["high", "low"])
  .name("Quality")
  .onChange(updateMaterial);
gui
  .add(distanceMode, "value", ["F1", "F2", "F2 - F1", "F1 * F2"])
  .name("Distance Mode")
  .onChange(updateMaterial);

const folder3D = gui.addFolder("Noise3D");
folder3D.add(p3Scale, "value", 0, 5, 0.5).name("Scale");
folder3D.add(p3Speed.value, "x", -1, 1, 0.1).name("Speed X");
folder3D.add(p3Speed.value, "y", -1, 1, 0.1).name("Speed Y");
folder3D.add(p3Speed.value, "z", -1, 1, 0.1).name("Speed Morph");
const folder2D = gui.addFolder("Noise2D");
folder2D.add(p2Scale, "value", 0, 5, 0.5).name("Scale");
folder2D.add(p2Speed.value, "x", -1, 1, 0.1).name("Speed X");
folder2D.add(p2Speed.value, "y", -1, 1, 0.1).name("Speed Y");

updateMaterial();

const geometry = new PlaneGeometry(2, 2);
const mesh = new Mesh(geometry, material);
scene.add(mesh);

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const min = Math.min(w, h);
  const meshSize = min * 0.9;

  renderer.setSize(w, h);
  renderer.setPixelRatio(devicePixelRatio);

  mesh.scale.set(meshSize / w, meshSize / h, 1);
}

resize();
window.addEventListener("resize", resize);

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});
