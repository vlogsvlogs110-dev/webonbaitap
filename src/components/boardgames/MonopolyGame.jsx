import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowLeft, Dices, RotateCcw, Eye, Users } from 'lucide-react';
import { sound } from '../../utils/sound';

// =======================================================
// BÀN CỜ CHUẨN 40 Ô (11x11 — 10 Ô MỖI CẠNH)
// =======================================================
const BOARD_TILES = [
  { id: 0, name: 'BẮT ĐẦU', sub: '+200K', type: 'start', color: '#dc2626', icon: '🏁' },
  { id: 1, name: 'Phú Thọ', sub: '60K', type: 'prop', price: 60, rent: 15, color: '#92400e' },
  { id: 2, name: 'KHÍ VẬN', sub: 'Bốc thẻ', type: 'chance', color: '#eab308', icon: '💰' },
  { id: 3, name: 'Vườn Lài', sub: '60K', type: 'prop', price: 60, rent: 18, color: '#92400e' },
  { id: 4, name: 'Thuế TN', sub: '-200K', type: 'tax', amount: 200, color: '#475569', icon: '🧾' },
  { id: 5, name: 'BX Miền Đông', sub: '200K', type: 'prop', price: 200, rent: 45, color: '#0f172a', icon: '🚌' },
  { id: 6, name: 'Phú Hòa', sub: '100K', type: 'prop', price: 100, rent: 24, color: '#0ea5e9' },
  { id: 7, name: 'CƠ HỘI', sub: 'Bốc thẻ', type: 'chance', color: '#ef4444', icon: '❓' },
  { id: 8, name: 'Bảy Hiền', sub: '100K', type: 'prop', price: 100, rent: 25, color: '#0ea5e9' },
  { id: 9, name: 'Lũy Bán Bích', sub: '120K', type: 'prop', price: 120, rent: 30, color: '#0ea5e9' },

  { id: 10, name: 'THĂM TÙ', sub: 'Ghé thăm', type: 'jail', color: '#f97316', icon: '⛓️' },
  { id: 11, name: 'Âu Cơ', sub: '140K', type: 'prop', price: 140, rent: 35, color: '#ec4899' },
  { id: 12, name: 'Điện Lực', sub: '150K', type: 'prop', price: 150, rent: 38, color: '#eab308', icon: '⚡' },
  { id: 13, name: 'Tân Kỳ TQ', sub: '140K', type: 'prop', price: 140, rent: 35, color: '#ec4899' },
  { id: 14, name: 'Trường Chinh', sub: '160K', type: 'prop', price: 160, rent: 40, color: '#ec4899' },
  { id: 15, name: 'BX Miền Tây', sub: '200K', type: 'prop', price: 200, rent: 50, color: '#0f172a', icon: '🚌' },
  { id: 16, name: 'Hoàng Hoa Thám', sub: '180K', type: 'prop', price: 180, rent: 45, color: '#f97316' },
  { id: 17, name: 'KHÍ VẬN', sub: 'Bốc thẻ', type: 'chance', color: '#eab308', icon: '💰' },
  { id: 18, name: 'Cộng Hòa', sub: '180K', type: 'prop', price: 180, rent: 45, color: '#f97316' },
  { id: 19, name: 'Trương Vĩnh Ký', sub: '200K', type: 'prop', price: 200, rent: 50, color: '#f97316' },

  { id: 20, name: 'BÃI ĐỖ XE', sub: 'Miễn phí', type: 'free', color: '#0284c7', icon: '🅿️' },
  { id: 21, name: 'Lý Thường Kiệt', sub: '220K', type: 'prop', price: 220, rent: 55, color: '#dc2626' },
  { id: 22, name: 'CƠ HỘI', sub: 'Bốc thẻ', type: 'chance', color: '#ef4444', icon: '❓' },
  { id: 23, name: 'CM Tháng 8', sub: '220K', type: 'prop', price: 220, rent: 55, color: '#dc2626' },
  { id: 24, name: 'Trần Hưng Đạo', sub: '240K', type: 'prop', price: 240, rent: 60, color: '#dc2626' },
  { id: 25, name: 'BX Chợ Lớn', sub: '200K', type: 'prop', price: 200, rent: 50, color: '#0f172a', icon: '🚌' },
  { id: 26, name: 'Điện Biên Phủ', sub: '260K', type: 'prop', price: 260, rent: 65, color: '#eab308' },
  { id: 27, name: 'Võ Văn Tần', sub: '260K', type: 'prop', price: 260, rent: 65, color: '#eab308' },
  { id: 28, name: 'Cấp Nước', sub: '150K', type: 'prop', price: 150, rent: 38, color: '#0ea5e9', icon: '💧' },
  { id: 29, name: 'Nam Kỳ KN', sub: '280K', type: 'prop', price: 280, rent: 70, color: '#eab308' },

  { id: 30, name: 'VÀO TÙ!', sub: 'Mất 1 lượt', type: 'gotojail', color: '#b91c1c', icon: '🚓' },
  { id: 31, name: 'Phạm Ngọc Thạch', sub: '300K', type: 'prop', price: 300, rent: 75, color: '#16a34a' },
  { id: 32, name: 'Hai Bà Trưng', sub: '300K', type: 'prop', price: 300, rent: 75, color: '#16a34a' },
  { id: 33, name: 'KHÍ VẬN', sub: 'Bốc thẻ', type: 'chance', color: '#eab308', icon: '💰' },
  { id: 34, name: 'Lê Lợi', sub: '320K', type: 'prop', price: 320, rent: 80, color: '#16a34a' },
  { id: 35, name: 'BX An Sương', sub: '200K', type: 'prop', price: 200, rent: 50, color: '#0f172a', icon: '🚌' },
  { id: 36, name: 'CƠ HỘI', sub: 'Bốc thẻ', type: 'chance', color: '#ef4444', icon: '❓' },
  { id: 37, name: 'Đồng Khởi', sub: '350K', type: 'prop', price: 350, rent: 90, color: '#2563eb' },
  { id: 38, name: 'Thuế ĐB', sub: '-100K', type: 'tax', amount: 100, color: '#334155', icon: '💎' },
  { id: 39, name: 'Nguyễn Huệ', sub: '400K', type: 'prop', price: 400, rent: 110, color: '#2563eb' }
];

const CHANCE_CARDS = [
  { text: 'Trúng số độc đắc! Nhận +200K', delta: 200 },
  { text: 'Hoàn thuế bất động sản! Nhận +150K', delta: 150 },
  { text: 'Vượt đèn đỏ, nộp phạt -50K', delta: -50 },
  { text: 'Bán cổ phiếu thắng lớn! Nhận +250K', delta: 250 },
  { text: 'Chi phí sửa chữa nhà cửa -100K', delta: -100 }
];

function getTileWorldPos(id) {
  const step = 2;
  const half = 10;
  if (id <= 10) return { x: half - id * step, z: half };
  if (id <= 20) return { x: -half, z: half - (id - 10) * step };
  if (id <= 30) return { x: -half + (id - 20) * step, z: -half };
  return { x: half, z: -half + (id - 30) * step };
}

// Vẽ Texture bàn cờ siêu sắc nét 2048x2048
function createBoardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');

  // Nền giấy kem sáng sạch sẽ
  ctx.fillStyle = '#faf8ef';
  ctx.fillRect(0, 0, 2048, 2048);

  const cell = 2048 / 11;

  // Khung viền kép màu đỏ sang trọng giữa bàn
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 6;
  ctx.strokeRect(cell + 14, cell + 14, cell * 9 - 28, cell * 9 - 28);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.strokeRect(cell + 26, cell + 26, cell * 9 - 52, cell * 9 - 52);

  // Chữ CỜ TỶ PHÚ! lớn ở trung tâm
  ctx.save();
  ctx.translate(1024, 1024);
  ctx.rotate(-Math.PI / 6);
  ctx.fillStyle = '#dc2626';
  ctx.font = '900 150px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CỜ TỶ PHÚ!', 0, 0);
  ctx.restore();

  // Ô đặt thẻ CƠ HỘI & KHÍ VẬN
  const drawDeckBox = (cx, cy, borderColor, label) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-150, -90, 300, 180);
    ctx.strokeStyle = borderColor;
    ctx.setLineDash([12, 8]);
    ctx.lineWidth = 6;
    ctx.strokeRect(-150, -90, 300, 180);
    ctx.fillStyle = borderColor;
    ctx.font = '900 44px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, 15);
    ctx.restore();
  };
  drawDeckBox(630, 1290, '#dc2626', 'CƠ HỘI');
  drawDeckBox(1410, 750, '#ca8a04', 'KHÍ VẬN');

  // Vẽ 40 ô chi tiết rõ chữ
  BOARD_TILES.forEach((tile) => {
    let gx = 0;
    let gy = 0;
    let rot = 0;

    if (tile.id <= 10) { gx = (10 - tile.id) * cell; gy = 10 * cell; rot = 0; }
    else if (tile.id <= 20) { gx = 0; gy = (20 - tile.id) * cell; rot = Math.PI / 2; }
    else if (tile.id <= 30) { gx = (tile.id - 20) * cell; gy = 0; rot = Math.PI; }
    else { gx = 10 * cell; gy = (tile.id - 30) * cell; rot = -Math.PI / 2; }

    ctx.save();
    ctx.translate(gx + cell / 2, gy + cell / 2);
    ctx.rotate(rot);

    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(-cell / 2, -cell / 2, cell, cell);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(-cell / 2, -cell / 2, cell, cell);

    if (tile.type === 'prop') {
      ctx.fillStyle = tile.color;
      ctx.fillRect(-cell / 2 + 2, -cell / 2 + 2, cell - 4, 42);
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 23px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tile.name, 0, tile.type === 'prop' ? 12 : -22);

    if (tile.icon) {
      ctx.font = '48px Arial';
      ctx.fillText(tile.icon, 0, 36);
    }

    ctx.fillStyle = tile.type === 'prop' ? '#15803d' : '#b91c1c';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText(tile.sub, 0, cell / 2 - 18);

    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Nhân vật Chibi 3D hoàn chỉnh: Giày, Chân, Áo Vest, Cà vạt, Tóc, Mắt long lanh, Má hồng, Mũ Phớt!
function createChibiPawn(colorHex, idx = 0) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.55 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
  const hairColors = [0x1e293b, 0x78350f, 0xbe123c, 0x0f172a];
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColors[idx % hairColors.length], roughness: 0.65 });
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const blackMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const blushMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });

  // Vòng đế phát sáng dưới chân
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.54, 24),
    new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  group.add(ring);

  // Đôi chân + Giày
  [-0.13, 0.13].forEach(lx => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.25, 10), shoeMat);
    leg.position.set(lx, 0.14, 0);
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.24), shoeMat);
    shoe.position.set(lx, 0.05, 0.04);
    shoe.castShadow = true;
    group.add(leg, shoe);
  });

  // Thân áo Vest + Cà vạt
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 16), bodyMat);
  torso.position.y = 0.48;
  torso.castShadow = true;
  group.add(torso);

  const tie = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 4), new THREE.MeshStandardMaterial({ color: 0xfbbf24 }));
  tie.position.set(0, 0.52, 0.24);
  tie.rotation.x = Math.PI;
  group.add(tie);

  // Đôi tay + Bàn tay
  [-0.3, 0.3].forEach(ax => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.34, 10), bodyMat);
    arm.position.set(ax, 0.48, 0);
    arm.rotation.z = ax < 0 ? 0.35 : -0.35;
    arm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), skinMat);
    hand.position.set(ax * 1.18, 0.32, 0.04);
    group.add(arm, hand);
  });

  // Đầu Chibi to dễ thương
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 22, 22), skinMat);
  head.position.y = 1.02;
  head.castShadow = true;
  group.add(head);

  // Mái tóc ôm đầu
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.37, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hairBack.position.y = 1.05;
  hairBack.rotation.x = -0.22;
  hairBack.castShadow = true;
  group.add(hairBack);

  // Mắt to 2 lớp (tròng đen + đốm sáng lấp lánh)
  [-0.12, 0.12].forEach(ex => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), blackMat);
    eye.position.set(ex, 1.02, 0.31);
    const sparkle = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), whiteMat);
    sparkle.position.set(ex - 0.015, 1.04, 0.355);
    group.add(eye, sparkle);
  });

  // Má hồng
  [-0.19, 0.19].forEach(bx => {
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), blushMat);
    blush.scale.set(1.2, 0.6, 0.5);
    blush.position.set(bx, 0.94, 0.29);
    group.add(blush);
  });

  // Mũ phớt Tỷ Phú vành rộng sang chảnh
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 20), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  hatBrim.position.y = 1.33;
  hatBrim.castShadow = true;
  const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.28, 16), bodyMat);
  hatTop.position.y = 1.48;
  hatTop.castShadow = true;
  group.add(hatBrim, hatTop);

  return group;
}

// Tạo Tòa Nhà Cao Ốc có cửa sổ kính sáng đẹp mắt
function createDetailedBuilding(w, h, dLen, wallColor, windowColor) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, dLen),
    new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.45 })
  );
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Các hàng cửa sổ chạy quanh tầng
  const winMat = new THREE.MeshStandardMaterial({ color: windowColor, roughness: 0.15, metalness: 0.2 });
  const floors = Math.floor(h / 1.8);
  for (let f = 1; f <= floors; f++) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.75, dLen + 0.08), winMat);
    strip.position.y = f * 1.65 - 0.5;
    group.add(strip);
  }

  // Mái tum sân thượng
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.65, 0.6, dLen * 0.65),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.6 })
  );
  roof.position.y = h + 0.3;
  roof.castShadow = true;
  group.add(roof);

  return group;
}

// Tạo Biệt Thự Vàng Mái Đỏ (giống ảnh mẫu!)
function createVilla() {
  const group = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.5 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.8, 3.8), wallMat);
  mainBody.position.y = 1.4;
  mainBody.castShadow = true;
  group.add(mainBody);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 2.1, 4), roofMat);
  roof.position.y = 3.85;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  // Cửa sổ tròn áp mái
  const roundWin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 0.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8 })
  );
  roundWin.rotation.x = Math.PI / 2;
  roundWin.position.set(0, 2.1, 1.9);
  group.add(roundWin);

  return group;
}

// Tạo Cây Dừa Nhiệt Đới Low-Poly (giống ảnh mẫu!)
function createPalmTree() {
  const group = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.6 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 3.2, 7), trunkMat);
  trunk.position.y = 1.6;
  trunk.rotation.z = 0.08;
  trunk.castShadow = true;
  group.add(trunk);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.9, 4), leafMat);
    leaf.position.set(Math.cos(angle) * 0.8, 3.1, Math.sin(angle) * 0.8);
    leaf.rotation.z = -Math.cos(angle) * 1.1;
    leaf.rotation.x = Math.sin(angle) * 1.1;
    leaf.castShadow = true;
    group.add(leaf);
  }
  return group;
}

// Tạo Xe Ô Tô 3D có 4 bánh & kính chắn gió
function createDetailedCar(colorHex) {
  const car = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 0.85), new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.3 }));
  body.position.y = 0.36;
  body.castShadow = true;
  car.add(body);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.42, 0.72), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.1 }));
  cabin.position.set(-0.1, 0.8, 0);
  cabin.castShadow = true;
  car.add(cabin);

  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
  [[-0.45, 0.18, 0.45], [0.45, 0.18, 0.45], [-0.45, 0.18, -0.45], [0.45, 0.18, -0.45]].forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), wheelMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, wy, wz);
    car.add(w);
  });
  return car;
}

function createHouseMesh(level, ownerColor) {
  const group = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  const roofMat = new THREE.MeshStandardMaterial({ color: ownerColor, roughness: 0.4 });

  if (level >= 3) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.15, 0.5), roofMat);
    tower.position.y = 0.58;
    tower.castShadow = true;
    group.add(tower);
  } else {
    for (let i = 0; i < level; i++) {
      const h = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.32), wallMat);
      base.position.y = 0.14;
      base.castShadow = true;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.24, 4), roofMat);
      roof.position.y = 0.4;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      h.add(base, roof);
      h.position.x = (i - (level - 1) / 2) * 0.4;
      group.add(h);
    }
  }
  return group;
}

function RealDice({ value, isRolling }) {
  const pipMap = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const pips = pipMap[value] || [4];
  return (
    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white p-2 shadow-[0_10px_25px_rgba(0,0,0,0.45)] border border-slate-200 grid grid-cols-3 grid-rows-3 gap-0.5 ${isRolling ? 'animate-dice-tumble' : ''}`}>
      {Array.from({ length: 9 }).map((_, idx) => (
        <div key={idx} className="flex items-center justify-center">
          {pips.includes(idx) && (
            <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${value === 1 ? 'bg-rose-600 scale-125' : 'bg-slate-900'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function MonopolyGame({ currentUser, onBack, onOpenMatchmaking = null, matchPlayers = null }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';

  const createInitialPlayers = () => {
    if (matchPlayers && matchPlayers.length >= 2) {
      const palette = [
        { hex: 0x10b981, css: 'bg-emerald-500' },
        { hex: 0xf59e0b, css: 'bg-amber-500' },
        { hex: 0xf43f5e, css: 'bg-rose-500' },
        { hex: 0x3b82f6, css: 'bg-blue-500' }
      ];
      return matchPlayers.map((mp, idx) => ({
        id: idx,
        name: mp.name,
        avatar: mp.avatar || '🦁',
        money: 1500,
        pos: 0,
        skipTurn: 0,
        bankrupt: false,
        isBot: !!mp.isBot,
        hex: palette[idx % 4].hex,
        css: palette[idx % 4].css
      }));
    }
    return [
      { id: 0, name: playerName, avatar: currentUser?.avatar || '🦁', money: 1500, pos: 0, skipTurn: 0, bankrupt: false, isBot: false, hex: 0x10b981, css: 'bg-emerald-500' },
      { id: 1, name: 'Tỷ Phú Nam', avatar: '🎩', money: 1500, pos: 0, skipTurn: 0, bankrupt: false, isBot: true, hex: 0xf59e0b, css: 'bg-amber-500' },
      { id: 2, name: 'Đại Gia Lan', avatar: '💎', money: 1500, pos: 0, skipTurn: 0, bankrupt: false, isBot: true, hex: 0xf43f5e, css: 'bg-rose-500' }
    ];
  };

  const [players, setPlayers] = useState(createInitialPlayers);
  const [owners, setOwners] = useState({});
  const [turn, setTurn] = useState(0);
  const [dice, setDice] = useState([2, 3]);
  const [isRolling, setIsRolling] = useState(false);
  const [lastMoveBanner, setLastMoveBanner] = useState(null);
  const [logs, setLogs] = useState(['🎲 Bàn cờ 40 ô rộng lớn! Kéo chuột xoay 360°, cuộn để Zoom!']);
  const [pendingAction, setPendingAction] = useState(null);
  const [winner, setWinner] = useState(null);
  const [showAssetsModal, setShowAssetsModal] = useState(false);

  const mountRef = useRef(null);
  const pawnsRef = useRef([]);
  const housesGroupRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const targetPawnPositions = useRef(players.map(() => getTileWorldPos(0)));

  const addLog = (msg) => setLogs(prev => [msg, ...prev].slice(0, 5));

  // DỰNG CẢNH THÀNH PHỐ 3D STUDIO QUALITY
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xcffafe);
    scene.fog = new THREE.Fog(0xcffafe, 65, 145);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 250);
    camera.position.set(0, 26, 28);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minDistance = 12;
    controls.maxDistance = 58;
    controlsRef.current = controls;

    // Ánh sáng bầu trời tươi sáng (Hemisphere + Directional)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x86efac, 0.9);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.1);
    dirLight.position.set(22, 38, 18);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.bias = -0.0005;
    const d = 32;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    // 1. NỀN CỎ PASTEL & QUẢNG TRƯỜNG
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ color: 0xbbf7d0, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.35;
    ground.receiveShadow = true;
    scene.add(ground);

    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(27.5, 0.22, 27.5),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 })
    );
    plaza.position.y = -0.25;
    plaza.receiveShadow = true;
    scene.add(plaza);

    // Đường nhựa 4 phía + Vạch kẻ đường trắng đứt đoạn
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [
      [38, 0.24, 4.2, 0, -0.22, 16, true],
      [38, 0.24, 4.2, 0, -0.22, -16, true],
      [4.2, 0.24, 38, 16, -0.22, 0, false],
      [4.2, 0.24, 38, -16, -0.22, 0, false]
    ].forEach(([w, h, dLen, x, y, z, isHorizontal]) => {
      const road = new THREE.Mesh(new THREE.BoxGeometry(w, h, dLen), roadMat);
      road.position.set(x, y, z);
      road.receiveShadow = true;
      scene.add(road);

      // Vạch kẻ trắng đứt đoạn
      for (let s = -16; s <= 16; s += 3.2) {
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(isHorizontal ? 1.5 : 0.22, 0.02, isHorizontal ? 0.22 : 1.5),
          stripeMat
        );
        stripe.position.set(isHorizontal ? s : x, -0.09, isHorizontal ? z : s);
        scene.add(stripe);
      }
    });

    // Bãi cát vàng + Biển xanh trong vắt
    const beach = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 220),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.9 })
    );
    beach.rotation.x = -Math.PI / 2;
    beach.position.set(24.5, -0.31, 0);
    scene.add(beach);

    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 240),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.05 })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(66, -0.32, 0);
    scene.add(ocean);

    // Thuyền buồm 3D
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 1.2), new THREE.MeshStandardMaterial({ color: 0x92400e }));
    const sail = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.8, 3), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    sail.position.y = 1.6;
    boat.add(hull, sail);
    boat.position.set(34, 0.1, -6);
    scene.add(boat);

    // Biệt thự vàng mái đỏ & Các tòa nhà cao ốc có cửa sổ
    const villa = createVilla();
    villa.position.set(-22, -0.2, 4);
    scene.add(villa);

    [
      [-23, -10, 4.5, 11, 0xf8fafc, 0x38bdf8],
      [-23, -2, 4, 8, 0xfef3c7, 0x0ea5e9],
      [-23, 12, 5, 14, 0xe0e7ff, 0x6366f1],
      [-10, -23, 4.8, 10, 0xffe4e6, 0xf43f5e],
      [2, -24, 4.5, 13, 0xe0f2fe, 0x0284c7],
      [12, -23, 4.2, 8.5, 0xd1fae5, 0x10b981]
    ].forEach(([x, z, w, h, wc, winc]) => {
      const b = createDetailedBuilding(w, h, w, wc, winc);
      b.position.set(x, -0.2, z);
      scene.add(b);
    });

    // Đu quay Ferris Wheel 3D
    const ferrisGroup = new THREE.Group();
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.24, 8, 28), new THREE.MeshStandardMaterial({ color: 0xf43f5e }));
    ferrisGroup.add(wheel);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
      cabin.position.set(Math.cos(a) * 4.2, Math.sin(a) * 4.2, 0);
      ferrisGroup.add(cabin);
    }
    ferrisGroup.position.set(-18, 5, -22);
    scene.add(ferrisGroup);

    // Khinh khí cầu
    const balloon = new THREE.Group();
    const bSphere = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 16), new THREE.MeshStandardMaterial({ color: 0xf97316 }));
    const bBasket = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.7), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    bBasket.position.y = -2.3;
    balloon.add(bSphere, bBasket);
    balloon.position.set(8, 14, -12);
    scene.add(balloon);

    // Đám mây 3D trôi nhẹ
    const clouds = [[-16, 18, -15], [14, 19, -18], [0, 20, -24]].map(([cx, cy, cz]) => {
      const cl = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
      [0, 1.3, -1.2].forEach((ox, idx) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(idx === 0 ? 1.5 : 1.1, 12, 12), mat);
        s.position.x = ox;
        cl.add(s);
      });
      cl.position.set(cx, cy, cz);
      scene.add(cl);
      return cl;
    });

    // Cây dừa nhiệt đới dọc bờ biển & công viên
    [[21, -12], [21, -2], [21, 8], [21, 16], [-19, 10], [-19, -6], [-5, 20], [7, 20]].forEach(([tx, tz]) => {
      const palm = createPalmTree();
      palm.position.set(tx, -0.2, tz);
      scene.add(palm);
    });

    // Xe ô tô chi tiết chạy quanh đại lộ
    const cars = [0xef4444, 0x3b82f6, 0xfacc15, 0x10b981].map((col, idx) => {
      const car = createDetailedCar(col);
      car.userData = { angle: (idx / 4) * Math.PI * 2 };
      scene.add(car);
      return car;
    });

    // 4 Cột đèn đường mảnh 4 góc bàn cờ
    [[-12.2, -12.2], [12.2, -12.2], [-12.2, 12.2], [12.2, 12.2]].forEach(([lx, lz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      pole.position.set(lx, 1.4, lz);
      pole.castShadow = true;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      bulb.position.set(lx, 3.05, lz);
      scene.add(pole, bulb);
    });

    // 2. BÀN CỜ 40 Ô 3D THẬT
    const boardTex = createBoardTexture();
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
    const topMat = new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.65 });
    const boardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(22, 0.65, 22),
      [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
    );
    boardMesh.position.y = 0.08;
    boardMesh.receiveShadow = true;
    boardMesh.castShadow = true;
    scene.add(boardMesh);

    // 3. QUÂN CỜ NHÂN VẬT CHIBI 3D
    const pawns = players.map((pl, i) => {
      const p = createChibiPawn(pl.hex, i);
      const start = getTileWorldPos(0);
      p.position.set(start.x + (i - 1) * 0.42, 0.4, start.z);
      scene.add(p);
      return p;
    });
    pawnsRef.current = pawns;

    const hGroup = new THREE.Group();
    scene.add(hGroup);
    housesGroupRef.current = hGroup;

    let animId;
    let tick = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      tick += 0.015;

      ferrisGroup.rotation.z = tick * 0.38;
      balloon.position.y = 14 + Math.sin(tick * 1.1) * 0.8;
      balloon.position.x = 8 + Math.cos(tick * 0.3) * 3;
      boat.position.z = -6 + Math.sin(tick * 0.25) * 14;
      clouds.forEach((c, idx) => {
        c.position.x += 0.02 * (idx + 1) * 0.5;
        if (c.position.x > 35) c.position.x = -35;
      });

      cars.forEach(car => {
        car.userData.angle += 0.008;
        const a = car.userData.angle;
        const rx = Math.max(-16, Math.min(16, Math.cos(a) * 22));
        const rz = Math.max(-16, Math.min(16, Math.sin(a) * 22));
        car.position.set(rx, -0.05, rz);
        car.rotation.y = -a;
      });

      pawnsRef.current.forEach((pawn, i) => {
        const tgt = targetPawnPositions.current[i] || getTileWorldPos(0);
        const offsetX = (i - 1) * 0.36;
        pawn.position.x += (tgt.x + offsetX - pawn.position.x) * 0.12;
        pawn.position.z += (tgt.z - pawn.position.z) * 0.12;
        const dist = Math.hypot(tgt.x + offsetX - pawn.position.x, tgt.z - pawn.position.z);
        pawn.position.y = 0.42 + Math.abs(Math.sin(dist * 4)) * 0.65;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    players.forEach((p, i) => {
      if (p.bankrupt) {
        if (pawnsRef.current[i]) pawnsRef.current[i].visible = false;
      } else {
        if (pawnsRef.current[i]) pawnsRef.current[i].visible = true;
        targetPawnPositions.current[i] = getTileWorldPos(p.pos);
      }
    });
  }, [players]);

  useEffect(() => {
    const hGroup = housesGroupRef.current;
    if (!hGroup) return;
    while (hGroup.children.length > 0) hGroup.remove(hGroup.children[0]);
    Object.entries(owners).forEach(([tileIdStr, info]) => {
      const pos = getTileWorldPos(Number(tileIdStr));
      const ownerColor = players[info.ownerId]?.hex || 0xffffff;
      const house = createHouseMesh(info.level, ownerColor);
      house.position.set(pos.x, 0.42, pos.z - 0.5);
      hGroup.add(house);
    });
  }, [owners, players]);

  useEffect(() => {
    const alive = players.filter(p => !p.bankrupt);
    if (alive.length === 1 && !winner) {
      setWinner(alive[0]);
      sound.playStreak();
    }
  }, [players, winner]);

  useEffect(() => {
    if (winner || pendingAction || isRolling) return;
    const current = players[turn];
    if (!current || !current.isBot) return;
    const timer = setTimeout(() => handleRollDice(), 950);
    return () => clearTimeout(timer);
  }, [turn, winner, pendingAction, isRolling, players]);

  const advanceTurn = (updatedPlayers = players) => {
    setPendingAction(null);
    let next = (turn + 1) % updatedPlayers.length;
    let guard = 0;
    while (updatedPlayers[next].bankrupt && guard < updatedPlayers.length) {
      next = (next + 1) % updatedPlayers.length;
      guard++;
    }
    setTurn(next);
  };

  const handleRollDice = () => {
    if (isRolling || winner || pendingAction) return;
    const current = players[turn];
    if (current.bankrupt) { advanceTurn(); return; }

    if (current.skipTurn > 0) {
      const updated = players.map((p, idx) => idx === turn ? { ...p, skipTurn: p.skipTurn - 1 } : p);
      setPlayers(updated);
      addLog(`⛓️ ${current.name} ở trong tù, mất 1 lượt!`);
      sound.playWrong();
      setTimeout(() => advanceTurn(updated), 700);
      return;
    }

    setIsRolling(true);
    sound.playClick();

    setTimeout(() => {
      const d1 = Math.floor(Math.random() * 6) + 1;
      const d2 = Math.floor(Math.random() * 6) + 1;
      const steps = d1 + d2;
      setDice([d1, d2]);
      setIsRolling(false);

      const oldPos = current.pos;
      const newPos = (oldPos + steps) % BOARD_TILES.length;
      const passedStart = oldPos + steps >= BOARD_TILES.length;
      const tile = BOARD_TILES[newPos];

      setLastMoveBanner(`${d1} + ${d2} = ${steps} ➔ ${tile.name}`);

      let moneyDelta = passedStart ? 200 : 0;
      if (passedStart) addLog(`🏁 ${current.name} qua Bắt Đầu +200K!`);

      let nextSkip = 0;
      let finalPos = newPos;

      if (tile.type === 'tax') {
        moneyDelta -= tile.amount;
        addLog(`💸 ${current.name} đóng thuế -${tile.amount}K`);
        sound.playWrong();
      } else if (tile.type === 'chance') {
        const card = CHANCE_CARDS[Math.floor(Math.random() * CHANCE_CARDS.length)];
        moneyDelta += card.delta;
        addLog(`⚡ ${current.name}: ${card.text}`);
        if (card.delta > 0) sound.playStreak(); else sound.playWrong();
      } else if (tile.type === 'gotojail') {
        finalPos = 10;
        nextSkip = 1;
        addLog(`🚓 ${current.name} bị đưa VÀO TÙ!`);
        sound.playWrong();
      } else if (tile.type === 'prop') {
        const owned = owners[tile.id];
        if (owned && owned.ownerId !== current.id) {
          const rentAmount = tile.rent * owned.level;
          moneyDelta -= rentAmount;
          addLog(`🏠 ${current.name} trả ${players[owned.ownerId].name} tiền thuê -${rentAmount}K!`);
          sound.playWrong();
          setPlayers(prev => prev.map((p, idx) => idx === owned.ownerId ? { ...p, money: p.money + rentAmount } : p));
        }
      }

      let becameBankrupt = false;
      const updatedPlayers = players.map((p, idx) => {
        if (idx !== turn) return p;
        const newMoney = p.money + moneyDelta;
        if (newMoney < 0) becameBankrupt = true;
        return { ...p, pos: finalPos, money: Math.max(0, newMoney), skipTurn: nextSkip, bankrupt: newMoney < 0 };
      });
      setPlayers(updatedPlayers);

      if (becameBankrupt) {
        addLog(`💀 ${current.name} PHÁ SẢN!`);
        setTimeout(() => advanceTurn(updatedPlayers), 800);
        return;
      }

      if (tile.type === 'prop') {
        const owned = owners[tile.id];
        const updatedSelf = updatedPlayers[turn];
        if (!owned && updatedSelf.money >= tile.price) {
          if (current.isBot) {
            if (Math.random() < 0.8) {
              setOwners(prev => ({ ...prev, [tile.id]: { ownerId: current.id, level: 1 } }));
              const afterBuy = updatedPlayers.map((p, idx) => idx === turn ? { ...p, money: p.money - tile.price } : p);
              setPlayers(afterBuy);
              addLog(`🏗️ ${current.name} mua ${tile.name} (${tile.price}K)!`);
              sound.playStreak();
              setTimeout(() => advanceTurn(afterBuy), 700);
              return;
            }
          } else {
            setPendingAction({ type: 'buy', tile });
            return;
          }
        } else if (owned && owned.ownerId === current.id && owned.level < 3) {
          const upgradeCost = Math.floor(tile.price * 0.6);
          if (updatedSelf.money >= upgradeCost) {
            if (current.isBot) {
              if (Math.random() < 0.65) {
                setOwners(prev => ({ ...prev, [tile.id]: { ownerId: current.id, level: owned.level + 1 } }));
                const afterUp = updatedPlayers.map((p, idx) => idx === turn ? { ...p, money: p.money - upgradeCost } : p);
                setPlayers(afterUp);
                addLog(`🏢 ${current.name} xây nhà tại ${tile.name}!`);
                sound.playStreak();
                setTimeout(() => advanceTurn(afterUp), 700);
                return;
              }
            } else {
              setPendingAction({ type: 'upgrade', tile, cost: upgradeCost, nextLevel: owned.level + 1 });
              return;
            }
          }
        }
      }

      setTimeout(() => advanceTurn(updatedPlayers), 700);
    }, 550);
  };

  const handleConfirmPending = () => {
    if (!pendingAction) return;
    const { type, tile, cost, nextLevel } = pendingAction;
    const spend = type === 'buy' ? tile.price : cost;
    setOwners(prev => ({ ...prev, [tile.id]: { ownerId: 0, level: type === 'buy' ? 1 : nextLevel } }));
    const updated = players.map((p, idx) => idx === 0 ? { ...p, money: p.money - spend } : p);
    setPlayers(updated);
    sound.playStreak();
    addLog(type === 'buy' ? `🎉 Bạn đã mua ${tile.name}!` : `🏢 Bạn nâng cấp ${tile.name} Cấp ${nextLevel}!`);
    advanceTurn(updated);
  };

  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 26, 28);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleResetGame = () => {
    sound.playStreak();
    setPlayers(createInitialPlayers());
    setOwners({});
    setTurn(0);
    setPendingAction(null);
    setWinner(null);
    setLastMoveBanner(null);
    setLogs(['🎲 Ván Cờ Tỷ Phú 40 ô mới đã sẵn sàng!']);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-3 space-y-3 animate-fade-in select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-900/95 text-white border border-emerald-500/40 shadow-xl">
        <div className="flex items-center gap-2.5">
          <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base flex items-center gap-2">
              <span>🏙️ CỜ TỶ PHÚ 3D (40 Ô KHỔNG LỒ)</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500 text-slate-950 font-black">Studio 3D</span>
            </h2>
            <p className="text-[10px] sm:text-[11px] text-sky-300 font-mono">Đô thị Low-Poly sáng nét • Cây dừa • Ô tô • Đu quay • Xoay 360°</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {onOpenMatchmaking && (
            <button
              onClick={onOpenMatchmaking}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-black flex items-center gap-1 shadow-md hover:brightness-110"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Ghép Trận Online</span>
            </button>
          )}
          <button onClick={() => setShowAssetsModal(true)} className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1 shadow-md">
            <span>📜 Sổ Đỏ ({Object.keys(owners).length})</span>
          </button>
          <button onClick={handleResetCamera} className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span>Góc nhìn chuẩn</span>
          </button>
          <button onClick={handleResetGame} className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Chơi lại</span>
          </button>
        </div>
      </div>

      {/* Player Status Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {players.map((p, idx) => (
          <div key={p.id} className={`p-2.5 rounded-2xl border flex items-center justify-between transition ${
            p.bankrupt ? 'bg-slate-900/50 border-slate-800 opacity-50' : turn === idx ? 'bg-emerald-950/90 border-emerald-400 ring-2 ring-emerald-400/50' : 'bg-slate-900/85 border-slate-700'
          }`}>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xl">{p.avatar}</span>
              <div className="min-w-0">
                <div className="text-xs font-black text-white truncate">{p.name}</div>
                <div className="text-xs font-mono font-bold text-amber-400">{p.bankrupt ? '💀 PHÁ SẢN' : `${p.money}K`}</div>
              </div>
            </div>
            {turn === idx && !p.bankrupt && <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />}
          </div>
        ))}
      </div>

      {/* 3D Canvas & Overlay */}
      <div className="relative w-full h-[540px] sm:h-[640px] rounded-3xl overflow-hidden border-4 border-emerald-500/40 shadow-2xl bg-sky-200">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none gap-2.5 z-20">
          <div className="flex items-center gap-3 pointer-events-auto">
            <RealDice value={dice[0]} isRolling={isRolling} />
            <RealDice value={dice[1]} isRolling={isRolling} />
          </div>
          {lastMoveBanner && (
            <div className="px-4 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md text-white font-bold text-xs sm:text-sm shadow-xl border border-white/15">
              {lastMoveBanner}
            </div>
          )}
        </div>

        <div className="absolute inset-x-3 bottom-3 flex flex-col sm:flex-row items-center justify-between gap-2 z-20 pointer-events-none">
          <div className="bg-slate-950/80 backdrop-blur-md text-slate-200 px-3.5 py-2 rounded-2xl border border-white/10 text-xs max-w-sm pointer-events-auto">
            <div className="text-amber-300 font-bold">{logs[0]}</div>
          </div>

          <div className="pointer-events-auto">
            {!pendingAction ? (
              <button
                onClick={handleRollDice}
                disabled={turn !== 0 || isRolling || !!winner}
                className={`px-6 py-3 rounded-2xl font-black text-sm shadow-2xl flex items-center gap-2 transition active:scale-95 ${
                  turn === 0 && !isRolling
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 hover:brightness-110 animate-bounce'
                    : 'bg-slate-800/90 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Dices className="w-5 h-5" />
                <span>{turn === 0 ? (isRolling ? 'Đang lắc...' : 'ĐỔ XÚC XẮC!') : `Lượt ${players[turn]?.name}...`}</span>
              </button>
            ) : (
              <div className="p-3 rounded-2xl bg-slate-900/95 border-2 border-amber-400 shadow-2xl flex items-center gap-3 animate-pop">
                <span className="text-xs font-black text-amber-300">
                  {pendingAction.type === 'buy'
                    ? `Mua ${pendingAction.tile.name} (${pendingAction.tile.price}K)?`
                    : `Xây nhà ${pendingAction.tile.name} (${pendingAction.cost}K)?`}
                </span>
                <button onClick={handleConfirmPending} className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs">
                  Mua ngay
                </button>
                <button onClick={() => advanceTurn()} className="px-3 py-1.5 rounded-xl bg-slate-700 text-white font-bold text-xs">
                  Bỏ qua
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Sổ Đỏ Minh Bạch Tài Sản & Lịch Sử Giao Dịch */}
      {showAssetsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowAssetsModal(false)}>
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border-2 border-amber-400/60 p-6 text-white space-y-4 max-h-[82vh] overflow-y-auto animate-pop" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg text-amber-300">📜 SỔ ĐỎ &amp; NHẬT KÝ MINH BẠCH</h3>
              <button onClick={() => setShowAssetsModal(false)} className="px-3 py-1 rounded-xl bg-slate-800 text-xs font-bold">Đóng</button>
            </div>

            <div className="space-y-3">
              {players.map(p => {
                const ownedTiles = Object.entries(owners)
                  .filter(([, info]) => info.ownerId === p.id)
                  .map(([tId, info]) => ({ tile: BOARD_TILES[Number(tId)], level: info.level }));
                return (
                  <div key={p.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-black">
                      <span>{p.avatar} {p.name}</span>
                      <span className="text-amber-400">{p.money}K • {ownedTiles.length} lô đất</span>
                    </div>
                    {ownedTiles.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {ownedTiles.map(({ tile, level }) => (
                          <span key={tile.id} className="px-2 py-1 rounded-lg bg-slate-800 text-[11px] font-bold border border-slate-700">
                            {tile.name} (Cấp {level} • Thuê {tile.rent * level}K)
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="text-[11px] text-slate-500">Chưa sở hữu bất động sản nào.</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="text-xs font-black text-emerald-400 uppercase">Lịch sử giao dịch gần nhất:</div>
              {logs.map((l, i) => (
                <div key={i} className="text-xs text-slate-300 bg-slate-950/60 p-2 rounded-xl">{l}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {winner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border-2 border-emerald-400 p-6 text-center space-y-4 animate-pop">
            <div className="text-5xl animate-bounce">👑</div>
            <h3 className="text-2xl font-black text-emerald-400">TỶ PHÚ CHIẾN THẮNG!</h3>
            <p className="text-white font-bold">{winner.avatar} {winner.name} chiến thắng với {winner.money}K!</p>
            <button onClick={handleResetGame} className="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black">
              Chơi ván mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
