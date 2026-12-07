//! Hero motion maths for the portfolio, exported as a tiny dependency-free
//! WebAssembly module (no wasm-bindgen). JS reads the output buffers directly
//! from linear memory, so there is no per-frame allocation or copying.
//!
//! Buffers (all `f32`):
//! * cards: `CARD_STRIDE` floats per card -> x, y (px), rot_x, rot_y (deg), scale
//! * strips: one horizontal offset (px) per text strip

use std::ptr::addr_of_mut;

pub const MAX_CARDS: usize = 8;
pub const CARD_STRIDE: usize = 5;
pub const STRIPS: usize = 14;

struct Card {
    depth: f32,  // parallax strength, 0.4..1.4
    phase: f32,  // bob phase
    speed: f32,  // bob speed
    amp: f32,    // bob amplitude (px)
    x: f32,
    y: f32,
    rx: f32,
    ry: f32,
}

static mut CARDS_OUT: [f32; MAX_CARDS * CARD_STRIDE] = [0.0; MAX_CARDS * CARD_STRIDE];
static mut STRIPS_OUT: [f32; STRIPS] = [0.0; STRIPS];
static mut STATE: [Card; MAX_CARDS] = [const {
    Card { depth: 1.0, phase: 0.0, speed: 1.0, amp: 6.0, x: 0.0, y: 0.0, rx: 0.0, ry: 0.0 }
}; MAX_CARDS];
static mut N_CARDS: usize = 0;
static mut TIME: f32 = 0.0;
static mut GLITCH: f32 = 0.0;
static mut RNG: u32 = 0x9e37_79b9;

fn next_rand() -> f32 {
    // xorshift32 -> [0, 1)
    unsafe {
        let mut x = RNG;
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        RNG = x;
        (x >> 8) as f32 / 16_777_216.0
    }
}

/// Smooth 1D value used for the glitch jitter, deterministic per (strip, tick).
fn hash01(i: u32, tick: u32) -> f32 {
    let mut h = i.wrapping_mul(0x85eb_ca6b) ^ tick.wrapping_mul(0xc2b2_ae35);
    h ^= h >> 15;
    h = h.wrapping_mul(0x2c1b_3c6d);
    h ^= h >> 12;
    (h & 0xffff) as f32 / 65_535.0
}

#[no_mangle]
pub extern "C" fn init(n_cards: u32, seed: u32) {
    unsafe {
        RNG = seed | 1;
        TIME = 0.0;
        GLITCH = 0.0;
        let n = (n_cards as usize).min(MAX_CARDS);
        N_CARDS = n;
        let state = &mut *addr_of_mut!(STATE);
        for c in state.iter_mut().take(n) {
            c.depth = 0.5 + next_rand() * 0.9;
            c.phase = next_rand() * 6.283_185;
            c.speed = 0.6 + next_rand() * 0.7;
            c.amp = 4.0 + next_rand() * 6.0;
            c.x = 0.0;
            c.y = 0.0;
            c.rx = 0.0;
            c.ry = 0.0;
        }
    }
}

/// Advance the simulation.
/// * `dt`: seconds since last frame (clamped)
/// * `px`, `py`: pointer position relative to the hero, each in [-1, 1]
/// * `warp`: 0..1 intensity of the text warp (e.g. raised while hovering)
#[no_mangle]
pub extern "C" fn step(dt: f32, px: f32, py: f32, warp: f32) {
    let dt = dt.clamp(0.0, 0.05);
    unsafe {
        TIME += dt;
        let t = TIME;
        let follow = 1.0 - (-dt * 7.0).exp();

        let n = N_CARDS;
        let state = &mut *addr_of_mut!(STATE);
        let out = &mut *addr_of_mut!(CARDS_OUT);
        for (i, c) in state.iter_mut().take(n).enumerate() {
            let bob = (t * c.speed + c.phase).sin() * c.amp;
            let sway = (t * c.speed * 0.7 + c.phase).cos() * c.amp * 0.5;
            let tx = px * 26.0 * c.depth + sway;
            let ty = py * 18.0 * c.depth + bob;
            let trx = -py * 9.0 * c.depth + (t * c.speed + c.phase).cos() * 2.0;
            let try_ = px * 13.0 * c.depth + (t * c.speed * 0.8 + c.phase).sin() * 3.0;
            c.x += (tx - c.x) * follow;
            c.y += (ty - c.y) * follow;
            c.rx += (trx - c.rx) * follow;
            c.ry += (try_ - c.ry) * follow;
            let o = i * CARD_STRIDE;
            out[o] = c.x;
            out[o + 1] = c.y;
            out[o + 2] = c.rx;
            out[o + 3] = c.ry;
            out[o + 4] = 1.0 + 0.02 * c.depth * (t * c.speed + c.phase).sin();
        }

        // Glitch bursts: rare, short, then decay. Hover (`warp`) raises the rate.
        GLITCH *= (-dt * 5.0).exp();
        if next_rand() < (0.004 + 0.05 * warp) {
            GLITCH = 0.6 + next_rand() * 0.4;
        }
        let tick = (t * 24.0) as u32;
        let strips = &mut *addr_of_mut!(STRIPS_OUT);
        for (i, s) in strips.iter_mut().enumerate() {
            let wave = (i as f32 * 0.55 + t * 2.2).sin() * 2.2 * warp;
            let jitter = (hash01(i as u32, tick) - 0.5) * 2.0 * 14.0 * GLITCH;
            *s = wave + jitter;
        }
    }
}

#[no_mangle]
pub extern "C" fn cards_ptr() -> *const f32 {
    addr_of_mut!(CARDS_OUT) as *const f32
}

#[no_mangle]
pub extern "C" fn strips_ptr() -> *const f32 {
    addr_of_mut!(STRIPS_OUT) as *const f32
}

#[no_mangle]
pub extern "C" fn strips_len() -> u32 {
    STRIPS as u32
}

#[no_mangle]
pub extern "C" fn card_stride() -> u32 {
    CARD_STRIDE as u32
}
