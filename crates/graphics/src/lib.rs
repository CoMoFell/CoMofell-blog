//! トップページの背景描画。JSからは `HeroScene` だけを使う。

mod scene;

use wasm_bindgen::{JsCast, prelude::*};
use web_sys::{
    HtmlCanvasElement, WebGl2RenderingContext as Gl, WebGlProgram, WebGlShader,
    WebGlUniformLocation,
};

/// 画面全体を覆う三角形。頂点バッファは不要。
const VERTEX_SHADER: &str = "#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}";
const FRAGMENT_SHADER: &str = include_str!("hero.frag");

#[wasm_bindgen]
pub struct HeroScene {
    canvas: HtmlCanvasElement,
    gl: Gl,
    program: WebGlProgram,
    resolution: Option<WebGlUniformLocation>,
    phase: Option<WebGlUniformLocation>,
    dark: Option<WebGlUniformLocation>,
}

#[wasm_bindgen]
impl HeroScene {
    /// WebGL2が使えない場合は例外を投げる。
    #[wasm_bindgen(constructor)]
    pub fn new(canvas: HtmlCanvasElement) -> Result<HeroScene, JsValue> {
        let gl: Gl = canvas
            .get_context("webgl2")?
            .ok_or("WebGL2 is not available")?
            .dyn_into()?;
        let program = link_program(&gl)?;
        gl.use_program(Some(&program));
        Ok(Self {
            resolution: gl.get_uniform_location(&program, "u_resolution"),
            phase: gl.get_uniform_location(&program, "u_phase"),
            dark: gl.get_uniform_location(&program, "u_dark"),
            canvas,
            gl,
            program,
        })
    }

    pub fn resize(&self, css_width: f64, css_height: f64, pixel_ratio: f64) {
        let (width, height) = scene::buffer_size(css_width, css_height, pixel_ratio);
        self.canvas.set_width(width);
        self.canvas.set_height(height);
        self.gl.viewport(0, 0, width as i32, height as i32);
        self.gl
            .uniform2f(self.resolution.as_ref(), width as f32, height as f32);
    }

    pub fn render(&self, time_ms: f64, dark: bool) {
        self.gl
            .uniform1f(self.phase.as_ref(), scene::phase(time_ms));
        self.gl
            .uniform1f(self.dark.as_ref(), if dark { 1.0 } else { 0.0 });
        self.gl.draw_arrays(Gl::TRIANGLES, 0, 3);
    }
}

/// JSの `free()` から呼ばれ、GPU側の資源も解放する。
impl Drop for HeroScene {
    fn drop(&mut self) {
        self.gl.delete_program(Some(&self.program));
    }
}

fn link_program(gl: &Gl) -> Result<WebGlProgram, JsValue> {
    let vertex = compile_shader(gl, Gl::VERTEX_SHADER, VERTEX_SHADER)?;
    let fragment = compile_shader(gl, Gl::FRAGMENT_SHADER, FRAGMENT_SHADER)?;
    let program = gl.create_program().ok_or("failed to create a program")?;
    gl.attach_shader(&program, &vertex);
    gl.attach_shader(&program, &fragment);
    gl.link_program(&program);
    gl.delete_shader(Some(&vertex));
    gl.delete_shader(Some(&fragment));

    if gl
        .get_program_parameter(&program, Gl::LINK_STATUS)
        .is_truthy()
    {
        Ok(program)
    } else {
        let log = gl.get_program_info_log(&program).unwrap_or_default();
        Err(log.into())
    }
}

fn compile_shader(gl: &Gl, kind: u32, source: &str) -> Result<WebGlShader, JsValue> {
    let shader = gl.create_shader(kind).ok_or("failed to create a shader")?;
    gl.shader_source(&shader, source);
    gl.compile_shader(&shader);

    if gl
        .get_shader_parameter(&shader, Gl::COMPILE_STATUS)
        .is_truthy()
    {
        Ok(shader)
    } else {
        let log = gl.get_shader_info_log(&shader).unwrap_or_default();
        Err(log.into())
    }
}
