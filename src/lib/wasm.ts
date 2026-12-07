/** Typed wrapper around the hand-written `hero_fx.wasm` exports (no wasm-bindgen glue). */
interface HeroFxExports {
  memory: WebAssembly.Memory;
  init(nCards: number, seed: number): void;
  step(dt: number, px: number, py: number, warp: number, rx: number, rz: number, kick: number): void;
  cards_ptr(): number;
  strips_ptr(): number;
  strips_len(): number;
  card_stride(): number;
}

export interface StepInput {
  dt: number;
  /** pointer in [-1, 1] relative to the hero */
  px: number;
  py: number;
  /** 0..1 headline warp intensity */
  warp: number;
  /** orbit radii in px */
  rx: number;
  rz: number;
  /** angular impulse (rad/s) from dragging */
  kick: number;
}

export interface HeroFx {
  step(i: StepInput): void;
  /** x, y, z (px), rotX, rotY (deg), scale, opacity per card. Re-read every frame: memory may grow. */
  cards(): Float32Array;
  strips(): Float32Array;
  stride: number;
}

const WASM_URL = "/wasm/hero_fx.wasm";

export async function loadHeroFx(nCards: number): Promise<HeroFx> {
  const res = await fetch(WASM_URL);
  if (!res.ok) throw new Error(`hero_fx.wasm: HTTP ${res.status}`);

  let instance: WebAssembly.Instance;
  if (typeof WebAssembly.instantiateStreaming === "function") {
    ({ instance } = await WebAssembly.instantiateStreaming(res.clone(), {}).catch(async () =>
      WebAssembly.instantiate(await res.arrayBuffer(), {}),
    ));
  } else {
    ({ instance } = await WebAssembly.instantiate(await res.arrayBuffer(), {}));
  }

  const x = instance.exports as unknown as HeroFxExports;
  const stride = x.card_stride();
  const cardCount = Math.min(nCards, 12);
  x.init(cardCount, (Math.random() * 0xffffffff) >>> 0);

  return {
    stride,
    step: ({ dt, px, py, warp, rx, rz, kick }) => x.step(dt, px, py, warp, rx, rz, kick),
    cards: () => new Float32Array(x.memory.buffer, x.cards_ptr(), cardCount * stride),
    strips: () => new Float32Array(x.memory.buffer, x.strips_ptr(), x.strips_len()),
  };
}
