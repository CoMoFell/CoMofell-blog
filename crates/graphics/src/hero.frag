#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_phase;
uniform float u_dark;
out vec4 color;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = vec2(uv.x * u_resolution.x / u_resolution.y, uv.y) * 1.6;

  // 位相の整数倍だけを使い、ループの継ぎ目をなくす。
  p += 0.35 * vec2(sin(p.y * 2.1 + u_phase * 2.0), cos(p.x * 1.7 - u_phase * 3.0));
  p += 0.20 * vec2(sin(p.y * 3.7 - u_phase * 4.0), cos(p.x * 3.1 + u_phase * 2.0));
  float a = 0.5 + 0.5 * sin(p.x * 1.4 + p.y + u_phase);
  float b = 0.5 + 0.5 * cos(p.y * 1.9 - p.x * 0.6 - u_phase * 2.0);

  vec3 light = mix(mix(vec3(0.90, 0.95, 1.00), vec3(0.76, 0.86, 1.00), a), vec3(0.87, 0.82, 1.00), b * 0.7);
  vec3 dark = mix(mix(vec3(0.04, 0.06, 0.12), vec3(0.06, 0.20, 0.34), a), vec3(0.24, 0.14, 0.42), b * 0.7);
  color = vec4(mix(light, dark, u_dark), 1.0);
}
