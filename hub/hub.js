/* The Hub — hub.js: a small original 3D block world. Run, jump and collect coins on a floating island;
   every arch is a portal to one of T.Chris's learning apps (see portals.js). Falls back to a plain list without WebGL. */
(function () {
  'use strict';
  var P = window.PORTALS || [], KEY = 'hub.v1', $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S; try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} S = S || { coins: 0, day: '', got: [] };
  var today = new Date().toDateString(); if (S.day !== today) { S.day = today; S.got = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} $('#coins').textContent = S.coins; }
  function played(p) { try { return p.key && !!localStorage.getItem(p.key); } catch (e) { return false; } }
  save();
  $('#list').innerHTML = '<h2>All portals</h2>' + P.map(function (p) { return '<a style="--pc:' + p.color + '" href="' + p.url + '"><b>' + esc(p.name) + (played(p) ? ' ✓' : '') + '</b><span>' + esc(p.topic) + '</span></a>'; }).join('');
  $('#listb').onclick = function () { var l = $('#list'); l.hidden = !l.hidden; this.textContent = l.hidden ? '☰ List' : '✕ Close'; };
  function fallback() { $('#list').hidden = false; $('#listb').hidden = true; $('#tip').hidden = true; $('#stick').style.display = 'none'; $('#jump').style.display = 'none'; }

  var THREE = window.THREE, renderer;
  try { if (!THREE) throw 0; renderer = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true }); } catch (e) { return fallback(); }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true;
  var scene = new THREE.Scene(); scene.background = new THREE.Color(0x8fd3ff); scene.fog = new THREE.Fog(0x8fd3ff, 45, 110);
  var cam = new THREE.PerspectiveCamera(55, 1, .1, 300);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x7fae8a, .75));
  var sun = new THREE.DirectionalLight(0xffffff, .65); sun.position.set(18, 30, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  var sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.far = 90; scene.add(sun);
  var mats = {}; function mat(c) { return mats[c] || (mats[c] = new THREE.MeshLambertMaterial({ color: c })); }
  function box(w, h, d, c, x, y, z, parent) { var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (parent || scene).add(m); return m; }

  /* ── the island: a disc of grass tiles with a stone plaza; solids = things you can stand on ── */
  var R = 24, solids = [];
  function solid(w, h, d, c, x, y, z) { var m = box(w, h, d, c, x, y, z); solids.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, top: y + h / 2, bot: y - h / 2 }); return m; }
  for (var gx = -8; gx <= 8; gx++) for (var gz = -8; gz <= 8; gz++) { var d0 = Math.sqrt(gx * gx + gz * gz) * 3; if (d0 > R) continue; var plaza = d0 < 9; box(3, 1, 3, plaza ? ((gx + gz) % 2 ? 0xf3e7cf : 0xe6d6b4) : ((gx + gz) % 2 ? 0x5fcf7f : 0x52c173), gx * 3, -.5, gz * 3).castShadow = false; }
  var under = new THREE.Mesh(new THREE.CylinderGeometry(R + 1, 6, 12, 10), mat(0x8a6a4a)); under.position.y = -7.1; scene.add(under);
  var sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ color: 0x3fa7e0 })); sea.rotation.x = -Math.PI / 2; sea.position.y = -14; scene.add(sea);
  /* fountain in the middle, with a jump course up to a golden gecko */
  solid(5, .4, 5, 0x9aa8b8, 0, .2, 0); box(4, .1, 4, 0x4cc3f0, 0, .42, 0);
  var steps = [[4.5, 1.6, 3.5], [7.5, 2.8, 1], [8, 4, -3], [5, 5.2, -6], [1, 6.4, -7.5], [-3.5, 7.6, -6]];
  steps.forEach(function (s, i) { solid(2.4, .5, 2.4, [0xff8a3c, 0xf2b705, 0x0b8f63, 0x18b7c9, 0x8a5cf6, 0xff6fb5][i], s[0], s[1], s[2]); });
  var top = solid(4, .6, 4, 0xffffff, -8, 8.6, -3);
  var trophy = new THREE.Group(); box(.5, 1.2, .5, 0xf2b705, 0, .6, 0, trophy); box(1.3, .8, .5, 0xf2b705, 0, 1.5, 0, trophy); box(.4, .4, .9, 0xf2b705, 0, 1.6, .5, trophy); trophy.position.set(-8, 8.9, -3); scene.add(trophy);
  function tree(x, z) { box(.8, 2.4, .8, 0x8a5a3c, x, 1.2, z); box(3, 2.4, 3, 0x2fa36b, x, 3.4, z); box(1.9, 1.5, 1.9, 0x3ccf7a, x, 5.2, z); }
  [[-19, -9], [-17, 13], [19, -11], [18, 12], [-7, -21], [9, -21], [-11, 19], [12, 19], [-22, 2], [22, 1]].forEach(function (p) { tree(p[0], p[1]); });
  var clouds = []; [[-20, 22, -40], [14, 26, -46], [40, 20, -10], [-44, 24, 8], [6, 28, 40]].forEach(function (p) { var g = new THREE.Group(); box(8, 2, 4, 0xffffff, 0, 0, 0, g); box(4.4, 2, 3, 0xffffff, 1.4, 1.5, 0, g); g.children.forEach(function (m) { m.castShadow = false; }); g.position.set(p[0], p[1], p[2]); scene.add(g); clouds.push(g); });

  /* ── labels and portals ── */
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function label(p) {
    var c = document.createElement('canvas'); c.width = 512; c.height = 150; var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.strokeStyle = '#14263a'; x.lineWidth = 8; rr(x, 6, 6, 500, 138, 30); x.fill(); x.stroke();
    x.fillStyle = p.color; rr(x, 14, 14, 484, 22, 11); x.fill(); x.fillStyle = '#14263a'; x.textAlign = 'center';
    x.font = '800 50px "Baloo 2", Arial Black, sans-serif'; x.fillText(p.name + (played(p) ? ' ✓' : ''), 256, 88, 470);
    x.font = '700 25px Nunito, Arial, sans-serif'; x.fillStyle = '#5a6b7d'; x.fillText(p.topic, 256, 124, 470);
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); s.scale.set(6.4, 1.9, 1); return s;
  }
  var portals = [];
  function buildPortals() {
    P.forEach(function (p, i) {
      var a = -Math.PI / 2 + (i / P.length) * Math.PI * 2, x = Math.cos(a) * 16, z = Math.sin(a) * 16, g = new THREE.Group(), col = new THREE.Color(p.color).getHex();
      box(.8, 5, .8, col, -2, 2.5, 0, g); box(.8, 5, .8, col, 2, 2.5, 0, g); box(5.6, .9, 1, col, 0, 5.4, 0, g); box(5.2, .3, 2.4, 0x9aa8b8, 0, .15, 0, g);
      var glow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .35, side: THREE.DoubleSide })); glow.position.y = 2.6; g.add(glow);
      var l = label(p); l.position.y = 7.2; g.add(l);
      g.position.set(x, 0, z); g.rotation.y = -a + Math.PI / 2; scene.add(g); portals.push({ p: p, x: x, z: z, glow: glow, g: g });
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildPortals); else buildPortals();

  /* ── coins (a fresh set every day) ── */
  var coins = [], cg = new THREE.CylinderGeometry(.5, .5, .14, 14), cm = new THREE.MeshLambertMaterial({ color: 0xffc928, emissive: 0x7a5a00 });
  var spots = []; for (var k = 0; k < 14; k++) { var ca = k / 14 * Math.PI * 2 + .2; spots.push([Math.cos(ca) * (8 + (k % 3) * 3.4), 1, Math.sin(ca) * (8 + (k % 3) * 3.4)]); }
  steps.forEach(function (s) { spots.push([s[0], s[1] + 1.3, s[2]]); }); spots.push([-8, 11.6, -3]);
  spots.forEach(function (s, i) { if (S.got.indexOf(i) >= 0) return; var m = new THREE.Mesh(cg, cm); m.rotation.x = Math.PI / 2; m.position.set(s[0], s[1], s[2]); m.castShadow = true; scene.add(m); coins.push({ m: m, i: i, v: i === spots.length - 1 ? 10 : i >= 14 ? 2 : 1 }); });

  /* ── the avatar: an original block girl ── */
  var av = new THREE.Group(), legL, legR, armL, armR;
  box(1, 1, 1, 0xf3c9a5, 0, 2.55, 0, av); box(1.14, .5, 1.14, 0x2a1b14, 0, 3.0, 0, av); box(1.14, 1.3, .3, 0x2a1b14, 0, 2.25, -.5, av);
  box(.16, .16, .05, 0x14263a, -.22, 2.6, .51, av); box(.16, .16, .05, 0x14263a, .22, 2.6, .51, av); box(.3, .08, .05, 0xd9536b, 0, 2.3, .51, av);
  box(.3, .22, .2, 0xff6fb5, .45, 3.3, 0, av);
  box(1, 1, .6, 0x18b7c9, 0, 1.55, 0, av); box(1.2, .5, .8, 0x14263a, 0, .95, 0, av);
  armL = box(.32, 1, .36, 0xf3c9a5, -.68, 1.55, 0, av); armR = box(.32, 1, .36, 0xf3c9a5, .68, 1.55, 0, av);
  legL = box(.4, .8, .4, 0xf3c9a5, -.25, .4, 0, av); legR = box(.4, .8, .4, 0xf3c9a5, .25, .4, 0, av);
  av.scale.setScalar(.8); scene.add(av);
  var pos = new THREE.Vector3(0, 0, 9), vy = 0, grounded = true, face = Math.PI, yaw = 0, pitch = .42, walkT = 0;

  /* ── input: keys, joystick, jump button, drag to look ── */
  var keys = {}, joy = { x: 0, y: 0 }, wantJump = false;
  addEventListener('keydown', function (e) { keys[e.code] = 1; if (e.code === 'Space') { wantJump = true; e.preventDefault(); } if (e.code === 'Enter' && near) location.href = near.p.url; if (e.code.indexOf('Arrow') === 0) e.preventDefault(); });
  addEventListener('keyup', function (e) { keys[e.code] = 0; });
  var stick = $('#stick'), knob = stick.firstElementChild, sid = null;
  function sMove(t) { var r = stick.getBoundingClientRect(), dx = t.clientX - (r.left + 60), dy = t.clientY - (r.top + 60), l = Math.min(1, Math.sqrt(dx * dx + dy * dy) / 50), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * l; joy.y = Math.sin(a) * l; knob.style.transform = 'translate(' + joy.x * 38 + 'px,' + joy.y * 38 + 'px)'; }
  stick.addEventListener('pointerdown', function (e) { sid = e.pointerId; stick.setPointerCapture(sid); sMove(e); e.stopPropagation(); });
  stick.addEventListener('pointermove', function (e) { if (e.pointerId === sid) sMove(e); });
  var sEnd = function (e) { if (e.pointerId === sid) { sid = null; joy.x = joy.y = 0; knob.style.transform = ''; } }; stick.addEventListener('pointerup', sEnd); stick.addEventListener('pointercancel', sEnd);
  $('#jump').addEventListener('pointerdown', function (e) { wantJump = true; e.stopPropagation(); });
  var drag = null, cv = $('#c');
  cv.addEventListener('pointerdown', function (e) { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointermove', function (e) { if (drag && e.pointerId === drag.id) { yaw -= (e.clientX - drag.x) * .006; pitch = Math.max(.12, Math.min(1.1, pitch + (e.clientY - drag.y) * .004)); drag.x = e.clientX; drag.y = e.clientY; } });
  addEventListener('pointerup', function (e) { if (drag && e.pointerId === drag.id) drag = null; });

  function groundAt(x, z, y) { var g = Math.sqrt(x * x + z * z) <= R + .8 ? 0 : -999; solids.forEach(function (s) { if (x > s.x0 - .3 && x < s.x1 + .3 && z > s.z0 - .3 && z < s.z1 + .3 && s.top <= y + .45 && s.top > g) g = s.top; }); return g; }
  function blocked(x, z, y) { return solids.some(function (s) { return x > s.x0 - .3 && x < s.x1 + .3 && z > s.z0 - .3 && z < s.z1 + .3 && s.top > y + .45 && s.bot < y + 2.3; }); }
  var near = null, card = $('#card');
  function setNear(n) { if (n === near) return; near = n; card.hidden = !n; if (n) { $('#cn').textContent = n.p.name; $('#ct').textContent = n.p.topic; $('#cg').href = n.p.url; $('#cg').style.background = n.p.color; } }

  function resize() { var w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 68 : 55; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  var last = performance.now(), t = 0;
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
    var mx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joy.x, mz = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0) + joy.y;
    if (keys.KeyQ) yaw += dt * 1.8; if (keys.KeyE) yaw -= dt * 1.8;
    var ml = Math.sqrt(mx * mx + mz * mz), moving = ml > .12;
    if (moving) { if (ml > 1) { mx /= ml; mz /= ml; } var sn = Math.sin(yaw), cs = Math.cos(yaw), wx = mx * cs + mz * sn, wz = -mx * sn + mz * cs, sp = 8.5;
      var nx = pos.x + wx * sp * dt, nz = pos.z + wz * sp * dt;
      /* blocked by the side of a solid that is too high to step onto */
      if (!blocked(nx, nz, pos.y)) { pos.x = nx; pos.z = nz; } else if (!blocked(nx, pos.z, pos.y)) pos.x = nx; else if (!blocked(pos.x, nz, pos.y)) pos.z = nz;
      face = Math.atan2(wx, wz); walkT += dt * 11; }
    if (wantJump && grounded) { vy = 9.6; grounded = false; } wantJump = false;
    vy -= 24 * dt; pos.y += vy * dt; var g = groundAt(pos.x, pos.z, pos.y - vy * dt);
    if (pos.y <= g && vy <= 0) { pos.y = g; vy = 0; grounded = true; } else if (pos.y > g + .02) grounded = false;
    if (pos.y < -16) { pos.set(0, 6, 9); vy = 0; }
    av.position.copy(pos); var dr = face - av.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); av.rotation.y += dr * Math.min(1, dt * 12);
    var sw = moving && grounded ? Math.sin(walkT) * .7 : 0; legL.rotation.x = sw; legR.rotation.x = -sw; armL.rotation.x = grounded ? -sw : -2.6; armR.rotation.x = grounded ? sw : -2.6;
    var dist = innerWidth < innerHeight ? 15 : 12.5, ty = pos.y + 2.2;
    cam.position.set(pos.x - Math.sin(yaw) * -Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, pos.z + Math.cos(yaw) * Math.cos(pitch) * dist); cam.lookAt(pos.x, ty, pos.z);
    sun.position.set(pos.x + 18, 30, pos.z + 12); sun.target.position.set(pos.x, 0, pos.z); sun.target.updateMatrixWorld();
    for (var i = coins.length - 1; i >= 0; i--) { var c = coins[i]; c.m.rotation.z += dt * 3; var dx = c.m.position.x - pos.x, dy = c.m.position.y - (pos.y + 1), dz = c.m.position.z - pos.z; if (dx * dx + dy * dy + dz * dz < 2.2) { scene.remove(c.m); S.coins += c.v; S.got.push(c.i); save(); coins.splice(i, 1); } }
    var n = null; portals.forEach(function (p, i) { p.glow.material.opacity = .28 + Math.sin(t * 2 + i) * .1; var dx = p.x - pos.x, dz = p.z - pos.z; if (dx * dx + dz * dz < 9 && pos.y < 2) n = p; }); setNear(n);
    trophy.rotation.y += dt; clouds.forEach(function (c, i) { c.position.x += dt * (.5 + i * .1); if (c.position.x > 70) c.position.x = -70; });
    renderer.render(scene, cam); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__hub = { pos: pos, portals: portals, coins: coins };
})();
