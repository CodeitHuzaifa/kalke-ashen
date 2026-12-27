const $ = (id) => document.getElementById(id),
  T = THREE,
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(52, 1, 0.05, 80);
const renderer = new T.WebGLRenderer({ canvas: $("world"), antialias: true });
scene.background = new T.Color(0xffefce);
const sun = new T.DirectionalLight(0xffe4bc, 2.1);
sun.position.set(6, 10, 5);
scene.add(sun, new T.HemisphereLight(0xfff9ed, 0xffd3ac, 1.8));
const cube = new T.BoxGeometry(),
  round = new T.SphereGeometry(0.5, 12, 9),
  disc = new T.CylinderGeometry(0.5, 0.5, 1, 16),
  mats = {};
function group(parent, x, y, z) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
function shape(p, x, y, z, w, h, d, c, geo = cube) {
  const m = new T.Mesh(
    geo,
    (mats[c] ??= new T.MeshLambertMaterial({ color: c, flatShading: true })),
  );
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  p.add(m);
  return m;
}
const box = (...a) => shape(scene, ...a),
  wood = 0x87452a,
  dark = 0x402820,
  cream = 0xffedba,
  green = 0x135948,
  black = 0x221e26;
function sign(p, x, y, z, w, h, text, bg = "#104b40", fg = "#fff0b8") {
  let el = document.createElement("canvas");
  el.width = 768;
  el.height = Math.round((768 * h) / w);
  let ctx = el.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, el.height);
  ctx.strokeStyle = ctx.fillStyle = fg;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 748, el.height - 20);
  ctx.font = "bold " + el.height * 0.56 + 'px "Nirmala UI",sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 384, el.height * 0.55, 710);
  let tex = new T.CanvasTexture(el);
  tex.colorSpace = T.SRGBColorSpace;
  let m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tex }),
  );
  p.add(m);
  m.position.set(x, y, z);
  return m;
}
function shadow(p, w, d) {
  let m = shape(p, 0, 0.012, 0, w, 0.01, d, 0, disc);
  m.material = new T.MeshBasicMaterial({
    color: 0x29170d,
    transparent: true,
    opacity: 0.23,
  });
  return m;
}
function person(x, z, color, hero = false) {
  let g = group(scene, x, 0, z),
    skin = 0xc17947;
  shadow(g, 1.12, 0.68);
  const limbs = [];
  for (let s of [-1, 1]) {
    let l = group(g, s * 0.14, 0.78, 0);
    shape(l, 0, -0.34, 0, 0.23, 0.67, 0.27, 0x233851);
    shape(l, 0, -0.68, 0.055, 0.24, 0.16, 0.39, dark);
    let arm = group(g, s * 0.36, 1.3, 0);
    shape(arm, 0, -0.13, 0, 0.19, 0.34, 0.29, color);
    shape(arm, 0, -0.39, 0.02, 0.155, 0.32, 0.19, skin);
    shape(arm, 0, -0.56, 0.045, 0.2, 0.23, 0.22, skin, round);
    limbs.push(l, arm);
    if (hero && s === 1) {
      shape(arm, 0.03, -0.67, 0.06, 0.09, 0.46, 0.59, 0x187ac2);
      shape(arm, 0.03, -0.43, 0.06, 0.06, 0.03, 0.54, cream);
    }
  }
  shape(g, 0, 1.07, 0, 0.57, 0.67, 0.39, color);
  shape(g, 0, 1.44, 0, 0.22, 0.2, 0.22, skin);
  shape(g, 0, 1.74, 0, 0.65, 0.67, 0.61, skin, round);
  shape(g, 0, 1.94, -0.05, 0.71, 0.44, 0.68, black, round);
  shape(g, 0, 1.79, -0.19, 0.66, 0.48, 0.35, black, round);
  shape(g, -0.15, 2, 0.18, 0.46, 0.22, 0.27, black, round).rotation.z = 0.23;
  for (let s of [-1, 1]) {
    shape(g, s * 0.31, 1.72, 0, 0.12, 0.17, 0.1, skin, round);
    shape(g, s * 0.125, 1.75, 0.284, 0.052, 0.082, 0.034, black, round);
    shape(g, s * 0.129, 1.825, 0.263, 0.12, 0.023, 0.033, black).rotation.z =
      -s * 0.1;
  }
  shape(g, 0, 1.685, 0.307, 0.085, 0.09, 0.08, skin, round);
  shape(
    g,
    0,
    1.61,
    0.266,
    hero ? 0.115 : 0.27,
    hero ? 0.026 : 0.07,
    0.045,
    dark,
  );
  if (hero) {
    for (let s of [-1, 1])
      shape(g, 0, 1.095, s * 0.21, 0.079, 0.82, 0.04, dark).rotation.z = 0.67;
    shape(g, -0.28, 0.86, -0.145, 0.32, 0.37, 0.34, wood);
    shape(g, -0.28, 0.92, -0.325, 0.35, 0.19, 0.045, dark);
    shape(g, -0.28, 0.86, -0.355, 0.065, 0.065, 0.02, cream);
  }
  g.limbs = limbs;
  return g;
}
for (let i = -6; i < 6; i++)
  for (let j = -5; j < 5; j++)
    box(
      i * 1.5 + 0.75,
      -0.065,
      j * 1.5 + 0.75,
      1.49,
      0.13,
      1.49,
      (i + j) % 2 ? 0xd6c69e : 0xe6d8b8,
    );
box(0, -0.2, 0, 18, 0.22, 15, 0x817f6f);
for (let a of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) {
  let g = group(scene, 0, 0, 0);
  g.rotation.y = a;
  let side = Math.abs(a) === Math.PI / 2,
    d = side ? -9 : -7.5,
    w = side ? 15 : 18;
  shape(g, 0, 3, d, w, 0.1 + 6, 0.16, 0xffe6b4);
  shape(g, 0, 1.03, d + 0.1, w, 2.06, 0.11, 0x5da597);
  shape(g, 0, 2.1, d + 0.16, w, 0.11, 0.1, green);
  shape(g, 0, 0.14, d + 0.16, w, 0.28, 0.08, dark);
  for (let x of side ? [-5, 0, 5] : [-7, 7]) {
    shape(g, x, 3, d + 0.19, 2.83, 3.37, 0.15, wood);
    shape(g, x, 3, d + 0.29, 2.56, 3.15, 0.05, 0x9ce4ed);
    for (let k = -2; k <= 2; k++)
      shape(g, x + k * 0.48, 3, d + 0.36, 0.05, 3.17, 0.05, green);
    for (let y of [1.85, 3, 4.1])
      shape(g, x, y, d + 0.39, 2.68, 0.08, 0.07, dark);
    shape(g, x, 1.33, d + 0.31, 3, 0.12, 0.52, wood);
  }
}
box(0, 6, 0, 18, 0.15, 15, cream);
const fans = [];
for (let x of [-4, 4])
  for (let z of [-3, 3]) {
    box(x, 5.5, z, 0.07, 1, 0.07, dark);
    let fan = group(scene, x, 5, z);
    fans.push(fan);
    shape(fan, 0, 0, 0, 0.36, 0.24, 0.36, green, disc);
    for (let i = 0; i < 3; i++) {
      let blade = group(fan, 0, 0, 0);
      blade.rotation.y = i * 2.094;
      shape(blade, 0.8, 0, 0, 1.36, 0.06, 0.28, green);
    }
  }
sign(scene, 0, 4.84, -7.25, 7.6, 1.02, "আজবপুর পৌরসভা");
box(0, 3.49, -7.28, 2.6, 1.39, 0.08, green);
box(-0.12, 3.49, -7.2, 0.92, 0.92, 0.08, 0xee2436, round);
const names = ["আবেদন", "যাচাই", "অনুমোদন", "ফটোকপি"],
  spots = [
    [-5, -4.55],
    [0, -4.55],
    [5, -4.55],
    [-6, 3],
  ],
  bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const obstacles = [];
function block(x, z, w, d) {
  obstacles.push([x, z, w / 2 + 0.34, d / 2 + 0.34]);
}
spots.forEach(([x, z], i) => {
  let g = group(scene, x, 0, z);
  block(x, z, 3.6, 1.36);
  shape(g, 0, 0.58, 0, 3.6, 1.16, 1.36, wood);
  shape(g, 0, 1.16, 0, 3.82, 0.13, 1.55, dark);
  for (let s of [-1, 1])
    shape(g, s * 1.65, 0.55, 0.69, 0.11, 1.1, 0.04, 0xc58342);
  sign(
    g,
    0,
    0.63,
    0.71,
    2.52,
    0.69,
    (i < 3 ? bn(i + 1) + " • " : "") + names[i],
  );
  for (let k = 0; k < 6; k++)
    shape(
      g,
      1.12,
      1.27 + k * 0.078,
      0,
      0.7,
      0.075,
      0.54,
      [cream, 0xbf6340, 0xd7a24d][k % 3],
    ).rotation.y = Math.sin(k) * 0.16;
  shape(g, -0.69, 1.24, 0.25, 0.54, 0.02, 0.53, cream);
  shape(g, -1.22, 1.36, 0.1, 0.19, 0.26, 0.19, cream, disc);
  shape(g, -1.22, 1.495, 0.1, 0.16, 0.012, 0.16, wood, disc);
  if (i < 3) {
    person(x, z - 0.95, [0xedb2be, 0xa4cde2, 0xeae2bd][i]);
    block(x, z - 0.96, 0.65, 0.7);
  } else {
    shape(g, 0, 1.55, 0, 1.36, 0.67, 0.9, 0xbfcac5);
    shape(g, 0, 1.89, 0, 1.4, 0.12, 0.93, black);
    shape(g, 0, 1.57, 0.46, 0.8, 0.16, 0.03, black);
  }
});
for (let x of [-4, 4]) {
  sign(
    scene,
    x,
    3.52,
    -7.24,
    2.9,
    0.8,
    x < 0 ? "ঘুষ দেওয়া নিষেধ" : "চা বিরতি • ৫ মিনিট",
    "#922b20",
  );
}
for (let x of [-7.8, 7.8])
  for (let z of [-2, 5]) {
    block(x, z, 0.8, 0.8);
    box(x, 0.38, z, 0.82, 0.76, 0.82, 0xaa4e28, disc);
    for (let k = 0; k < 8; k++)
      box(
        x + 0.34 * Math.sin(k * 2),
        1.08,
        z + 0.34 * Math.cos(k * 2),
        0.33,
        1.32,
        0.43,
        k % 2 ? 0x498245 : 0x206744,
        round,
      ).rotation.z = -0.54 * Math.sin(k * 2);
  }
for (let x of [-3, 3]) {
  block(x, 0, 2.6, 0.65);
  box(x, 0.52, 0, 2.6, 0.16, 0.65, wood);
  box(x, 0.99, 0.29, 2.6, 0.58, 0.1, wood);
  for (let s of [-1, 1]) box(x + s, 0.27, 0, 0.12, 0.54, 0.53, dark);
}
const hero = person(0, 3, 0xffb310, true);
const marker = group(scene, 0, 0, 0);
shape(
  marker,
  0,
  0,
  0,
  0.62,
  0.63,
  0.62,
  0xffb000,
  new T.ConeGeometry(0.5, 1, 4),
).rotation.x = Math.PI;
const ring = new T.Mesh(
  new T.RingGeometry(0.73, 0.83, 40),
  new T.MeshBasicMaterial({ color: 0xffab00, side: T.DoubleSide }),
);
ring.rotation.x = -Math.PI / 2;
scene.add(ring);
const panel = $("panel"),
  pos = hero.position,
  keys = new Set(),
  stick = $("stick");
let state = "menu",
  step = 0,
  seconds = 60,
  limit = 60,
  yaw = 0,
  zoom = 5,
  joyX = 0,
  joyZ = 0,
  phase = 0,
  notice = "",
  until = 0,
  route = [0, 3, 1, 2],
  sound = true,
  audio;
function beep(freq) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.frequency.value = freq;
  g.gain.value = 0.075;
  g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.16);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.17);
}
function resetInput() {
  keys.clear();
  joyX = joyZ = 0;
  stick.firstChild.style.transform = "";
}
function popup(title, body, buttons) {
  panel.innerHTML = "<h2>" + title + "</h2>" + body;
  buttons.forEach(([label, action], i) => {
    let b = document.createElement("button");
    b.textContent = label;
    if (!i) b.className = "gold";
    b.onclick = () => {
      panel.close();
      action();
    };
    panel.append(b);
  });
  panel.showModal();
}
const noop = () => {};
function options() {
  popup(
    "সেটিংস",
    '<p>ক্যামেরার দূরত্ব</p><select id="view"><option value="3">কাছে</option><option value="5">মাঝারি</option><option value="8">দূরে</option></select>',
    [
      [
        "শব্দ • " + (sound ? "চালু" : "বন্ধ"),
        () => {
          sound = !sound;
          beep(500);
          options();
        },
      ],
      ["ফিরে যান", noop],
    ],
  );
  $("view").value = zoom;
  $("view").onchange = (e) => (zoom = +e.target.value);
}
$("settings").onclick = options;
$("help").onclick = () =>
  popup(
    "কীভাবে খেলবেন",
    "<p>হলুদ তীর দেখে কাউন্টারের কাছে যান। E বা কথা বলুন চাপুন। ফটোকপি করে তিনটি সিল নিলেই জয়!</p><p>WASD / ↑ ↓ ← → অথবা জয়স্টিক দিয়ে হাঁটুন। স্ক্রিন টেনে চারপাশ দেখুন। Shift ধরে দৌড়ান। C দিয়ে ক্যামেরা বদলান। Esc দিয়ে থামুন।</p>",
    [["বুঝেছি", noop]],
  );
$("mode").onclick = () => {
  limit = limit === 60 ? 30 : 60;
  $("mode").textContent = "সময় · " + bn(limit) + " সেকেন্ড";
};
$("version").onclick = () =>
  popup(
    "আপডেট",
    "<p>২৭ ডিসেম্বর ২০২৬ • v0.2</p>থ্রিডি অফিস, হাঁটা ও দৌড়, টাচ কন্ট্রোল, ফটোকপি আর দুই রকম সময়সীমা।<p>v0.1 • প্রথম কাউন্টার গেম</p>",
    [["ঠিক আছে", noop]],
  );
function show(s) {
  resetInput();
  state = s;
  $("menu").hidden = s !== "menu";
  $("hud").hidden = s === "menu";
  marker.visible = ring.visible = s !== "menu";
}
function home() {
  show("menu");
  pos.set(0, 0, 3);
  hero.rotation.y = -0.34;
  hero.limbs.forEach((l) => (l.rotation.x = 0));
}
function start() {
  show("play");
  step = yaw = until = 0;
  seconds = limit;
  pos.set(0, 0, 4.9);
  hero.rotation.y = Math.PI;
  beep(420);
}
$("start").onclick = start;
function pause() {
  if (state !== "play") return;
  show("pause");
  popup("একটু চা বিরতি", "", [
    ["চালিয়ে যান", () => show("play")],
    ["আবার শুরু", start],
    ["মেনু", home],
  ]);
}
$("pause").onclick = pause;
panel.oncancel = (e) => {
  if (state !== "menu") {
    e.preventDefault();
    panel.close();
    if (state === "pause") show("play");
    else home();
  }
};
function end(win) {
  show("end");
  beep(win ? 940 : 122);
  popup(
    win ? "ফাইল পাস!" : "কালকে আসেন!",
    win
      ? "আজই কাজ হয়ে গেল! সময় লেগেছে " +
          bn(Math.ceil(limit - seconds)) +
          " সেকেন্ড।"
      : "অফিস বন্ধ। স্যার বাসায় চলে গেছেন।",
    [
      ["আবার খেলুন", start],
      ["মেনু", home],
    ],
  );
}
function target() {
  let [x, z] = spots[route[step]];
  return new T.Vector3(x, 0, z + 1.55);
}
function use() {
  if (state !== "play") return;
  if (target().distanceTo(pos) > 1.95) {
    notice = "হলুদ বৃত্তের কাছে যান";
    beep(160);
  } else {
    notice = [
      "সিল পেলেন! ফটোকপি আনেন।",
      "কপি রেডি! এবার যাচাই।",
      "আর একটা সিল বাকি!",
    ][step++];
    if (step === 4) return end(true);
    beep(550);
  }
  until = performance.now() + 1350;
}
$("use").onclick = use;
onkeydown = (e) => {
  if (e.repeat || panel.open || state !== "play") return;
  keys.add(e.code);
  if (e.code === "Escape" || e.code === "KeyP") pause();
  if (e.code === "KeyE" || e.code === "Space") {
    e.preventDefault();
    use();
  }
  if (e.code === "KeyC") zoom = zoom === 5 ? 8 : zoom === 8 ? 3 : 5;
};
onkeyup = (e) => keys.delete(e.code);
onblur = pause;
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId);
  stick.onpointermove(e);
};
stick.onpointermove = (e) => {
  if (!stick.hasPointerCapture(e.pointerId)) return;
  const r = stick.getBoundingClientRect(),
    x = e.clientX - r.left - r.width / 2,
    z = e.clientY - r.top - r.height / 2,
    n = Math.max(40, Math.hypot(x, z));
  joyX = x / n;
  joyZ = z / n;
  stick.firstChild.style.transform =
    "translate(" + joyX * 36 + "px," + joyZ * 36 + "px)";
};
stick.onlostpointercapture = resetInput;
let lastX;
$("world").onpointerdown = (e) => {
  lastX = e.clientX;
  $("world").setPointerCapture(e.pointerId);
};
$("world").onpointermove = (e) => {
  if ($("world").hasPointerCapture(e.pointerId)) {
    yaw -= (e.clientX - lastX) * 0.008;
    lastX = e.clientX;
  }
};
const clamp = T.MathUtils.clamp;
function move(axis, v) {
  let old = pos[axis];
  pos[axis] = clamp(
    old + v,
    axis === "x" ? -8.1 : -6.7,
    axis === "x" ? 8.1 : 6.7,
  );
  if (
    obstacles.some(
      ([x, z, w, d]) => Math.abs(pos.x - x) < w && Math.abs(pos.z - z) < d,
    )
  )
    pos[axis] = old;
}
function pressed(a, b) {
  return +(keys.has(a) || keys.has(b));
}
function play(dt, t) {
  seconds -= dt;
  if (seconds <= 0) return end(false);
  let x = joyX + pressed("KeyD", "ArrowRight") - pressed("KeyA", "ArrowLeft"),
    z = joyZ + pressed("KeyS", "ArrowDown") - pressed("KeyW", "ArrowUp");
  let c = Math.cos(yaw),
    s = Math.sin(yaw),
    n = Math.hypot(x, z),
    speed =
      ((keys.has("ShiftLeft") || keys.has("ShiftRight") ? 6 : 4) * dt) /
      Math.max(n, 1);
  if (n > 0.05) {
    hero.rotation.y = Math.atan2(x, z) + yaw;
    move("x", (x * c + z * s) * speed);
    move("z", (z * c - x * s) * speed);
    phase += dt * 12;
  }
  hero.limbs.forEach(
    (l, i) =>
      (l.rotation.x =
        n > 0.05 ? Math.sin(phase) * [0.56, -0.38, -0.56, 0.25][i] : 0),
  );
  let goal = target(),
    d = goal.distanceTo(pos),
    delta = goal.clone().sub(pos);
  ring.position.copy(goal);
  ring.position.y = 0.025;
  marker.position.copy(goal);
  marker.position.y = 1.94 + 0.12 * Math.sin(t * 0.006);
  marker.rotation.y = t * 0.003;
  let angle = Math.atan2(delta.x, -delta.z) + yaw;
  let arrow = "↑↗→↘↓↙←↖"[((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8];
  $("stats").textContent =
    "◷ " + bn(Math.ceil(seconds)) + "　সিল " + bn([0, 1, 1, 2][step]) + "/৩";
  $("task").textContent =
    names[route[step]] +
    "　" +
    (d < 1.95 ? "✓" : arrow + " " + bn(Math.ceil(d)) + " মি");
  $("hint").textContent =
    t < until
      ? notice
      : d < 1.95
        ? "E • কথা বলুন"
        : matchMedia("(pointer:coarse)").matches
          ? "টেনে ক্যামেরা ঘোরান"
          : "WASD • হাঁটুন　 Shift • দৌড়　 C • ক্যামেরা";
  $("use").style.opacity = d < 1.95 ? 1 : 0.72;
  let dist = Math.min(
    zoom,
    (8.45 - Math.sign(s) * pos.x) / (Math.abs(s) || 0.001),
    (6.95 - Math.sign(c) * pos.z) / (Math.abs(c) || 0.001),
  );
  camera.position.set(pos.x + s * dist, 2.85 + dist * 0.32, pos.z + c * dist);
  const ahead = Math.min(1.25, dist * 0.38);
  camera.lookAt(pos.x - s * ahead, dist < 1.5 ? 0.45 : 1.05, pos.z - c * ahead);
}
onresize = () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
};
onresize();
home();
let last = performance.now();
function frame(t) {
  let dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  fans.forEach((f) => (f.rotation.y = t * 0.002));
  if (state === "menu") {
    let portrait = camera.aspect < 1;
    camera.position.set(
      0.4 * Math.sin(t * 0.00045),
      1.75,
      portrait ? 6.94 : 6.36,
    );
    camera.lookAt(
      portrait ? 0 : -camera.aspect * 0.94,
      portrait ? 0.74 : 1.18,
      3,
    );
  } else if (state === "play") play(dt, t);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
