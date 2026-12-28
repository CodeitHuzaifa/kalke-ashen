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
  green = 0x253c78,
  black = 0x221e26;
function sign(p, x, y, z, w, h, text, bg = "#203771", fg = "#fff0b8") {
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
  shape(g, 0, 3, d, w, 0.1 + 6, 0.16, 0xffe8cc);
  shape(g, 0, 1.03, d + 0.1, w, 2.06, 0.11, 0x7897cd);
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
box(0, 3.49, -7.28, 2.6, 1.39, 0.08, 0x006a4e);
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
const clerks = [];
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
    clerks.push(person(x, z - 0.95, [0xedb2be, 0xa4cde2, 0xeae2bd][i]));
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
// The tea stall doubles as the unofficial information desk.
names.push("চায়ের দোকান");
spots.push([5.9, 3]);
block(5.9, 3, 2.8, 1.2);
const tea = group(scene, 5.9, 0, 3);
shape(tea, 0, 0.55, 0, 2.8, 1.1, 1.2, green);
shape(tea, 0, 1.12, 0, 2.95, 0.13, 1.3, wood);
sign(tea, 0, 0.55, 0.62, 2.48, 0.76, "মামার চা", "#972b22");
for (let i = -4; i <= 4; i++)
  shape(
    tea,
    i * 0.33,
    2.76,
    0,
    0.33,
    0.22,
    1.62,
    i % 2 ? cream : 0xc62925,
  ).rotation.x = 0.14;
for (let a of [-1, 1]) shape(tea, a * 1.32, 1.86, 0, 0.08, 1.7, 0.08, dark);
for (let i = 0; i < 4; i++) {
  shape(tea, 0.15 + i * 0.27, 1.31, 0.21, 0.19, 0.26, 0.19, cream, disc);
  shape(tea, 0.15 + i * 0.27, 1.445, 0.21, 0.15, 0.01, 0.15, wood, disc);
}
shape(tea, -0.79, 1.45, 0, 0.63, 0.57, 0.63, 0x798281, round);
shape(tea, -0.79, 1.74, 0, 0.41, 0.08, 0.41, black, disc);
shape(tea, -0.44, 1.55, 0, 0.12, 0.44, 0.12, 0x798281, disc).rotation.z = -0.82;
person(5.9, 2, 0xee6242);
block(5.9, 2, 0.7, 0.6);
const visitors = [
  // name, business, line, safe answer, gamble, lucky outcome, unlucky outcome, outfit
  [
    "এক মিনিট ভাই",
    "ট্রেড লাইসেন্স",
    "ভাই একটু ঢুকি? খালি একটা সই। এই যে বাকি এগারোটা ফাইল, এগুলা আমার ভাইদের।",
    "এক ভাই, এক ফাইল।",
    "আপনি যান, গুনতেছি।",
    "এগারো ভাইয়ের কেউই কলম আনে নাই!",
    "বারো নম্বর ভাইও হাজির। উনার আবার যমজ!",
    0xd14938,
  ],
  [
    "লাইন বুকিং চাচা",
    "পেনশনের কাগজ",
    "এইখানে আমার ছাতা ছিল। ছাতার পরেই আমি। আমার পরে আমার শালা।",
    "ছাতার টোকেনটা দেখান।",
    "ছাতারে আগে ডাকেন!",
    "ছাতা উত্তর দেয় নাই। আপনার ডাক পড়ছে!",
    "চাচা ছাতার হাতল থেকে টোকেন বের করলেন।",
    0xece3c9,
  ],
  [
    "রিলস রাফি",
    "জন্মসনদ",
    "ভাই, একটু মন খারাপ করে দাঁড়ান। থাম্বনেইল দিব ‘১৯ বছর পর জানলাম আমি জন্মাই নাই!’",
    "ভাই, আমার মুখটা ব্লার কইরেন।",
    "এক টেকেই পারব!",
    "ক্যামেরা অন ছিল না। ভাই লজ্জায় সরে গেল।",
    "উনি বললেন ‘ন্যাচারাল হয় নাই’। আরও সাত টেক!",
    0x9b53bd,
  ],
  [
    "ফর্ম বিশেষজ্ঞ",
    "নাম সংশোধন",
    "ফর্মে লিখছে ‘বড় হাতের অক্ষর’। আমি তো ডান হাতেই লিখছি। এর চেয়ে বড় হাত কই পাই?",
    "ইংরেজি ক্যাপিটাল লিখেন।",
    "ভাই, হাত দুইটা মাপি?",
    "হাসতে হাসতে আপনাকে আগে যেতে দিলেন।",
    "ফিতা আনতে গেলেন। ফাইলটা আপনার হাতে।",
    0x249ac1,
  ],
  [
    "গ্রুপ অ্যাডমিন",
    "ঠিকানা বদল",
    "আমাদের এলাকার সবাই মিলে আসছি। ভোট দিতেছি কার ফাইল আগে যাবে। আপনাকেও গ্রুপে ঢুকাই?",
    "পোলের রেজাল্টটা দেখান।",
    "আমার মার্কা চায়ের কাপ!",
    "চা বিরতির আগেই নিরঙ্কুশ জয়!",
    "ভোট সমান। এখন রানঅফ।",
    0x308763,
  ],
  [
    "ভয়েস নোট আপা",
    "ওয়ারিশ সনদ",
    "দাঁড়ান, আম্মু ছোট একটা ভয়েস পাঠাইছে। কার নাম বাদ পড়ছে শুনে নিই। মাত্র আট মিনিট।",
    "শেষের দশ সেকেন্ড শুনেন।",
    "ডাবল স্পিডে দেন!",
    "প্রথম লাইনেই বললেন ‘আগেরটা ভুল, শুনিস না’।",
    "শেষে বললেন ‘বাকিটা পরের ভয়েসে বলি’।",
    0xdd477e,
  ],
  [
    "প্রিন্টার পলাশ",
    "ডুপ্লিকেট সনদ",
    "ভাই ফটোকপিটা একটু ধরেন। কোনটা আসল বুঝি না। দুইটাতেই লিখছে ‘অবিকল নকল’।",
    "যেটায় চায়ের দাগ ওইটা দেখেন।",
    "উল্টা করে আলোয় ধরি?",
    "পেছনে বাজারের লিস্ট। আসলটা পাওয়া গেছে!",
    "দুইটার পেছনেই আলু দুই কেজি।",
    0x4059b0,
  ],
  [
    "বিসিএস বাপ্পী",
    "চারিত্রিক সনদ",
    "ভাই একটা প্রশ্ন। এই লাইনে আমার সামনে পাঁচজন, পেছনে তিনজন। ট্রেন কখন ছাড়বে?",
    "আগে অপশন দেন।",
    "উত্তর ঘ, কোনোটিই নয়!",
    "উত্তর মিলছে! ভাই নোট করতে সরে গেল।",
    "ব্যাখ্যাসহ উত্তর চাইছে।",
    0xee7e35,
  ],
  [
    "পুরান খেলোয়াড়",
    "হোল্ডিং ট্যাক্স",
    "বাবা, এই বেঞ্চ যখন গাছ ছিল তখন থেকে আসি। তুমি নতুন?",
    "চাচা, শর্টকাটটা বলেন।",
    "চাচা, বেঞ্চের বয়স কত?",
    "চাচা বললেন ‘গুনে আসি’। লাইন ফাঁকা!",
    "চাচা শুরু করলেন ‘তখন দেশ মাত্র স্বাধীন হইছে…’",
    0x789aaa,
  ],
  [
    "সেলফি সুমন",
    "ছবি পরিবর্তন",
    "পাসপোর্ট সাইজ ছবি চাইছে। পাসপোর্টের পাশে দাঁড়ায়া তুলছি। এখন বলে পাসপোর্ট কাটেন।",
    "ভাই, ছবিটা ক্রপ করেন।",
    "পাসপোর্টটা সরায়া তুলি?",
    "প্রথমবারেই ছবি পাস!",
    "এখন বলে ‘ভাই, পোর্ট্রেট মোডে আরেকটা’।",
    0xdcb945,
  ],
  [
    "রেফারেন্স ভাই",
    "দোকানের অনুমতি",
    "স্যার আমারে চেনে। গতবার বলছিলেন, ‘আপনারে যেন আর না দেখি’।",
    "দূর থেইকা সালাম দেন।",
    "স্যারকে ডাকি?",
    "ভাই ফাইল দিয়ে মুখ ঢেকে পালাইলেন।",
    "স্যারও চিনলেন। এখন দুইজনের গল্প শেষ হয় না।",
    0x079c96,
  ],
  [
    "টোকেন তানিয়া",
    "নাগরিক সনদ",
    "আমার টোকেন ০৯। উল্টায় ধরলে ৬০। দুইবারই ডাক মিস করছি।",
    "কাউন্টারে নম্বরটা মিলাই।",
    "এবার সোজা ধরে থাকেন!",
    "০৯ চলে গেছে। আপনার পালা!",
    "স্ক্রিনটাই উল্টা লাগানো ছিল।",
    0xb15065,
  ],
];
const crowd = visitors.map((v, i) => {
  const g = person(0, 0, v[7]);
  g.scale.setScalar(0.85 + 0.047 * (i % 5));
  if (i % 4 === 0) {
    shape(g, 0, 1.24, -0.27, 0.5, 0.65, 0.27, 0x293450);
    shape(g, 0, 1.11, -0.42, 0.42, 0.23, 0.08, wood);
  } else if (i % 4 === 1) {
    shape(g, 0, 2.08, 0, 0.69, 0.19, 0.67, cream, disc);
    shape(g, 0, 0.78, 0, 0.63, 0.54, 0.45, v[7]);
  } else if (i % 4 === 2) {
    shape(g, 0, 2.075, 0, 0.73, 0.17, 0.72, v[7], disc);
    shape(g, 0, 2.02, 0.34, 0.64, 0.06, 0.4, v[7]);
  } else {
    shape(g, 0, 1.52, -0.25, 0.75, 1.04, 0.52, v[7], round);
    shape(g, 0, 0.63, 0, 0.66, 1.07, 0.49, v[7]);
  }
  shape(g, 0.4, 0.66, 0, 0.08, 0.46, 0.54, i % 2 ? 0xba5724 : cream);
  g.visible = false;
  return { g, v, i };
});
let queues = [],
  pera = 0,
  risks = 0,
  cleared = 0;
function fillQueues() {
  pera = risks = cleared = 0;
  const pool = crowd.slice();
  for (const { g } of pool) g.visible = false;
  queues = [0, 1, 2].map((desk) => {
    const size = 3 + Math.floor(rng() * 2),
      x = (desk - 1) * 5.47;
    const people = Array.from({ length: size }, (_, j) => {
      const [npc] = pool.splice(Math.floor(rng() * pool.length), 1);
      const { g } = npc;
      g.visible = true;
      g.position.set(x + (j % 2 ? 0.09 : -0.09), 0, -3.15 + j * 1.04);
      g.rotation.y = Math.PI;
      return npc;
    });
    return { people, x, tail: -3.15 + size * 1.04, done: false, elapsed: 0 };
  });
}
function activeLine() {
  const q = queues[currentDesk()];
  return q && !q.done ? q : null;
}
function animateLines(dt, t) {
  for (const q of queues) {
    if (q.done) q.elapsed += dt;
    q.people.forEach(({ g, i }, j) => {
      if (!g.visible) return;
      const move = q.elapsed - j * 0.16;
      if (!q.done || move <= 0) {
        g.rotation.y = Math.PI + 0.24 * Math.sin(t * 0.002 + i);
        g.limbs[1].rotation.x = 0.28 * Math.sin(t * 0.003 + i);
        g.limbs[0].rotation.x = g.limbs[2].rotation.x = 0;
        return;
      }
      const dir = q.x < 0 ? -1 : 1;
      g.rotation.y = (dir * Math.PI) / 2;
      g.position.x = q.x + dir * move * 3.4;
      g.limbs[0].rotation.x = 0.55 * Math.sin(move * 19);
      g.limbs[2].rotation.x = -g.limbs[0].rotation.x;
      if (move > 0.53) g.visible = false;
    });
  }
}
function joinLine(q) {
  const id = q.people.at(-1).i;
  if (id === 2) return film(q);
  if (id === 0) return bell(q);
  if (id === 1) return reserve(q);
  const { v, g } = q.people.at(-1);
  g.rotation.y = 0;
  show("queue");

  const wait = q.people.length - 1;
  function resolve(tea) {
    const cost = tea ? 0 : wait;
    if (tea) {
      if (!pay(price.tea)) return resolve(false);
      teas++;
      cue("tea");
    }
    q.done = true;
    cleared++;
    if (currentDesk() === 2) chase();
    pera += Math.min(cost, Math.ceil(seconds));
    seconds -= cost;
    show("play");
    if (seconds <= 0) return end(false);
    if (currentDesk() === 2) return;
    stamp(tea ? "চা পাস!" : "−" + bn(cost) + " সেঃ", tea);
  }
  popup(v[0], "", [
    ["অপেক্ষা " + bn(wait) + " সেঃ", () => resolve(false)],
    ["চা খাওয়ান ৳৭", () => resolve(true)],
  ]);
  panel.querySelectorAll("button")[1].disabled = wallet < price.tea;
  speak("line", visitors.indexOf(v));
}
const hero = person(0, 3, 0xff552a, true);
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
  route = [],
  sound = true,
  audio;
const clips = {},
  captions = [
    [
      "স্যার পাঁচ মিনিট আগে চা খাইতে গেছেন!",
      "অনলাইনে দিছেন? প্রিন্ট কই?",
      "ফাইলটা সিঙ্গারার নিচে দেখেন।",
      "আপনার ছবি কই? সেলফি চলবে না!",
      "নাটক চলে, সার্ভার চলে না!",
      "কলমটা কে নিল রে ভাই?",
      "শার্ট মিলছে, নাম মিলে নাই!",
      "কপিরও একটা কপি লাগবে!",
      "সিল নেন। কাউরে বইলেন না!",
      "অফিস বন্ধ! কালকে আসেন!",
      "আরে, আজকেই কাজ হইয়া গেল!",
    ],
    [
      "এক মিনিট ভাই! ফাইল মাত্র বারোটা!",
      "চাচার ছাতাও লাইনে দাঁড়ায়!",
      "ভাই রিলস বানায়, লাইন আগায় না!",
      "বড় হাতের অক্ষর! হাত মাপতেছে!",
      "লাইনে ভোট! মার্কা চায়ের কাপ!",
      "ছোট ভয়েস মেসেজ, মাত্র আট মিনিট!",
      "দুই কপিতেই চায়ের দাগ!",
      "লাইনে দাঁড়ায়া বিসিএস পরীক্ষা!",
      "বেঞ্চটা গাছ থাকতে চাচা আসছে!",
      "ছবি তুলতে আইসা ফটোশুট!",
      "স্যার চেনে! তাই ভাই পালায়!",
      "টোকেন নয়, না ষাট? উল্টা ধরছেন!",
    ],
  ];
let speech,
  voices = false;
try {
  voices = localStorage.getItem("ka-voices") === "yes";
} catch {}
const gains = {
  stamp: 0.82,
  paper: 0.45,
  coin: 0.36,
  tea: 0.63,
  pen: 0.38,
  bell: 0.36,
  sigh: 0.55,
};
function loadSounds() {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume().catch(() => {});
  for (const name of [
    ...Object.keys(gains),
    ...(voices ? ["office", "line", "sir", "news", "meme"] : []),
  ]) {
    if (clips[name]) continue;
    clips[name] = fetch("audio/" + name + ".mp3")
      .then((r) => r.arrayBuffer())
      .then((b) => audio.decodeAudioData(b))
      .catch(() => {
        delete clips[name];
      });
  }
}
let generation = 0;
function stopVoice() {
  generation++;
  speech?.stop();
  speech = null;
}
async function cue(name, index, rate = 1) {
  if (!sound || !audio) return;
  const isVoice = !(name in gains);
  if (isVoice && !voices) return;
  if (isVoice) stopVoice();
  const ticket = generation;
  const buffer = await clips[name];
  if (!buffer || !sound || (isVoice && ticket !== generation)) return;
  const source = audio.createBufferSource(),
    volume = audio.createGain();
  source.buffer = buffer;
  source.playbackRate.value = rate;
  volume.gain.value = isVoice ? 0.8 : gains[name];
  source.connect(volume).connect(audio.destination);
  if (!isVoice) {
    source.start();
    return;
  }
  speech = source;
  const span =
    name === "meme"
      ? 4
      : name === "sir" || name === "news"
        ? 4.5
        : isVoice
          ? 3
          : 2;
  source.start(0, index * span, span - 0.03);
}
function speak(name, i) {
  cue(name, i);
  if (sound && audio && voices) return;
  const strip = document.createElement("div");
  strip.className = "speech";
  strip.textContent = captions[name === "office" ? 0 : 1][i];
  panel.querySelector("h2").after(strip);
}
function stamp(text, good) {
  let el = $("reaction");
  el.textContent = text;
  el.style.color = good ? "#a5ff8d" : "#ffab83";
  el.animate(
    [
      {
        opacity: 0,
        transform: "translate(-50%,40%) scale(1.6) rotate(-12deg)",
      },
      { opacity: 1, offset: 0.18 },
      { opacity: 1, offset: 0.74 },
      { opacity: 0, transform: "translate(-50%,-60%) scale(.9) rotate(-5deg)" },
    ],
    { duration: 1050 },
  );
}

function resetInput() {
  keys.clear();
  joyX = joyZ = 0;
  stick.firstChild.style.transform = "";
}
function popup(title, body, buttons) {
  panel.classList.toggle("fast", state === "queue" || state === "talk");
  panel.innerHTML = "<h2>" + title + "</h2>" + body;
  buttons.forEach(([label, action], i) => {
    let b = document.createElement("button");
    b.textContent = label;
    if (!i) b.className = "gold";
    b.onclick = () => {
      stopVoice();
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
          if (sound) loadSounds();
          options();
        },
      ],
      [
        "পুরোনো কণ্ঠ • " + (voices ? "চালু" : "বন্ধ"),
        () => {
          voices = !voices;
          try {
            localStorage.setItem("ka-voices", voices ? "yes" : "no");
          } catch {}
          if (voices) loadSounds();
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
    "<p>তীর ধরে যান। ৩টি সিল নিন।</p><p>সবুজ নোট +৳২৫ • কপি ৳২<br>চা ৳৭ → +৩ সেকেন্ড<br>ঘুষ ৳১৫০ → সরাসরি সিল<br>পকেটমার +৳৩০ → −২ সেকেন্ড</p><small>WASD • হাঁটা　 E • কাজ<br>P • পকেট　 B • ঘুষ　 T • চা</small>",
    [["বুঝেছি", noop]],
  );
$("mode").onclick = () => {
  limit = limit === 60 ? 30 : 60;
  $("mode").textContent = "সময় · " + bn(limit) + " সেকেন্ড";
};
$("version").onclick = () =>
  popup("আপডেট", "<p>বাবুলকে জাগান, রুবির ফাইল চিনুন, মতিকে চায়ের আগেই ধরুন!</p>", [
    ["ঠিক আছে", noop],
  ]);
function show(s) {
  resetInput();
  state = s;
  $("menu").hidden = s !== "menu";
  $("hud").hidden = s === "menu";
  marker.visible = ring.visible = s !== "menu";
}
function home() {
  resetStories();
  limit = 60;
  $("mode").textContent = "সময় · ৬০ সেকেন্ড";
  stopVoice();
  show("menu");
  queues = [];
  notes.forEach((n) => (n.g.visible = false));
  crowd.forEach(({ g }) => (g.visible = false));
  pos.set(0, 0, 3);
  hero.rotation.y = -0.34;
  hero.limbs.forEach((l) => (l.rotation.x = 0));
}
function start() {
  stopVoice();
  loadSounds();
  show("play");
  step = yaw = until = 0;
  seconds = limit;
  newCase();
  fillQueues();
  cast();
  highlights = [];
  freshWallet();
  pos.set(0, 0, 2.65);
  hero.rotation.y = Math.PI;
  cue("paper");
}
$("start").onclick = () => run(1 + Math.floor(Math.random() * 4294967294));
function pause() {
  if (state !== "play") return;
  show("pause");
  popup("একটু চা বিরতি", "", [
    ["চালিয়ে যান", () => show("play")],
    ["আবার শুরু", () => run(seed, dayMode)],
    ["মেনু", home],
  ]);
}
$("pause").onclick = pause;
panel.oncancel = (e) => {
  if (mini) {
    e.preventDefault();
    return;
  }
  if (state === "queue" || state === "talk" || state === "challenge") {
    e.preventDefault();
    return;
  }
  if (state !== "menu") {
    e.preventDefault();
    panel.close();
    if (state === "pause") show("play");
    else home();
  }
};
// Weight, headline, clerk, errand, proof, comeback, retort
const incidents = [
  [
    5,
    "স্যার চায়ে",
    "স্যার চা খেতে গেছেন। যাওয়ার সময় বললেন, পাঁচ মিনিট পর কেউ আসলে বলবা পাঁচ মিনিট আগে গেছি।",
    4,
    "স্যারকে ডাকুন",
    "ওই যে, জানালা দিয়ে দেখা যায়!",
    "জানালায় পর্দা লাগানোর বাজেটটা এই জন্যই চাইছিলাম।",
  ],
  [
    4,
    "ডিজিটাল সেবা",
    "কাগজবিহীন অফিসের নতুন নিয়মটা পড়েন নাই? অনলাইনে জমা দিছেন, তার প্রমাণ দুই কপি প্রিন্ট কই?",
    3,
    "ফর্ম প্রিন্ট করুন",
    "স্যার, আপনার মেইলটা খোলেন",
    "ওহ, ইনবক্সে! আমি এতক্ষণ ক্যালকুলেটরে রিফ্রেশ দিতেছিলাম।",
  ],
  [
    3,
    "ফাইল গায়েব",
    "নীল ফাইল? শেষ দেখছি দুইটা সিঙ্গারার নিচে। চায়ের মামারে জিজ্ঞেস করেন, সিঙ্গারা কার টেবিলে গেছে।",
    4,
    "মামাকে জিজ্ঞেস করুন",
    "আপনার কনুইটা একটু সরাবেন?",
    "এই তো! গোল দাগটা কাপের, সিল ভাববেন না।",
  ],
  [
    3,
    "এক কপি কম",
    "দুই কপি ছবি আনছেন কেন? একটা ফাইলে, একটা রেজিস্টারে। আমারটা কই?",
    3,
    "ছবি কপি করুন",
    "খামের পেছনটা দেখেন",
    "এই ছবিতে তো হাসতেছেন! অফিসে আসার আগের ছবি, তাই না?",
  ],
  [
    4,
    "সার্ভার ডাউন",
    "সার্ভার ডাউন। ইউটিউব চলে, নাটক চলে, শুধু আপনার ফাইলটা চলে না। মামার ওয়াইফাইটা নেন তো।",
    4,
    "মামার হটস্পট নিন",
    "স্যার, ফ্লাইট মোডটা অফ করেন",
    "বিমান নামতেই ফাইল উড়ে গেল! সিল নেন।",
  ],
  [
    2,
    "কলম সংকট",
    "আমার কলমে লিখে রাখছিলাম ‘এই কলম নিবেন না’। এখন দেখি সাবধানবাণীসহ কলম গায়েব।",
    4,
    "মামার কলম ধার নিন",
    "কানের পাশে ওইটা কী?",
    "আচ্ছা! তাই তো ভাবি ফোন ধরলে কানে নীল দাগ পড়ে কেন।",
  ],
  [
    2,
    "বানানে গরমিল",
    "ফর্মে লিখছেন মোঃ, কার্ডে মোহাম্মদ। এই দুইজন যে একজন তার প্রমাণ কই?",
    3,
    "কার্ডের কপি আনুন",
    "দুই ছবির শার্টটাও তো এক!",
    "ঠিক আছে। সাক্ষীর নাম লিখলাম ‘নীল চেক শার্ট’।",
  ],
  [
    1,
    "কপিরও কপি",
    "মূল কাগজ রেখেই যান। তবে মূল কাগজ যে রেখে গেলেন তার একটা কপি লাগবে।",
    3,
    "রসিদ কপি করুন",
    "স্যার, একটা ছবি তুলে রাখি?",
    "তোলেন। ফিল্টার দিয়েন না, গতবার সিল গোলাপি হয়ে গেছিল।",
  ],
];
const files = [
  ["জন্মসনদ সংশোধন", [0, 1, 2]],
  ["হারানো সনদের নকল", [3, 1, 0, 2]],
  ["ঠিকানা পরিবর্তন", [1, 0, 2]],
  ["ট্রেড লাইসেন্স", [0, 3, 1, 2]],
  ["নামের বানান সংশোধন", [1, 3, 0, 2]],
];
let seals,
  visits,
  copies,
  teas,
  wins,
  fileTitle,
  events,
  detour,
  returning,
  lastCase,
  previous = [],
  zone,
  began,
  trips;
// Each clerk has a different shortcut. A miss sends the player on the usual errand.
const officerNames = ["ঘুমকাতুরে বাবুল", "খুঁতখুঁতে রুবি", "চা-পাগল মতি"];
const glasses = clerks[1];
for (const side of [-1, 1]) {
  shape(glasses, side * 0.129, 1.75, 0.3, 0.205, 0.14, 0.04, 0x293347);
  shape(glasses, side * 0.129, 1.75, 0.323, 0.158, 0.094, 0.02, 0xa8d5df);
}
shape(glasses, 0, 1.76, 0.32, 0.1, 0.025, 0.02, black);
shape(glasses, 0, 1.94, -0.39, 0.52, 0.52, 0.52, black, round);
shape(clerks[0], 0, 1.57, 0.19, 0.51, 0.27, 0.3, 0x867b74, round);
shape(clerks[2], 0, 2.05, 0, 0.7, 0.19, 0.66, cream, disc);
const deskStamps = clerks.map((p, i) => {
  const g = group(scene, p.position.x + 0.39, 1.24, -4.32);
  shape(g, 0, 0.06, 0, 0.32, 0.12, 0.28, 0xc83127);
  shape(g, 0, 0.2, 0, 0.11, 0.23, 0.11, dark, disc);
  shape(g, 0, 0.34, 0, 0.24, 0.19, 0.24, 0xc83127, round);
  return g;
});
let signedAt = -1,
  signedTime = 0,
  awake = false;
function clerkMotion(t, dt) {
  signedTime = Math.max(0, signedTime - dt);
  clerks.forEach((p, i) => {
    const hit = i === signedAt && signedTime > 0;
    const arm = hit ? Math.sin(signedTime * 5.23599) : 0;
    p.limbs[3].rotation.x = -1.18 - arm * 0.94 + 0.07 * Math.sin(t * 0.004 + i);
    deskStamps[i].position.y = 1.24 + arm * 0.52;
    p.rotation.x =
      i === 0 && !awake
        ? 0.27 + 0.09 * Math.sin(t * 0.002)
        : 0.025 * Math.cos(t * 0.003 + i);
    if (i !== 2) p.rotation.y = 0.14 * Math.sin(t * 0.002 + i);
  });
}
function shortcut(desk, event) {
  if (desk === 0) {
    show("wake");
    mini = { t: 0, count: 0, event };
    popup(
      "বাবুল সাহেব ঘুমাচ্ছেন",
      '<div id="nap">💤</div><progress id="clockbar" value="3" max="3"></progress>',
      [],
    );
    const b = document.createElement("button");
    b.className = "gold";
    b.textContent = "৪ বার টোকা দিন";
    b.onclick = () => {
      if (!mini || state !== "wake") return;
      mini.count++;
      cue("stamp");
      $("nap").textContent = ["💤", "😴", "🥱", "👀", "😳"][mini.count];
      b.textContent = "আর " + bn(4 - mini.count) + " বার!";
      if (mini.count === 4) completeShortcut(true);
    };
    panel.append(b);
    b.focus();
  } else {
    show("verify");
    const digits = [17, 71, 77, 11, 27, 72, 21, 12];
    const startIndex = Math.floor(rng() * digits.length);
    const codes = [0, 1, 2].map(
      (n) => digits[(startIndex + n) % digits.length],
    );
    mini = { t: 0, event, codes, correct: Math.floor(rng() * 3) };
    cue("paper");
    popup(
      "রুবি আপার ফাইল",
      '<div id="serial">নম্বর মনে রাখুন<br><b>' +
        bn(codes[mini.correct]) +
        '</b></div><progress id="clockbar" value="5" max="5"></progress><div id="numbers"></div>',
      [],
    );
  }
}
function clerkTick() {
  $("clockbar").value = (state === "wake" ? 3 : 5) - mini.t;
  if (state === "verify" && mini.t >= 1.35 && !mini.shown) {
    mini.shown = true;
    $("serial").textContent = "কোন ফাইলটা?";
    mini.codes.forEach((code, i) => {
      const b = document.createElement("button");
      b.textContent = "📁 " + bn(code);
      b.onclick = () => completeShortcut(i === mini.correct);
      $("numbers").append(b);
    });
  }
  if (mini.t >= (state === "wake" ? 3 : 5)) completeShortcut(false);
}
function completeShortcut(ok) {
  const { event } = mini,
    first = state === "wake";
  panel.close();
  mini = null;
  show("play");
  if (!ok) return sendAway(event, true);
  wins++;
  const line = first ? "ঘুম ভাঙতেই সিল!" : "ফাইল চিনে ফেলছেন!";
  highlights.push(
    first ? "চার টোকায় বাবুল সাহেবের ঘুম শেষ" : "চশমা ছাড়াই ফাইল চিনলেন নাগরিক",
  );
  advance(line);
}

function newCase() {
  awake = false;
  signedAt = -1;
  const choices = files;
  lastCase = choices[Math.floor(rng() * choices.length)];
  [fileTitle, route] = lastCase;
  seals = visits = copies = teas = wins = trips = 0;
  detour = null;
  returning = false;
  events = new Map();
  const desks = route.filter((i) => i < 3);
  let pool = incidents.slice();
  previous = [];
  // First clerk always has a story. Later clerks occasionally just do their job.
  for (const desk of desks) {
    if (events.size && rng() > (limit === 30 ? 0.38 : 0.68)) continue;
    let eligible = pool.filter((e) => e[3] !== route[route.indexOf(desk) - 1]);
    if (!eligible.length) eligible = pool;
    let roll = rng() * eligible.reduce((a, e) => a + e[0], 0);
    let event = eligible.find((e) => (roll -= e[0]) < 0);
    events.set(desk, event);
    previous.push(event);
    pool = pool.filter((e) => e !== event);
  }
  notice = fileTitle + " • " + names[route[0]] + " থেকে শুরু";
  until = performance.now() + 2900;
}
function currentDesk() {
  if (story?.kind === "copy") return 3;
  if (story?.kind === "tea") return 4;
  return detour ?? route[step];
}
function target() {
  const q = activeLine();
  if (q) return new T.Vector3(q.x, 0, q.tail);
  const [x, z] = spots[currentDesk()];
  return new T.Vector3(x, 0, z + 1.55);
}
function say(line) {
  notice = line;
  until = performance.now() + 2300;
}
function advance(line) {
  if (route[step] < 3) {
    signedAt = route[step];
    signedTime = 0.6;
    if (signedAt === 0) awake = true;
    seals++;
    cue("stamp");
    stamp(
      (signedAt === 0 ? "ঘুম শেষ! " : signedAt === 1 ? "ফাইল ঠিক! " : "") +
        "সিল " +
        bn(seals) +
        "/৩",
      true,
    );
    if (seals < 3) cue("office", 8);
  }
  returning = false;
  step++;
  if (step === route.length) return end(true, line);
  say(line);
}
function end(win, line) {
  show("end");
  if (!win) cue("sigh");
  cue("office", win ? 10 : 9);
  if (!win && seals === 2) cue("news", 2);
  receipt(win);
}
function sendAway(event, missed) {
  show("play");
  if (missed) {
    cue("sigh");
    stamp("ধরা!", false);
  }
  detour = event[3];
  trips++;
  if (missed) {
    meme(1);
    stamp("😤 রাগ করলা?", false);
  } else say(event[4]);
}
let hitCount, sweepMs, width, reverse, displayed, pressedAt;
function newSweep() {
  width = hitCount ? 0.11 : 0.14;
  sweepMs = (hitCount ? 620 : 730) + rng() * 100;
  // Put the second target on the opposite half so repeating the tap won't work.
  const right = hitCount ? zone < 0.5 : rng() < 0.5;
  zone = (right ? 0.55 : 0.13) + rng() * 0.18;
  reverse = rng() < 0.5;
  pressedAt = null;
  began = performance.now() + 250;
  $("zone").style.left = zone * 100 + "%";
  $("zone").style.width = width * 100 + "%";
  $("hits").textContent = hitCount
    ? "১/২ • আর একবার!"
    : "০/২ • দুইবার সবুজে থামান";
  updateNeedle(began);
}
function updateNeedle(t) {
  const fraction = (Math.max(0, t - began) / sweepMs) % 2;
  displayed = reverse ? Math.abs(1 - fraction) : 1 - Math.abs(1 - fraction);
  $("needle").style.left = displayed * 100 + "%";
}
function challenge(event) {
  show("challenge");
  hitCount = 0;
  popup(
    "পাল্টা জবাব",
    '<strong id="hits"></strong><div id="meter"><i id="zone"></i><i id="needle"></i></div>',
    [
      [
        "এখনই বলুন!",
        () => {
          const place = pressedAt ?? displayed;
          if (place < zone || place > zone + width)
            return sendAway(event, true);
          if (++hitCount === 1) {
            panel.showModal();
            newSweep();
            cue("pen");
            return;
          }
          wins++;
          show("play");
          advance(event[6]);
        },
      ],
      ["থাক, ঘুরেই আসি", () => sendAway(event, false)],
    ],
  );
  // Judge the frame the player saw at press time, not the later click release.
  const btn = panel.querySelector("button");
  btn.onpointerdown = () => {
    pressedAt = displayed;
  };
  btn.onpointercancel = () => {
    pressedAt = null;
  };
  btn.onkeydown = (e) => {
    if (mini && !e.repeat) {
      if (state === "film") {
        if (["KeyA", "ArrowLeft", "Digit1"].includes(e.code)) mini.lane = 0;
        if (["KeyD", "ArrowRight", "Digit2"].includes(e.code)) mini.lane = 2;
        return;
      }
      if (state === "bell" && e.code === "Space") {
        e.preventDefault();
        panel.querySelector("button").click();
      }
      if (state === "paper" && ["1", "2", "3"].includes(e.key))
        $("wind").children[Number(e.key) - 1].click();
      return;
    }
    if (!e.repeat) pressedAt = displayed;
  };
  newSweep();
}
function use() {
  if (state !== "play") return;
  if (seconds <= 0) return end(false);
  if (target().distanceTo(pos) > 1.95) {
    say("হলুদ বৃত্তের কাছে যান");
    return;
  }
  if (currentDesk() === 3 && !pay(price.copy)) return;
  if (story) return storyUse();
  const q = activeLine();
  if (q) return joinLine(q);
  visits++;
  const desk = currentDesk();
  if (desk === 3) {
    copies++;
    cue("paper");
    stamp("কপি রেডি!", true);
  }
  if (desk === 4) cue("tea");

  if (detour !== null) {
    detour = null;
    returning = true;
    say(
      (desk === 4 ? "মামা বলল, ‘কাজ শেষ!’" : "কপি রেডি!") +
        " এবার " +
        names[currentDesk()] +
        "।",
    );
    return;
  }
  if (desk === 3) return advance("কপি নেন। খুচরা নাই, চকলেট নেন।");
  const event = events.get(desk) ?? incidents[desk === 0 ? 0 : 1];
  if (returning)
    return advance(
      "এত তাড়াতাড়ি! আমি তো ‘কালকে’ বলার জন্য মুখ রেডি করে রাখছিলাম।",
    );
  const classic = desk === 1 && seed % 4 === 0;
  show("talk");
  popup(officerNames[desk], "<div>" + event[1] + "</div>", [
    [event[3] === 3 ? "কপি ৳২" : "মামার দোকান", () => sendAway(event, false)],
    [
      desk === 0 ? "টোকা দিন" : classic ? "পাল্টা জবাব" : "ফাইল চিনুন",
      () => (classic ? challenge(event) : shortcut(desk, event)),
    ],
  ]);
  cue("office", incidents.indexOf(event));
}
$("use").onclick = use;
onkeydown = (e) => {
  if (mini && !e.repeat) {
    if (state === "wake" && e.code === "Space") {
      e.preventDefault();
      panel.querySelector("button").click();
      return;
    }
    if (state === "verify" && ["1", "2", "3"].includes(e.key)) {
      $("numbers").children[Number(e.key) - 1]?.click();
      return;
    }
    if (state === "film") {
      if (["KeyA", "ArrowLeft", "Digit1"].includes(e.code)) mini.lane = 0;
      if (["KeyD", "ArrowRight", "Digit2"].includes(e.code)) mini.lane = 2;
      return;
    }
    if (state === "bell" && e.code === "Space") {
      e.preventDefault();
      panel.querySelector("button").click();
    }
    if (state === "paper" && ["1", "2", "3"].includes(e.key))
      $("wind").children[Number(e.key) - 1].click();
    return;
  }
  if (
    !e.repeat &&
    panel.open &&
    ["queue", "talk"].includes(state) &&
    ["1", "2"].includes(e.key)
  ) {
    e.preventDefault();
    panel.querySelectorAll("button")[Number(e.key) - 1].click();
    return;
  }
  if (e.repeat || panel.open || state !== "play") return;
  if (e.code === "KeyP") return pocket();
  if (e.code === "KeyB") return bribe();
  if (e.code === "KeyT") return drink();
  keys.add(e.code);
  if (e.code === "Escape") pause();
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
    queues.some(
      (q) =>
        !q.done &&
        Math.abs(pos.x - q.x) < 0.69 &&
        pos.z > -3.8 &&
        pos.z < q.tail - 0.4,
    ) ||
    obstacles.some(
      ([x, z, w, d]) => Math.abs(pos.x - x) < w && Math.abs(pos.z - z) < d,
    )
  )
    pos[axis] = old;
}
function pressed(a, b) {
  return +(keys.has(a) || keys.has(b));
}
const price = { copy: 2, tea: 7, bribe: 150 };
let wallet, extraTime, picked, boughtTea, bribes, moneyClock;
const taka = (n) => "৳" + bn(n);
const notes = [
  [-2.7, 1.95],
  [2.7, 2.1],
  [2.25, -2.3],
  [-2.65, -1.96],
  [0, 5],
].map(([x, z], i) => {
  const g = group(scene, x, 1, z);
  shape(g, 0, 0, 0, 1.03, 0.55, 0.054, 0x154138);
  sign(g, 0, 0, 0.035, 0.98, 0.5, "৳২৫", "#a2ff95", "#114a32");
  g.visible = false;
  return { g, x, z, at: Infinity };
});
function freshWallet() {
  wallet = 100;
  extraTime = picked = bribes = moneyClock = 0;
  boughtTea = false;
  const first = seed % notes.length;
  notes.forEach((n, i) => {
    const slot = (i + first) % notes.length;
    n.at = slot < limit / 15 ? 6 + slot * 15 : Infinity;
    n.g.visible = false;
  });
  updateBalance();
}
function updateBalance() {
  $("wallet").textContent = taka(wallet);
  $("wallet").classList.toggle("rich", wallet >= price.bribe);
}
function pay(n) {
  if (wallet < n) {
    stamp("আর " + taka(n - wallet) + " লাগবে", false);
    return false;
  }
  wallet -= n;
  updateBalance();
  return true;
}
function fly(dt) {
  moneyClock += dt;
  // A single rescue note prevents a required copy from deadlocking a broke run.
  if (
    wallet < price.copy &&
    currentDesk() === 3 &&
    !notes.some((n) => n.at <= moneyClock && moneyClock < n.at + 7)
  ) {
    const emergency = notes[0];
    emergency.at = moneyClock;
    for (const n of notes.slice(1))
      if (n.at > moneyClock && n.at < moneyClock + 7) n.at = Infinity;
  }
  notes.forEach((n, i) => {
    const a = moneyClock - n.at;
    n.g.visible = a >= 0 && a < 7;
    if (!n.g.visible) return;
    n.g.position.set(
      n.x + Math.sin(a * 1.6 + i) * 0.82,
      0.87 + 0.19 * Math.sin(a * 3) + Math.max(0, 2 - a * 3),
      n.z + 0.27 * Math.cos(a * 2),
    );
    n.g.rotation.set(-0.18, yaw, 0.22 * Math.cos(a * 3));
    if (
      a > 0.34 &&
      Math.hypot(pos.x - n.g.position.x, pos.z - n.g.position.z) < 0.87
    ) {
      wallet += 25;
      updateBalance();
      stamp("+৳২৫", true);
      cue("coin");
      n.at = Infinity;
      n.g.visible = false;
    }
  });
}
function nearbyQueue() {
  return queues.find(
    (q) =>
      !q.done && q.people.some(({ g }) => g.position.distanceTo(pos) < 1.75),
  );
}
function nearTea() {
  return Math.hypot(pos.x - 5.9, pos.z - 4.5) < 1.95;
}
function canBribe() {
  return (
    !story && !returning && currentDesk() < 3 && target().distanceTo(pos) < 1.95
  );
}
function pocket() {
  const q = nearbyQueue();
  if (state !== "play" || !q || q.robbed) return;
  q.robbed = true;
  wallet += 30;
  picked++;
  seconds -= 2;
  pera += 2;
  updateBalance();
  stamp("+৳৩০ • −২ সেঃ", false);
  cue("coin");
  highlights.push("লাইনে ফাইল আছে, মানিব্যাগ নাই!");
}
function drink() {
  if (
    state !== "play" ||
    seconds <= 0 ||
    !nearTea() ||
    boughtTea ||
    !pay(price.tea)
  )
    return;
  boughtTea = true;
  teas++;
  seconds += 3;
  extraTime += 3;
  stamp("চা • +৩ সেঃ", true);
  cue("tea");
}
function bribe() {
  if (state !== "play" || seconds <= 0 || !canBribe() || !pay(price.bribe))
    return;
  const q = activeLine();
  if (q) {
    q.done = true;
    cleared++;
  }
  visits++;
  bribes++;
  highlights.unshift("ফাইল হাঁটে নাই, টাকা হাঁটছে!");
  advance("সিল পাস");
}
$("steal").onclick = pocket;
$("tea").onclick = drink;
$("bribe").onclick = bribe;
function hud(d, arrow) {
  const q = activeLine(),
    desk = currentDesk(),
    close = d < 1.95;
  const cashNeeded = desk === 3 && wallet < price.copy;
  const line = nearbyQueue();
  $("steal").hidden = !line || line.robbed;
  $("tea").hidden = !nearTea() || boughtTea;
  $("bribe").hidden = !canBribe();
  $("bribe").disabled = wallet < price.bribe;
  $("stats").textContent =
    "◷ " + bn(Math.max(0, Math.ceil(seconds))) + "　সিল " + bn(seals) + "/৩";
  let goal = q
    ? names[desk] + " • লাইনে দাঁড়ান"
    : desk === 3
      ? "ফটোকপি • ৳২"
      : desk === 4
        ? "চায়ের দোকানে যান"
        : names[desk] + " • সিল নিন";
  let action = q
    ? "লাইন"
    : desk === 3
      ? "কপি ৳২"
      : desk === 4
        ? "কথা বলুন"
        : "সিল নিন";
  if (story?.kind === "back") {
    goal = fold
      ? "ফাইলে ফিরুন"
      : story.t >= 9
        ? "কাউন্টারে ফিরুন"
        : "ছাতার আগে ফিরুন • " + bn(Math.ceil(9 - story.t));
    action = "ফিরেছি";
  }
  if (story?.kind === "chase")
    goal =
      story.t < 3
        ? "স্যারকে ধরুন • " + bn(Math.ceil(3 - story.t))
        : "স্যার যাচ্ছেন…";
  if (story?.kind === "tea") goal = "চায়ের দোকানে স্যার • −২ সেঃ";
  if (cashNeeded) goal = "কপির জন্য সবুজ নোট ধরুন";
  $("task").textContent =
    goal +
    (cashNeeded
      ? ""
      : close
        ? " ✓"
        : "  " + arrow + " " + bn(Math.ceil(d)) + " মি");
  $("hint").hidden = true;
  $("use").disabled = !close || cashNeeded;
  $("use").textContent = close ? action : "কাছে যান";
}
function play(dt, t) {
  fly(dt);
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
  stories(dt);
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
  hud(d, arrow);
  let dist = Math.min(
    zoom,
    (8.45 - Math.sign(s) * pos.x) / (Math.abs(s) || 0.001),
    (6.95 - Math.sign(c) * pos.z) / (Math.abs(c) || 0.001),
  );
  camera.position.set(pos.x + s * dist, 3.35 + dist * 0.32, pos.z + c * dist);
  const ahead = Math.min(1.25, dist * 0.38);
  camera.lookAt(pos.x - s * ahead, dist < 1.5 ? 0.45 : 1.42, pos.z - c * ahead);
}
onresize = () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
};
const jokes = [
  [
    "রাগ করছেন? তাইলে বসেন। বসার ফর্মটা আনছেন?",
    "ভাই, নাটকটা পরে করেন। পেছনে সিজন টু দাঁড়ায় আছে!",
    "চৌধুরী সাহেব! আপনার সিল আর আমার ফাইলের মাঝে আজও একটা ফটোকপি!",
    "চা খাচ্ছি না, কাপের সাথে মিটিং করতেছি।",
    "এইটা ফাইল না ভাই, আমার বাজারের লিস্ট!",
    "একটা সই? তাইলে এত ফাইলের বংশবিস্তার হইল কেমনে?",
  ],
  [
    "চাচা, আপনে থাকেন। ছাতার কাজ শেষ!",
    "অবিশ্বাস্য! ছাতা জিতছে, মানুষ হেরে গেছে!",
    "শেষ সিলটা… লাগছে! না! কালি নাই!",
    "ওই যে স্যার! কাপ নিছে, এখনই ধরেন!",
    "এক মিনিট ভাইয়ের হাতে বারোটা ফাইল! ঘণ্টা বাজান!",
    "ফ্যানের বাতাসে ফাইল উড়ছে! লাল সিলটা ধরেন!",
  ],
];
let seed,
  randomState,
  dayMode = false,
  headline,
  mini,
  story,
  fold,
  dayScore;
const params = new URLSearchParams(location.search);
const shared = Number(params.get("round")) >>> 0;
function rng() {
  randomState = (Math.imul(1664525, randomState) + 1013904223) >>> 0;
  return randomState / 4294967296;
}
function dailySeed() {
  return Number(
    new Date(Date.now() + 21600000)
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", ""),
  );
}
function run(id, daily = false) {
  seed = randomState = id;
  dayMode = daily;
  start();
}
$("daily").onclick = () => {
  limit = 60;
  run(dailySeed(), true);
};
if (shared) {
  $("friend").hidden = false;
  $("friend").onclick = () => {
    limit = params.get("time") === "30" ? 30 : 60;
    run(shared, params.get("daily") === "1");
  };
}
const umbrella = group(scene, 0, 0, 0);
shape(umbrella, 0, 0.73, 0, 0.045, 1.46, 0.045, dark);
shape(
  umbrella,
  0,
  1.54,
  0,
  1.45,
  0.6,
  1.45,
  0xe8354c,
  new T.ConeGeometry(0.5, 1, 10),
);
shape(umbrella, 0, 1.86, 0, 0.1, 0.19, 0.1, cream, disc);
shape(umbrella, 0, 1.3, 0, 1.41, 0.07, 1.41, 0xffcc33, disc);
const folder = group(scene, 0, 0, 0);
shape(folder, 0, 0.08, 0, 0.72, 0.09, 0.56, 0x1481ec);
shape(folder, 0, 0.14, 0, 0.54, 0.02, 0.4, cream);
const mug = shape(clerks[2], -0.38, 1.5, 0.38, 0.26, 0.29, 0.26, cream, disc);
const clerkHome = clerks[2].position.clone();
function resetStories() {
  story = null;
  mini = null;
  headline = "ফাইলের পেছনে সারাদিন";
  fold = false;
  umbrella.visible = folder.visible = mug.visible = false;
  clerks[2].position.copy(clerkHome);
  clerks[2].rotation.y = 0;
}
function cast() {
  resetStories();
  const order = route.filter((d) => d < 3);
  const roles = rng() < 0.5 ? [0, 1] : [1, 0];
  roles.push(rng() < 0.45 ? 2 : 3 + Math.floor(rng() * 9));
  for (let j = 0; j < 3; j++) {
    const q = queues[order[j]],
      a = q.people.at(-1),
      b = crowd[roles[j]];
    if (a === b) continue;
    const other = queues.find((l) => l.people.includes(b));
    if (other) {
      const k = other.people.indexOf(b);
      other.people[k] = a;
      a.g.position.copy(b.g.position);
    } else a.g.visible = false;
    q.people[q.people.length - 1] = b;
    b.g.visible = true;
    b.g.rotation.y = Math.PI;
    b.g.position.set(q.x, 0, q.tail - 1.04);
  }
}
function joke(actor, i) {
  cue(actor ? "news" : "sir", i);
  say(jokes[actor][i]);
  until = performance.now() + 3400;
}
function clearLine(q) {
  q.done = true;
  cleared++;
  show("play");
}
function bell(q) {
  show("bell");
  const delay = 2.5 + rng() * 1.6;
  mini = { delay, t: 0, q };
  popup("এক মিনিট ভাই", '<div id="files">📁</div>৩ ফাইলে চাপুন!', [
    [
      "🔔 ঘণ্টা • Space",
      () => finishBell(mini.t >= delay && mini.t <= delay + 1.05),
    ],
  ]);
  cue("news", 4);
}
function finishBell(ok) {
  const q = mini.q;
  mini = null;
  panel.close();
  clearLine(q);
  if (ok) {
    cue("bell");
    stamp("ধরা!", true);
    highlights.push("বারো ফাইলসহ এক মিনিট ভাই আটক");
    headline = "বারো ফাইলসহ এক মিনিট ভাই আটক";
    joke(0, 5);
  } else {
    seconds -= 3;
    pera += 3;
    stamp("−৩ সেঃ", false);
    cue("sigh");
    say("বারোটা ফাইল ঢুকে গেল!");
  }
}
function papers() {
  show("paper");
  const red = Math.floor(rng() * 3);
  mini = { t: 0, red };
  popup("ফ্যান ফুল স্পিড!", '<div id="wind"></div>লাল সিল ধরুন', []);
  const wind = $("wind");
  for (let i = 0; i < 3; i++) {
    let b = document.createElement("button");
    b.textContent = i === red ? "🔴" : "🔵";
    b.onclick = () => finishPaper(i === red);
    wind.append(b);
  }
  cue("news", 5);
}
function finishPaper(ok) {
  mini = null;
  panel.close();
  show("play");
  copies++;
  if (ok) {
    stamp("কপি রেডি!", true);
    cue("paper");
  } else {
    seconds -= 2;
    stamp("−২ সেঃ", false);
    highlights.push("ফাইলের বদলে বাজারের লিস্ট জমা");
    headline = "ফাইলের বদলে বাজারের লিস্ট জমা";
    joke(0, 4);
  }
  story.kind = "back";
}
function reserve(q) {
  show("reserve");
  popup("চৌধুরী সাহেব!", "কপি ৳২ • জায়গা রাখবেন?", [
    ["📂 ফাইল রাখি • −২ সেঃ", () => go(true)],
    ["☂ ছাতার সাথে রেস!", () => go(false)],
  ]);
  meme(3);
  function go(save) {
    clearLine(q);
    fold = save;
    story = { kind: "copy", t: 0, q };
    folder.visible = save;
    umbrella.visible = true;
    folder.position.set(q.x, 0, -3.12);
    if (save) {
      seconds -= 2;
      pera += 2;
    }
    say(save ? "জায়গা রাখা আছে। কপি আনুন!" : "৯ সেকেন্ডে কপি নিয়ে ফিরুন!");
  }
}
function chase() {
  story = { kind: "chase", t: 0 };
  mug.visible = true;
  cue("tea");
  joke(1, 3);
}
function stories(dt) {
  if (!story) return;
  const a = story;
  a.t += dt;
  if (a.kind === "chase") {
    const k = Math.min(1, Math.max(0, (a.t - 3) / 2));
    const p = clerks[2];
    p.rotation.y = k < 0.5 ? Math.PI / 2 : 0;
    p.position.set(
      5 + 2.55 * Math.min(1, k * 2) - 1.65 * Math.max(0, k * 2 - 1),
      0,
      -5.5 + 7.48 * Math.max(0, k * 2 - 1),
    );
    if (k === 1) {
      a.kind = "tea";
      joke(0, 3);
      headline = "স্যারকে মিটিংয়ে পাওয়া গেল চায়ের দোকানে";
    }
  } else if (a.q) {
    const k = Math.min(1, a.t / 9);
    umbrella.position.set(
      a.q.x + (fold ? 0.86 : 0),
      0.1 * Math.abs(Math.sin(a.t * 7)),
      a.q.tail + (-3 - a.q.tail) * k,
    );
    umbrella.rotation.z = 0.17 * Math.sin(a.t * 6);
  }
}
function storyUse() {
  if (story.kind === "copy") return papers();
  if (story.kind === "back") {
    const lost = !fold && story.t >= 9;
    if (lost) {
      seconds -= 3;
      pera += 3;
    }
    headline = lost
      ? "ছাতার কাছে হেরে দ্বিতীয় হলেন নাগরিক"
      : "ছাতাকে পেছনে ফেলে জয়!";
    highlights.push(headline);
    meme(0);
    stamp(lost ? "−৩ সেঃ" : "ছাতা আউট!", !lost);
    umbrella.visible = folder.visible = false;
    story = null;
    return;
  }
  if (story.kind === "chase" && story.t > 3) {
    say("স্যার চায়ের দোকানে যাচ্ছেন!");
    return;
  }
  if (story.kind === "tea") {
    cue("tea");
    seconds -= 2;
    pera += 2;
    if (seconds <= 0) return end(false);
    headline = "চায়ের দোকানে ফাইল পাস!";
  } else headline = "চায়ের আগেই স্যারকে ধরে ফেললেন!";
  highlights.push(headline);
  story = null;
  visits++;
  advance(headline);
}

function meme(i) {
  cue("meme", i);
  say(
    [
      "মুরুব্বি মুরুব্বি! উঁহু উঁহু!",
      "রাগ করলা?",
      "নাটক কম করো প্রিয়!",
      "চৌধুরী সাহেব! ফটোকপি কই?",
    ][i],
  );
  until = performance.now() + 3000;
}
function film(q) {
  show("film");
  q.people.at(-1).g.rotation.y = 0;
  mini = { q, t: 0, lane: 1, side: rng() < 0.5 ? 0 : 2 };
  popup(
    "🔴 রিলস রাফি",
    '<b>নাটক কম করো প্রিয়!</b><p>লালের উল্টো পাশে যান</p><div id="reel"><i></i><i></i><i></i></div><progress id="flash" max="3.6"></progress>',
    [],
  );
  const reel = $("reel");
  [...reel.children].forEach((el, i) => {
    el.onpointerdown = () => (mini.lane = i);
  });
  for (let i of [0, 2]) {
    let b = document.createElement("button");
    b.style.width = "48%";
    b.textContent = i ? "ডানে →" : "← বামে";
    b.onclick = () => (mini.lane = i);
    panel.append(b);
  }
  meme(2);
}
function filmTick() {
  const m = mini,
    cameraLane = m.t < 1.3 ? 1 : m.side;
  $("flash").value = m.t;
  [...$("reel").children].forEach((el, i) => {
    el.classList.toggle("recording", i === cameraLane);
    el.textContent =
      (i === cameraLane ? "📹" : "") + (i === m.lane ? "🧍" : "");
  });
  if (m.t < 3.6) return;
  const caught = m.lane === cameraLane || m.lane === 1;
  panel.close();
  mini = null;
  clearLine(m.q);
  if (caught) {
    seconds -= 3;
    pera += 3;
  }
  const line = caught
    ? "অফিসে এসে রিলসের নায়ক!"
    : "ক্যামেরা ফাঁকি দিয়ে লাইন পাস!";
  highlights.push(line);
  stamp(caught ? "আরেক টেক! −৩" : "ফ্রেমের বাইরে!", !caught);
  cue(caught ? "sigh" : "paper");
  if (seconds <= 0) return end(false, line);
  chase();
}
function specialTick(dt) {
  if (!mini) return;
  mini.t += dt;
  if (state === "wake" || state === "verify") return clerkTick();
  if (state === "film") return filmTick();
  if (state === "bell") {
    if (mini.t >= mini.delay) $("files").textContent = "📁📁📁";
    if (mini.t > mini.delay + 1.05) finishBell(false);
  } else if (state === "paper") {
    Array.from($("wind").children).forEach((b, i) => {
      const a = mini.t * 2 + (i * 2 * Math.PI) / 3;
      b.style.transform =
        "translate(" +
        Math.cos(a) * 97 +
        "px," +
        Math.sin(a) * 47 +
        "px) rotate(" +
        Math.sin(a) * 15 +
        "deg)";
    });
    if (mini.t > 5) finishPaper(false);
  }
}
let format = 0,
  highlights = [];
try {
  format = Number(sessionStorage.getItem("nextEdition")) || 0;
} catch {}
function receipt(win) {
  const ed = format;
  format = (format + 1) % 3;
  try {
    sessionStorage.setItem("nextEdition", format);
  } catch {}
  const elapsed = Math.ceil(limit + extraTime - Math.max(0, seconds));
  const result = win ? "ফাইল পাস" : "কালকে আসেন";
  const fact =
    highlights[ed % Math.max(1, highlights.length)] ||
    (win ? headline : "অফিস বন্ধ, ফাইল এখনো ভেতরে");
  const original = [
    win
      ? "ঘটনার সত্যতা মানতে নারাজ পাশের কাউন্টার।"
      : "আগামীকালও আজকের মতোই কাল আসতে বলা হবে।",
    win
      ? "তিন সিলে জয়! ম্যাচসেরা সেই নীল ফাইল।"
      : "সময় শেষ! রিপ্লেতে দেখা গেল ঘড়িটাই দৌড়াইছে।",
    win
      ? "অভিনয়ে আপনি। খলনায়কের ভূমিকায় ঘড়ি।"
      : "নায়ক ফিরবেন দ্বিতীয় পর্বে। স্যার ফিরবেন চায়ের পরে।",
  ][ed];
  const variants = [
    win
      ? [
          "সিল দেখে নিজের চোখকে অবিশ্বাস করলেন আবেদনকারী।",
          "দ্রুত কাজ হওয়ায় তদন্ত কমিটি গঠনের দাবি।",
        ]
      : ["ফাইল আছে, স্যার আছেন, শুধু সময়টা নাই।", "সুখবর! কালকেও দরজা খোলা থাকবে।"],
    win
      ? ["আজকের পিচে সিল ভালোই ঘুরছে!", "শেষ হাসি নীল ফাইলের, চায়ের কাপ হতাশ।"]
      : [
          "অফিস সময়ের কাছে হেরে গেল স্বপ্নের একাদশ।",
          "বৃষ্টি নয়, চা বিরতিতে ম্যাচের ইতি।",
        ],
    win
      ? [
          "এক ফাইল, তিন সিল। দর্শকের চোখে জল।",
          "সুখের সমাপ্তি। চাচার ছাতা ফেরতযোগ্য।",
        ]
      : ["শেষ দৃশ্যে দরজা বন্ধ। চলবে…", "কাগজ ছিল, কপাল ছিল না।"],
  ][ed];
  const punch = [original, ...variants][Math.floor(Math.random() * 3)];
  const card = document.createElement("canvas");
  card.width = 840;
  card.height = 890;
  const c = card.getContext("2d");
  const [bg, ink, accent] = [
    ["#fff2ce", "#1f2626", "#af221c"],
    ["#112354", "#fff7cb", "#60edb3"],
    ["#42143a", "#fff5dd", "#ffc246"],
  ][ed];
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function line(txt, y, size, color = ink, max = 752) {
    c.textAlign = "center";
    c.fillStyle = color;
    c.font = "bold " + size + 'px "Nirmala UI",sans-serif';
    c.fillText(txt, 420, y, max);
  }
  rect(0, 0, 840, 890, bg);
  if (ed === 0) {
    rect(24, 24, 792, 91, accent);
    line("●  আজবপুর সংবাদ  /  ব্রেকিং", 87, 46, bg);
    for (let y of [139, 145, 489, 495]) rect(36, y, 768, 3, ink);
    line(fact, 238, 56);
    line(punch, 321, 35);
    line(result, 445, 88, accent);
  } else if (ed === 1) {
    rect(0, 0, 840, 108, accent);
    line("লাইভ  •  সিল প্রিমিয়ার লিগ", 74, 52, bg);
    line("নাগরিক  বনাম  পৌরসভা", 184, 39);
    rect(62, 218, 716, 126, "#243f81");
    line(bn(seals) + " / ৩   •   " + result, 308, 76, accent);
    line(fact, 411, 43);
    line(punch, 474, 34, accent);
  } else {
    for (let x = 10; x < 840; x += 43) {
      rect(x, 12, 27, 20, ink);
      rect(x, 858, 27, 20, ink);
    }
    line("আজবপুর টকিজ পরিবেশিত", 96, 36);
    c.save();
    c.translate(420, 210);
    c.rotate(-0.065);
    c.translate(-420, -210);
    line(win ? "সিল নাম্বার থ্রি" : "ফিরে আয় কাল", 229, 93, accent);
    c.restore();
    line(fact, 325, 49);
    line(punch, 402, 35);
    line(result, 484, 51, accent);
  }
  line(fileTitle + " • বাকি " + taka(wallet), 568, 39);
  line(
    "সিল " +
      bn(seals) +
      "/৩    •    সময় " +
      bn(elapsed) +
      " সেঃ    •    প্যারা " +
      bn(pera) +
      " সেঃ",
    641,
    40,
    accent,
  );
  line(
    "ফটোকপি " +
      bn(copies) +
      "   /   চা " +
      bn(teas) +
      "   /   ঘুষ " +
      bn(bribes) +
      "   /   পকেট " +
      bn(picked),
    702,
    32,
  );
  rect(40, 741, 760, 3, accent);
  line(
    (dayMode ? "আজকের প্যারা" : "কালকে আসেন") +
      "  •  " +
      (win ? "আমার সময় হারাতে পারবি?" : "তুই পারলে করে দেখা!"),
    813,
    37,
  );
  const url = new URL(location.href);
  url.search = new URLSearchParams({
    v: "clerks09",
    round: seed,
    time: limit,
    daily: dayMode ? 1 : 0,
  });
  popup(result, '<div id="card"></div><small id="feedback"></small>', [
    [
      dayMode ? "আবার খেলি" : "নতুন ফাইল",
      () =>
        dayMode
          ? run(seed, true)
          : run(1 + Math.floor(Math.random() * 4294967294)),
    ],
    ["মেনু", home],
  ]);
  $("card").append(card);
  card.setAttribute("aria-label", result + " • " + fact + " • " + punch);
  const save = document.createElement("a");
  save.download = "kalke-ashen-" + seed + ".png";
  save.href = card.toDataURL();
  save.textContent = "↓ রসিদ";
  const share = document.createElement("button");
  share.textContent = "বন্ধুকে চ্যালেঞ্জ";
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      $("feedback").textContent = "একই রাউন্ডের লিংক কপি হয়েছে!";
    } catch {
      const input = document.createElement("input");
      input.value = url.href;
      $("feedback").replaceChildren(input);
      input.select();
    }
  };
  $("card").append(save, share);
}

onresize();
home();
let last = performance.now();
function frame(t) {
  let dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  specialTick(dt);
  clerkMotion(t, dt);
  fans.forEach((f) => (f.rotation.y = t * (state === "paper" ? 0.02 : 0.002)));
  const wide = state === "menu" ? 52 : camera.aspect < 1 ? 94 : 76;
  if (camera.fov !== wide) {
    camera.fov = wide;
    camera.updateProjectionMatrix();
  }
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
  if (state === "play") animateLines(dt, t);
  if (state === "challenge") {
    updateNeedle(t);
    requestAnimationFrame(frame);
    return;
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
