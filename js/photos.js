// Photos live only on this iPad, in IndexedDB. Nothing is uploaded anywhere.
const DB = 'ipad-wall';
const STORE = 'photos';
const MAX_SIDE = 2160; // iPad 10.2" is 2160×1620 physical pixels
const QUALITY = 0.85;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const out = fn(t.objectStore(STORE));
    t.oncomplete = () => { db.close(); resolve(out?.result ?? out); };
    t.onerror = () => { db.close(); reject(t.error); };
  });
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(`No se pudo abrir ${file.name}`)); };
    img.src = url;
  });
}

async function downscale(file) {
  const img = await loadImage(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  canvas.getContext('2d').drawImage(img, 0, 0, w, h);
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', QUALITY));
  canvas.width = canvas.height = 0; // free memory on older iPads
  if (!blob) throw new Error(`No se pudo procesar ${file.name}`);
  return { blob, w, h };
}

/** Adds images one by one; returns how many were saved. onProgress(done, total). */
export async function addPhotos(fileList, onProgress = () => {}) {
  const files = [...fileList].filter((f) => f.type.startsWith('image/') || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
  let saved = 0;
  for (const file of files) {
    try {
      const { blob, w, h } = await downscale(file);
      await tx('readwrite', (s) => s.add({ blob, w, h, added: Date.now() }));
      saved++;
    } catch (e) {
      console.warn(e);
    }
    onProgress(saved, files.length);
  }
  try { await navigator.storage?.persist?.(); } catch { /* not critical */ }
  return saved;
}

export async function listPhotoIds() {
  return tx('readonly', (s) => s.getAllKeys());
}

export async function getPhoto(id) {
  return tx('readonly', (s) => s.get(id));
}

export async function countPhotos() {
  return tx('readonly', (s) => s.count());
}

export async function clearPhotos() {
  return tx('readwrite', (s) => s.clear());
}

/** Shuffled order that never repeats until every photo has been shown. */
export function shuffled(ids) {
  const a = [...ids];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
