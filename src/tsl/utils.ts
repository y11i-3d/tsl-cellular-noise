import { Fn, floor } from "three/tsl";
import { Node } from "three/webgpu";

// ------------------------------ mod289
export const mod289_vec2 = Fn(([x]: [Node<"vec2">]) => {
  return x.sub(floor(x.mul(1.0 / 289.0)).mul(289.0));
}).setLayout({
  name: "mod289_vec2",
  type: "vec2",
  inputs: [{ name: "x", type: "vec2" }],
}) as (x: Node<"vec2">) => Node<"vec2">;

export const mod289_vec3 = Fn(([x]: [Node<"vec3">]) => {
  return x.sub(floor(x.mul(1.0 / 289.0)).mul(289.0));
}).setLayout({
  name: "mod289_vec3",
  type: "vec3",
  inputs: [{ name: "x", type: "vec3" }],
}) as (x: Node<"vec3">) => Node<"vec3">;

export const mod289_vec4 = Fn(([x]: [Node<"vec4">]) => {
  return x.sub(floor(x.mul(1.0 / 289.0)).mul(289.0));
}).setLayout({
  name: "mod289_vec4",
  type: "vec4",
  inputs: [{ name: "x", type: "vec4" }],
}) as (x: Node<"vec4">) => Node<"vec4">;

// ------------------------------ mod7
export const mod7_vec3 = Fn(([x]: [Node<"vec3">]) => {
  return x.sub(floor(x.mul(1.0 / 7.0)).mul(7.0));
}).setLayout({
  name: "mod7_vec3",
  type: "vec3",
  inputs: [{ name: "x", type: "vec3" }],
}) as (x: Node<"vec3">) => Node<"vec3">;

export const mod7_vec4 = Fn(([x]: [Node<"vec4">]) => {
  return x.sub(floor(x.mul(1.0 / 7.0)).mul(7.0));
}).setLayout({
  name: "mod7_vec4",
  type: "vec4",
  inputs: [{ name: "x", type: "vec4" }],
}) as (x: Node<"vec4">) => Node<"vec4">;

// ------------------------------ permute
export const permute_vec3 = Fn(([x]: [Node<"vec3">]) => {
  return mod289_vec3(x.mul(34.0).add(10.0).mul(x));
}).setLayout({
  name: "permute_vec3",
  type: "vec3",
  inputs: [{ name: "x", type: "vec3" }],
}) as (x: Node<"vec3">) => Node<"vec3">;

export const permute_vec4 = Fn(([x]: [Node<"vec4">]) => {
  return mod289_vec4(x.mul(34.0).add(10.0).mul(x));
}).setLayout({
  name: "permute_vec4",
  type: "vec4",
  inputs: [{ name: "x", type: "vec4" }],
}) as (x: Node<"vec4">) => Node<"vec4">;
