/**
 * cellularNoise2_3x3.ts
 *
 * TSL port of GLSL implementation.
 * @see https://github.com/stegu/webgl-noise/blob/master/src/cellular2D.glsl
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
import { mod289_vec2, mod7_vec3, permute_vec3 } from "./utils.js";

const _cellularNoise2_3x3 = (P: Node<"vec2">, includeSecondValue: boolean) => {
  const K = 0.142857142857;
  const Ko = 0.428571428571;
  const jitter = float(1.0);

  const Pi = mod289_vec2(floor(P)).toVar();
  const Pf = fract(P).toVar();
  const oi = vec3(-1.0, 0.0, 1.0);
  const of = vec3(-0.5, 0.5, 1.5);

  const px = permute_vec3(Pi.x.add(oi)).toVar();

  const p = permute_vec3(px.x.add(Pi.y).add(oi)).toVar();
  const ox = fract(p.mul(K)).sub(Ko).toVar();
  const oy = mod7_vec3(floor(p.mul(K)))
    .mul(K)
    .sub(Ko)
    .toVar();
  const dx = Pf.x.add(0.5).add(jitter.mul(ox)).toVar();
  const dy = Pf.y.sub(of).add(jitter.mul(oy)).toVar();
  const d1 = dx.mul(dx).add(dy.mul(dy)).toVar();

  p.assign(permute_vec3(px.y.add(Pi.y).add(oi)));
  ox.assign(fract(p.mul(K)).sub(Ko));
  oy.assign(
    mod7_vec3(floor(p.mul(K)))
      .mul(K)
      .sub(Ko),
  );
  dx.assign(Pf.x.sub(0.5).add(jitter.mul(ox)));
  dy.assign(Pf.y.sub(of).add(jitter.mul(oy)));
  const d2 = dx.mul(dx).add(dy.mul(dy)).toVar();

  p.assign(permute_vec3(px.z.add(Pi.y).add(oi)));
  ox.assign(fract(p.mul(K)).sub(Ko));
  oy.assign(
    mod7_vec3(floor(p.mul(K)))
      .mul(K)
      .sub(Ko),
  );
  dx.assign(Pf.x.sub(1.5).add(jitter.mul(ox)));
  dy.assign(Pf.y.sub(of).add(jitter.mul(oy)));
  const d3 = dx.mul(dx).add(dy.mul(dy)).toVar();

  const d1a = min(d1, d2).toVar();
  d2.assign(max(d1, d2));
  d2.assign(min(d2, d3));
  d1.assign(min(d1a, d2));
  d2.assign(max(d1a, d2));

  d1.xy.assign(select(d1.x.lessThan(d1.y), d1.xy, d1.yx));
  d1.xz.assign(select(d1.x.lessThan(d1.z), d1.xz, d1.zx));

  if (!includeSecondValue) {
    return sqrt(d1.x) as unknown as Node<"float">;
  }

  d1.yz.assign(min(d1.yz, d2.yz));
  d1.y.assign(min(d1.y, d1.z));
  d1.y.assign(min(d1.y, d2.x));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return sqrt(d1.xy as any) as unknown as Node<"vec2">;
};

/**
 * Cellular noise ("Worley noise") in 2D
 *
 * Standard 3x3 search window
 *
 * @param P - The point to evaluate
 * @returns noise value (>= 0)
 */
export const cellularNoise2_3x3 = Fn(([P]: [Node<"vec2">]) =>
  _cellularNoise2_3x3(P, false),
).setLayout({
  name: "cellularNoise2_3x3",
  type: "float",
  inputs: [{ name: "P", type: "vec2" }],
}) as (P: Node<"vec2">) => Node<"float">;

/**
 * Cellular noise ("Worley noise") in 2D
 *
 * Standard 3x3 search window
 *
 * @param P - The point to evaluate
 * @returns noise values (>= 0) — x: nearest, y: second nearest
 */
export const cellularNoise2_3x3_2 = Fn(([P]: [Node<"vec2">]) =>
  _cellularNoise2_3x3(P, true),
).setLayout({
  name: "cellularNoise2_3x3_2",
  type: "vec2",
  inputs: [{ name: "P", type: "vec2" }],
}) as (P: Node<"vec2">) => Node<"vec2">;
