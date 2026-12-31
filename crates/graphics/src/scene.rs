//! ブラウザに依存しない計算。通常の `cargo test` で検証できる。

/// 高解像度画面での負荷を抑えるための、描画倍率の上限。
const MAX_PIXEL_RATIO: f64 = 1.5;

/// アニメーションが一巡する秒数。
const LOOP_SECONDS: f64 = 60.0;

/// CSS上の大きさから、キャンバスの実ピクセル数を求める。
pub fn buffer_size(css_width: f64, css_height: f64, pixel_ratio: f64) -> (u32, u32) {
    let ratio = pixel_ratio.clamp(1.0, MAX_PIXEL_RATIO);
    let scale = |length: f64| (length * ratio).round().max(1.0) as u32;
    (scale(css_width), scale(css_height))
}

/// 経過ミリ秒を 0..2π の位相に変換する。f32 に渡しても精度が落ちない。
pub fn phase(time_ms: f64) -> f32 {
    let turn = (time_ms / 1000.0).rem_euclid(LOOP_SECONDS) / LOOP_SECONDS;
    (turn * std::f64::consts::TAU) as f32
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn buffer_size_caps_the_pixel_ratio() {
        assert_eq!(buffer_size(100.0, 50.0, 1.0), (100, 50));
        assert_eq!(buffer_size(100.0, 50.0, 3.0), (150, 75));
    }

    #[test]
    fn buffer_size_is_never_zero() {
        assert_eq!(buffer_size(0.0, 0.0, 1.0), (1, 1));
        assert_eq!(buffer_size(f64::NAN, 10.0, 1.0), (1, 10));
    }

    #[test]
    fn phase_loops() {
        assert_eq!(phase(0.0), 0.0);
        assert!((phase(30_000.0) - std::f32::consts::PI).abs() < 1e-6);
        assert!((phase(61_000.0) - phase(1_000.0)).abs() < 1e-6);
    }
}
