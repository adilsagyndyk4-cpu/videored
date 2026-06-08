// ============================================================
// videoStore.js — Центральное хранилище состояния
// Паттерн: функции read/write через localStorage
// Хранит: список видео (мета), сегменты In/Out, кол-во снапшотов
// Файлы (Blob) НЕ сохраняются — только мета. После перезапуска
// пользователь должен снова загрузить те же файлы (ограничение браузера).
// ============================================================

const STORAGE_KEY = 'cheonan_videos_v2';
const SNAP_COUNT_KEY = 'cheonan_snap_count';

export function saveVideoMeta(videoList) {
  const meta = videoList.map(v => ({
    id: v.id,
    name: v.name,
    inPoint: v.inPoint ?? null,
    outPoint: v.outPoint ?? null,
    duration: v.duration ?? 0,
  }));
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(meta)); } catch {}
}

export function loadVideoMeta() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}

export function saveSnapCount(count) {
  localStorage.setItem(SNAP_COUNT_KEY, String(count));
}

export function loadSnapCount() {
  return parseInt(localStorage.getItem(SNAP_COUNT_KEY) || '10', 10);
}

export function genId() {
  return Date.now() + '_' + Math.random().toString(36).slice(2, 7);
}
