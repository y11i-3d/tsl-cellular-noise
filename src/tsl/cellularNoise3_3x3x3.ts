/**
 * cellularNoise3_3x3x3.ts
 *
 * TSL port of GLSL implementation.
 * @see https://github.com/stegu/webgl-noise/blob/master/src/cellular3D.glsl
 *
 * MIT License
 * @license Copyright (C) 2011 Stefan Gustavson (Original GLSL)
 * @license Copyright (C) 2026 Yuichiroh Arai (TSL port of GLSL)
 */
import {
  Fn,
  float,
  floor,
  fract,
  max,
  min,
  select,
  sqrt,
  vec3,
} from "three/tsl";
import { Node } from "three/webgpu";
import { mod289_vec3, mod7_vec3, permute_vec3 } from "./utils.js";

const _cellularNoise3_3x3x3 = (
  P: Node<"vec3">,
  includeSecondValue: boolean,
) => {
  const K = 0.142857142857;
  const Ko = 0.428571428571;
  const K2 = 0.020408163265306;
  const Kz = 0.166666666667;
  const Kzo = 0.416666666667;
  const jitter = float(1.0);

  const Pi = mod289_vec3(floor(P)).toVar();
  const Pf = fract(P).sub(0.5).toVar();

  const Pfx = Pf.x.add(vec3(1.0, 0.0, -1.0)).toVar();
  const Pfy = Pf.y.add(vec3(1.0, 0.0, -1.0)).toVar();
  const Pfz = Pf.z.add(vec3(1.0, 0.0, -1.0)).toVar();

  const p = permute_vec3(Pi.x.add(vec3(-1.0, 0.0, 1.0))).toVar();
  const p1 = permute_vec3(p.add(Pi.y).sub(1.0)).toVar();
  const p2 = permute_vec3(p.add(Pi.y)).toVar();
  const p3 = permute_vec3(p.add(Pi.y).add(1.0)).toVar();

  const p11 = permute_vec3(p1.add(Pi.z).sub(1.0)).toVar();
  const p12 = permute_vec3(p1.add(Pi.z)).toVar();
  const p13 = permute_vec3(p1.add(Pi.z).add(1.0)).toVar();

  const p21 = permute_vec3(p2.add(Pi.z).sub(1.0)).toVar();
  const p22 = permute_vec3(p2.add(Pi.z)).toVar();
  const p23 = permute_vec3(p2.add(Pi.z).add(1.0)).toVar();

  const p31 = permute_vec3(p3.add(Pi.z).sub(1.0)).toVar();
  const p32 = permute_vec3(p3.add(Pi.z)).toVar();
  const p33 = permute_vec3(p3.add(Pi.z).add(1.0)).toVar();

  const ox11 = fract(p11.mul(K)).sub(Ko).toVar();
  const oy11 = mod7_vec3(floor(p11.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz11 = floor(p11.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox12 = fract(p12.mul(K)).sub(Ko).toVar();
  const oy12 = mod7_vec3(floor(p12.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz12 = floor(p12.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox13 = fract(p13.mul(K)).sub(Ko).toVar();
  const oy13 = mod7_vec3(floor(p13.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz13 = floor(p13.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox21 = fract(p21.mul(K)).sub(Ko).toVar();
  const oy21 = mod7_vec3(floor(p21.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz21 = floor(p21.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox22 = fract(p22.mul(K)).sub(Ko).toVar();
  const oy22 = mod7_vec3(floor(p22.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz22 = floor(p22.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox23 = fract(p23.mul(K)).sub(Ko).toVar();
  const oy23 = mod7_vec3(floor(p23.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz23 = floor(p23.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox31 = fract(p31.mul(K)).sub(Ko).toVar();
  const oy31 = mod7_vec3(floor(p31.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz31 = floor(p31.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox32 = fract(p32.mul(K)).sub(Ko).toVar();
  const oy32 = mod7_vec3(floor(p32.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz32 = floor(p32.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox33 = fract(p33.mul(K)).sub(Ko).toVar();
  const oy33 = mod7_vec3(floor(p33.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz33 = floor(p33.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const dx11 = Pfx.add(jitter.mul(ox11)).toVar();
  const dy11 = Pfy.x.add(jitter.mul(oy11)).toVar();
  const dz11 = Pfz.x.add(jitter.mul(oz11)).toVar();

  const dx12 = Pfx.add(jitter.mul(ox12)).toVar();
  const dy12 = Pfy.x.add(jitter.mul(oy12)).toVar();
  const dz12 = Pfz.y.add(jitter.mul(oz12)).toVar();

  const dx13 = Pfx.add(jitter.mul(ox13)).toVar();
  const dy13 = Pfy.x.add(jitter.mul(oy13)).toVar();
  const dz13 = Pfz.z.add(jitter.mul(oz13)).toVar();

  const dx21 = Pfx.add(jitter.mul(ox21)).toVar();
  const dy21 = Pfy.y.add(jitter.mul(oy21)).toVar();
  const dz21 = Pfz.x.add(jitter.mul(oz21)).toVar();

  const dx22 = Pfx.add(jitter.mul(ox22)).toVar();
  const dy22 = Pfy.y.add(jitter.mul(oy22)).toVar();
  const dz22 = Pfz.y.add(jitter.mul(oz22)).toVar();

  const dx23 = Pfx.add(jitter.mul(ox23)).toVar();
  const dy23 = Pfy.y.add(jitter.mul(oy23)).toVar();
  const dz23 = Pfz.z.add(jitter.mul(oz23)).toVar();

  const dx31 = Pfx.add(jitter.mul(ox31)).toVar();
  const dy31 = Pfy.z.add(jitter.mul(oy31)).toVar();
  const dz31 = Pfz.x.add(jitter.mul(oz31)).toVar();

  const dx32 = Pfx.add(jitter.mul(ox32)).toVar();
  const dy32 = Pfy.z.add(jitter.mul(oy32)).toVar();
  const dz32 = Pfz.y.add(jitter.mul(oz32)).toVar();

  const dx33 = Pfx.add(jitter.mul(ox33)).toVar();
  const dy33 = Pfy.z.add(jitter.mul(oy33)).toVar();
  const dz33 = Pfz.z.add(jitter.mul(oz33)).toVar();

  const d11 = dx11.mul(dx11).add(dy11.mul(dy11)).add(dz11.mul(dz11)).toVar();
  const d12 = dx12.mul(dx12).add(dy12.mul(dy12)).add(dz12.mul(dz12)).toVar();
  const d13 = dx13.mul(dx13).add(dy13.mul(dy13)).add(dz13.mul(dz13)).toVar();
  const d21 = dx21.mul(dx21).add(dy21.mul(dy21)).add(dz21.mul(dz21)).toVar();
  const d22 = dx22.mul(dx22).add(dy22.mul(dy22)).add(dz22.mul(dz22)).toVar();
  const d23 = dx23.mul(dx23).add(dy23.mul(dy23)).add(dz23.mul(dz23)).toVar();
  const d31 = dx31.mul(dx31).add(dy31.mul(dy31)).add(dz31.mul(dz31)).toVar();
  const d32 = dx32.mul(dx32).add(dy32.mul(dy32)).add(dz32.mul(dz32)).toVar();
  const d33 = dx33.mul(dx33).add(dy33.mul(dy33)).add(dz33.mul(dz33)).toVar();

  if (!includeSecondValue) {
    const da = min(min(d11, d12), d13).toVar();
    const db = min(min(d21, d22), d23).toVar();
    const dc = min(min(d31, d32), d33).toVar();
    const dmin = min(min(da, db), dc).toVar();
    dmin.x.assign(min(min(dmin.x, dmin.y), dmin.z));
    return sqrt(dmin.x) as unknown as Node<"float">;
  }

  const d1a = min(d11, d12).toVar();
  d12.assign(max(d11, d12));
  d11.assign(min(d1a, d13));
  d13.assign(max(d1a, d13));
  d12.assign(min(d12, d13));

  const d2a = min(d21, d22).toVar();
  d22.assign(max(d21, d22));
  d21.assign(min(d2a, d23));
  d23.assign(max(d2a, d23));
  d22.assign(min(d22, d23));

  const d3a = min(d31, d32).toVar();
  d32.assign(max(d31, d32));
  d31.assign(min(d3a, d33));
  d33.assign(max(d3a, d33));
  d32.assign(min(d32, d33));

  const da = min(d11, d21).toVar();
  d21.assign(max(d11, d21));
  d11.assign(min(da, d31));
  d31.assign(max(da, d31));

  d11.xy.assign(select(d11.x.lessThan(d11.y), d11.xy, d11.yx));
  d11.xz.assign(select(d11.x.lessThan(d11.z), d11.xz, d11.zx));

  d12.assign(min(d12, d21));
  d12.assign(min(d12, d22));
  d12.assign(min(d12, d31));
  d12.assign(min(d12, d32));

  d11.yz.assign(min(d11.yz, d12.xy));
  d11.y.assign(min(d11.y, d12.z));
  d11.y.assign(min(d11.y, d11.z));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return sqrt(d11.xy as any) as unknown as Node<"vec2">;
};

/**
 * Cellular noise ("Worley noise") in 3D
 *
 * Standard 3x3x3 search window
 *
 * @param P - The point to evaluate
 * @returns noise value (>= 0)
 */
export const cellularNoise3_3x3x3 = Fn(([P]: [Node<"vec3">]) =>
  _cellularNoise3_3x3x3(P, false),
).setLayout({
  name: "cellularNoise3_3x3x3",
  type: "float",
  inputs: [{ name: "P", type: "vec3" }],
}) as (P: Node<"vec3">) => Node<"float">;

/**
 * Cellular noise ("Worley noise") in 3D
 *
 * Standard 3x3x3 search window
 *
 * @param P - The point to evaluate
 * @returns noise values (>= 0) — x: nearest, y: second nearest
 */
export const cellularNoise3_3x3x3_2 = Fn(([P]: [Node<"vec3">]) =>
  _cellularNoise3_3x3x3(P, true),
).setLayout({
  name: "cellularNoise3_3x3x3_2",
  type: "vec2",
  inputs: [{ name: "P", type: "vec3" }],
}) as (P: Node<"vec3">) => Node<"vec2">;
