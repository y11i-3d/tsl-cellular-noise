/**
 * cellularNoise3_2x2x2.ts
 *
 * TSL port of GLSL implementation.
 * @see https://github.com/stegu/webgl-noise/blob/master/src/cellular2x2x2.glsl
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
  vec4,
} from "three/tsl";
import { Node } from "three/webgpu";
import { mod289_vec3, mod7_vec4, permute_vec4 } from "./utils.js";

const _cellularNoise3_2x2x2 = (
  P: Node<"vec3">,
  includeSecondValue: boolean,
) => {
  const K = 0.142857142857;
  const Ko = 0.428571428571;
  const K2 = 0.020408163265306;
  const Kz = 0.166666666667;
  const Kzo = 0.416666666667;
  const jitter = float(0.8);

  const Pi = mod289_vec3(floor(P)).toVar();
  const Pf = fract(P).toVar();

  const Pfx = Pf.x.add(vec4(0.0, -1.0, 0.0, -1.0)).toVar();
  const Pfy = Pf.y.add(vec4(0.0, 0.0, -1.0, -1.0)).toVar();

  const p = permute_vec4(Pi.x.add(vec4(0.0, 1.0, 0.0, 1.0))).toVar();
  p.assign(permute_vec4(p.add(Pi.y).add(vec4(0.0, 0.0, 1.0, 1.0))));

  const p1 = permute_vec4(p.add(Pi.z)).toVar();
  const p2 = permute_vec4(p.add(Pi.z).add(1.0)).toVar();

  const ox1 = fract(p1.mul(K)).sub(Ko).toVar();
  const oy1 = mod7_vec4(floor(p1.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz1 = floor(p1.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const ox2 = fract(p2.mul(K)).sub(Ko).toVar();
  const oy2 = mod7_vec4(floor(p2.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const oz2 = floor(p2.mul(K2)).mul(Kz).sub(Kzo).toVar();

  const dx1 = Pfx.add(jitter.mul(ox1)).toVar();
  const dy1 = Pfy.add(jitter.mul(oy1)).toVar();
  const dz1 = Pf.z.add(jitter.mul(oz1)).toVar();

  const dx2 = Pfx.add(jitter.mul(ox2)).toVar();
  const dy2 = Pfy.add(jitter.mul(oy2)).toVar();
  const dz2 = Pf.z.sub(1.0).add(jitter.mul(oz2)).toVar();

  const d1 = dx1.mul(dx1).add(dy1.mul(dy1)).add(dz1.mul(dz1)).toVar();
  const d2 = dx2.mul(dx2).add(dy2.mul(dy2)).add(dz2.mul(dz2)).toVar();

  if (!includeSecondValue) {
    d1.assign(min(d1, d2));
    d1.xy.assign(min(d1.xy, d1.wz));
    d1.x.assign(min(d1.x, d1.y));
    return sqrt(d1.x) as unknown as Node<"float">;
  }

  const d = min(d1, d2).toVar() as unknown as Node<"vec4">;
  d2.assign(max(d1, d2));

  d.xy.assign(select(d.x.lessThan(d.y), d.xy, d.yx));
  d.xz.assign(select(d.x.lessThan(d.z), d.xz, d.zx));
  d.xw.assign(select(d.x.lessThan(d.w), d.xw, d.wx));

  d.yzw.assign(min(d.yzw, d2.yzw));
  d.y.assign(min(d.y, d.z));
  d.y.assign(min(d.y, d.w));
  d.y.assign(min(d.y, d2.x));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return sqrt(d.xy as any) as unknown as Node<"vec2">;
};

/**
 * Cellular noise ("Worley noise") in 3D
 *
 * Speeded up by using 2x2x2 search window instead of 3x3x3
 *
 * @param P - The point to evaluate
 * @returns noise value (>= 0)
 */
export const cellularNoise3_2x2x2 = Fn(([P]: [Node<"vec3">]) =>
  _cellularNoise3_2x2x2(P, false),
).setLayout({
  name: "cellularNoise3_2x2x2",
  type: "float",
  inputs: [{ name: "P", type: "vec3" }],
}) as (P: Node<"vec3">) => Node<"float">;

/**
 * Cellular noise ("Worley noise") in 3D
 *
 * Speeded up by using 2x2x2 search window instead of 3x3x3
 *
 * @param P - The point to evaluate
 * @returns noise values (>= 0) — x: nearest, y: second nearest
 */
export const cellularNoise3_2x2x2_2 = Fn(([P]: [Node<"vec3">]) =>
  _cellularNoise3_2x2x2(P, true),
).setLayout({
  name: "cellularNoise3_2x2x2_2",
  type: "vec2",
  inputs: [{ name: "P", type: "vec3" }],
}) as (P: Node<"vec3">) => Node<"vec2">;
