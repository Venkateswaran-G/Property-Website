import * as THREE from 'three';

function createCanvasTexture(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  if (isColor) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  texture.needsUpdate = true;
  return texture;
}

export function createCotswoldLimestoneTexture(repeatX = 4, repeatY = 2): THREE.CanvasTexture {
  return createCanvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = '#d8ccb4';
      ctx.fillRect(0, 0, s, s);

      const rows = 8;
      const cols = 4;
      const rowH = s / rows;
      const colW = s / cols;

      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * (colW * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * colW + offset;
          const y = r * rowH;
          const shade = 205 + ((r * 7 + c * 13) % 22);
          ctx.fillStyle = `rgb(${shade}, ${shade - 12}, ${shade - 32})`;
          ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
        }
      }

      // Subtle limestone mineral speckles
      for (let i = 0; i < 1800; i++) {
        const px = (i * 73) % s;
        const py = (i * 137) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130,115,90,0.09)' : 'rgba(255,250,240,0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    repeatX,
    repeatY
  );
}

export function createOakWoodTexture(repeatX = 3, repeatY = 3): THREE.CanvasTexture {
  return createCanvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = '#7b5b3e';
      ctx.fillRect(0, 0, s, s);

      const planks = 6;
      const plankH = s / planks;
      for (let p = 0; p < planks; p++) {
        const y = p * plankH;
        const tone = 108 + ((p * 11) % 18);
        ctx.fillStyle = `rgb(${tone}, ${Math.round(tone * 0.74)}, ${Math.round(tone * 0.5)})`;
        ctx.fillRect(0, y + 1, s, plankH - 2);

        // Wood grain lines
        ctx.strokeStyle = 'rgba(55, 36, 20, 0.16)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 10; g++) {
          ctx.beginPath();
          const gy = y + 4 + g * ((plankH - 8) / 10);
          ctx.moveTo(0, gy);
          ctx.bezierCurveTo(s * 0.3, gy + 2, s * 0.7, gy - 2, s, gy);
          ctx.stroke();
        }
      }
    },
    repeatX,
    repeatY
  );
}

export function createFlagstoneTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  return createCanvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = '#b9b1a3';
      ctx.fillRect(0, 0, s, s);
      const grid = 4;
      const cell = s / grid;
      for (let r = 0; r < grid; r++) {
        for (let c = 0; c < grid; c++) {
          const v = 192 + ((r * 17 + c * 23) % 18);
          ctx.fillStyle = `rgb(${v}, ${v - 5}, ${v - 14})`;
          ctx.fillRect(c * cell + 2, r * cell + 2, cell - 4, cell - 4);
        }
      }
    },
    repeatX,
    repeatY
  );
}

export function createMarbleTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  return createCanvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = '#f2efe9';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(133, 139, 120, 0.22)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 47) % s, 0);
        ctx.bezierCurveTo(s * 0.35, s * 0.3, s * 0.65, s * 0.7, (i * 93 + 120) % s, s);
        ctx.stroke();
      }
    },
    repeatX,
    repeatY
  );
}

export function createLawnTexture(repeatX = 12, repeatY = 12): THREE.CanvasTexture {
  return createCanvasTexture(
    256,
    (ctx, s) => {
      ctx.fillStyle = '#536243';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 1200; i++) {
        const px = (i * 53) % s;
        const py = (i * 97) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(98,118,74,0.35)' : 'rgba(55,68,42,0.3)';
        ctx.fillRect(px, py, 2, 3);
      }
    },
    repeatX,
    repeatY
  );
}

export function createLimewashPlasterTexture(repeatX = 3, repeatY = 2): THREE.CanvasTexture {
  return createCanvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = '#ebe4d6';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const x = (i * 89) % s;
        const y = (i * 149) % s;
        const r = 12 + (i % 24);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(222, 213, 196, 0.22)' : 'rgba(248, 244, 236, 0.25)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    repeatX,
    repeatY
  );
}

export function createWovenRugTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  return createCanvasTexture(
    256,
    (ctx, s) => {
      ctx.fillStyle = '#cfc5b4';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(133, 122, 105, 0.18)';
      ctx.lineWidth = 2;
      for (let y = 0; y < s; y += 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(s, y);
        ctx.stroke();
      }
      for (let x = 0; x < s; x += 8) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, s);
        ctx.stroke();
      }
    },
    repeatX,
    repeatY
  );
}
