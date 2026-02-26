/**
 * cellularNoise2_2x2.ts
 *
 * TSL port of GLSL implementation.
 * @see https://github.com/stegu/webgl-noise/blob/master/src/cellular2x2.glsl
 *
 * MIT License
 * @license Copyright (C) 2011 Stefan Gustavson (Original GLSL)
 * @license Copyright (C) 2026 Yuichiroh Arai (TSL port of GLSL)
 */
import { Fn, float, floor, fract, min, select, sqrt, vec4 } from "three/tsl";
import { Node } from "three/webgpu";
import { mod289_vec2, mod7_vec4, permute_vec4 } from "./utils.js";

const _cellularNoise2_2x2 = (P: Node<"vec2">, includeSecondValue: boolean) => {
  const K = 0.142857142857;
  const K2 = 0.0714285714285;
  const jitter = float(0.8);

  const Pi = mod289_vec2(floor(P)).toVar();
  const Pf = fract(P).toVar();

  const Pfx = Pf.x.add(vec4(-0.5, -1.5, -0.5, -1.5)).toVar();
  const Pfy = Pf.y.add(vec4(-0.5, -0.5, -1.5, -1.5)).toVar();

  const p = permute_vec4(Pi.x.add(vec4(0.0, 1.0, 0.0, 1.0))).toVar();
  p.assign(permute_vec4(p.add(Pi.y).add(vec4(0.0, 0.0, 1.0, 1.0))));

  const ox = mod7_vec4(p).mul(K).add(K2).toVar();
  const oy = mod7_vec4(floor(p.mul(K)))
    .mul(K)
    .add(K2)
    .toVar();

  const dx = Pfx.add(jitter.mul(ox)).toVar();
  const dy = Pfy.add(jitter.mul(oy)).toVar();

  const d = dx.mul(dx).add(dy.mul(dy)).toVar() as unknown as Node<"vec4">;

  if (!includeSecondValue) {
    d.xy.assign(min(d.xy, d.zw));
    d.x.assign(min(d.x, d.y));
    return sqrt(d.x) as unknown as Node<"float">;
  }

  d.xy.assign(select(d.x.lessThan(d.y), d.xy, d.yx));
  d.xz.assign(select(d.x.lessThan(d.z), d.xz, d.zx));
  d.xw.assign(select(d.x.lessThan(d.w), d.xw, d.wx));

  d.y.assign(min(d.y, d.z));
  d.y.assign(min(d.y, d.w));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return sqrt(d.xy as any) as unknown as Node<"vec2">;
};

/**
 * Cellular noise ("Worley noise") in 2D
 *
 * Speeded up by using 2x2 search window instead of 3x3
 *
 * @param P - The point to evaluate
 * @returns noise value (>= 0)
 */
export const cellularNoise2_2x2 = Fn(([P]: [Node<"vec2">]) =>
  _cellularNoise2_2x2(P, false),
).setLayout({
  name: "cellularNoise2_2x2",
  type: "float",
  inputs: [{ name: "P", type: "vec2" }],
}) as (P: Node<"vec2">) => Node<"float">;

/**
 * Cellular noise ("Worley noise") in 2D
 *
 * Speeded up by using 2x2 search window instead of 3x3
 *
 * @param P - The point to evaluate
 * @returns noise values (>= 0) — x: nearest, y: second nearest
 */
export const cellularNoise2_2x2_2 = Fn(([P]: [Node<"vec2">]) =>
  _cellularNoise2_2x2(P, true),
).setLayout({
  name: "cellularNoise2_2x2_2",
  type: "vec2",
  inputs: [{ name: "P", type: "vec2" }],
}) as (P: Node<"vec2">) => Node<"vec2">;
