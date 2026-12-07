//! Hero motion maths for the portfolio, exported as a tiny dependency-free
//! WebAssembly module (no wasm-bindgen). JS reads the output buffers directly
//! from linear memory, so there is no per-frame allocation or copying.
//!
//! Cards orbit the portrait on a tilted 3D ring. Buffers (all `f32`):
//! * cards: `CARD_STRIDE` floats per card -> x, y, z (px), rot_x, rot_y (deg), scale, opacity
//! * strips: one horizontal offset (px) per text strip (warp/glitch headline word)

use std::f32::consts::TAU;
use std::ptr::addr_of_mut;

pub const MAX_CARDS: usize = 12;
pub const CARD_STRIDE: usize = 7;
pub const STRIPS: usize = 14;

static mut CARDS_OUT: [f32; MAX_CARDS * CARD_STRIDE] = [0.0; MAX_CARDS * CARD_STRIDE];
static mut STRIPS_OUT: [f32; STRIPS] = [0.0; STRIPS];
static mut PHASE: [f32; MAX_CARDS] = [0.0; MAX_CARDS];
static mut N_CARDS: usize = 0;
static mut ANGLE: f32 = 0.0;
static mut SPIN: f32 = 0.3;
static mut TIME: f32 = 0.0;
static mut GLITCH: f32 = 0.0;
static mut TILT_X: f32 = 0.0;
static mut TILT_Y: f32 = 0.0;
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
        ANGLE = 0.0;
        SPIN = 0.3;
        TILT_X = 0.0;
        TILT_Y = 0.0;
        N_CARDS = (n_cards as usize).min(MAX_CARDS);
        let phase = &mut *addr_of_mut!(PHASE);
        for p in phase.iter_mut() {
            *p = next_rand() * TAU;
        }
    }
}

/// Advance the simulation.
/// * `dt`: seconds since last frame (clamped)
/// * `px`, `py`: pointer position relative to the hero, each in [-1, 1]
/// * `warp`: 0..1 intensity of the headline warp
/// * `rx`, `rz`: ring radii in px (horizontal / depth)
/// * `kick`: angular impulse (rad/s) from dragging or scrolling
#[no_mangle]
pub extern "C" fn step(dt: f32, px: f32, py: f32, warp: f32, rx: f32, rz: f32, kick: f32) {
    let dt = dt.clamp(0.0, 0.05);
    unsafe {
        TIME += dt;
        let t = TIME;

        // Ring spin: cruises at 0.3 rad/s, pointer on the left/right speeds it up,
        // impulses decay smoothly back to cruising speed.
        let target = 0.3 + px * 0.55;
        SPIN += kick;
        SPIN += (target - SPIN) * (1.0 - (-dt * 1.4).exp());
        SPIN = SPIN.clamp(-6.0, 6.0);
        ANGLE = (ANGLE + SPIN * dt) % TAU;

        let follow = 1.0 - (-dt * 5.0).exp();
        TILT_X += (-py * 7.0 - TILT_X) * follow;
        TILT_Y += (px * 6.0 - TILT_Y) * follow;

        let n = N_CARDS;
        let phase = &*addr_of_mut!(PHASE);
        let out = &mut *addr_of_mut!(CARDS_OUT);
        for i in 0..n {
            let a = ANGLE + TAU * (i as f32) / (n.max(1) as f32);
            let (s, c) = a.sin_cos();
            let depth = (c + 1.0) * 0.5; // 0 = back, 1 = front
            let bob = (t * 0.9 + phase[i]).sin() * 7.0;
            let o = i * CARD_STRIDE;
            out[o] = s * rx; // x
            out[o + 1] = bob - c * rz * 0.12 + (i as f32 % 2.0 - 0.5) * 36.0; // y, staggered rows
            out[o + 2] = c * rz; // z
            out[o + 3] = TILT_X * (0.4 + depth * 0.6); // rot_x
            out[o + 4] = -s * 32.0 + TILT_Y; // rot_y: cards turn toward the viewer
            out[o + 5] = 0.8 + 0.22 * depth; // scale
            out[o + 6] = 0.38 + 0.62 * depth; // opacity
        }

        // Headline warp: rare glitch bursts, hover raises the rate.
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
